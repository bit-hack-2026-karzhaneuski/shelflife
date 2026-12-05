import type { z } from "zod";

export type AiProviderName = "vertex" | "mock";
export type EmbedTaskType = "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY";
export type AiTaskKind = "generate_card" | "match_gap" | "generic";

export interface GenerateJsonOptions<T> {
  prompt: string;
  systemInstruction?: string;
  schema: z.ZodType<T>;
  task?: AiTaskKind;
}

export interface AiProvider {
  readonly name: AiProviderName;
  generateJson<T>(options: GenerateJsonOptions<T>): Promise<T>;
  embed(text: string, taskType?: EmbedTaskType): Promise<number[]>;
}

export interface AiConfig {
  provider: AiProviderName;
  project: string;
  location: string;
  textModel: string;
  embeddingModel: string;
  embeddingDim: number;
}

export const DEFAULT_TEXT_MODEL = "gemini-2.5-flash";
export const DEFAULT_EMBEDDING_MODEL = "gemini-embedding-001";
export const DEFAULT_EMBEDDING_DIM = 768;

export function getAiConfig(
  env: Readonly<Record<string, string | undefined>> = process.env,
): AiConfig {
  const provider: AiProviderName =
    env.AI_PROVIDER?.trim().toLowerCase() === "vertex" ? "vertex" : "mock";
  const parsedDim = Number.parseInt(env.EMBEDDING_DIM ?? "", 10);
  const embeddingDim =
    Number.isInteger(parsedDim) && parsedDim > 0 ? parsedDim : DEFAULT_EMBEDDING_DIM;

  return {
    provider,
    project: env.GOOGLE_CLOUD_PROJECT?.trim() ?? "",
    location: env.GOOGLE_CLOUD_LOCATION?.trim() || "us-central1",
    textModel: env.GEMINI_TEXT_MODEL?.trim() || DEFAULT_TEXT_MODEL,
    embeddingModel: env.GEMINI_EMBEDDING_MODEL?.trim() || DEFAULT_EMBEDDING_MODEL,
    embeddingDim,
  };
}
