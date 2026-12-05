import { GoogleGenAI } from "@google/genai";
import type { AiConfig, AiProvider, EmbedTaskType, GenerateJsonOptions } from "./types";

function stripJsonCodeFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

function normalizeUnitVector(values: number[]): number[] {
  const norm = Math.sqrt(values.reduce((acc, v) => acc + v * v, 0));
  if (norm === 0) return values;
  return values.map((v) => v / norm);
}

export class VertexAiProvider implements AiProvider {
  public readonly name = "vertex" as const;
  private readonly client: GoogleGenAI;
  private readonly config: AiConfig;

  constructor(config: AiConfig) {
    if (!config.project) {
      throw new Error("GOOGLE_CLOUD_PROJECT is required when AI_PROVIDER=vertex.");
    }
    this.config = config;
    this.client = new GoogleGenAI({
      vertexai: true,
      project: config.project,
      location: config.location,
    });
  }

  async generateJson<T>(options: GenerateJsonOptions<T>): Promise<T> {
    const response = await this.client.models.generateContent({
      model: this.config.textModel,
      contents: options.prompt,
      config: {
        systemInstruction: options.systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const rawText = response.text;
    if (!rawText) {
      throw new Error("Vertex AI returned an empty response.");
    }

    const parsed: unknown = JSON.parse(stripJsonCodeFences(rawText));
    return options.schema.parse(parsed);
  }

  async embed(text: string, taskType: EmbedTaskType = "RETRIEVAL_DOCUMENT"): Promise<number[]> {
    const response = await this.client.models.embedContent({
      model: this.config.embeddingModel,
      contents: text,
      config: {
        outputDimensionality: this.config.embeddingDim,
        taskType,
      },
    });

    const values = response.embeddings?.[0]?.values;
    if (!values || values.length !== this.config.embeddingDim) {
      throw new Error(
        `Vertex AI returned an unexpected embedding length (expected ${this.config.embeddingDim}).`,
      );
    }

    return normalizeUnitVector(values);
  }
}
