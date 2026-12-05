import type { AiProvider, EmbedTaskType, GenerateJsonOptions } from "./types";

const POLISH_MAP: Record<string, string> = {
  ą: "a",
  ć: "c",
  ę: "e",
  ł: "l",
  ń: "n",
  ó: "o",
  ś: "s",
  ź: "z",
  ż: "z",
};

const STOP_WORDS = new Set([
  "oraz",
  "albo",
  "jest",
  "ktory",
  "ktora",
  "ktore",
  "przez",
  "dla",
  "nad",
  "pod",
  "bez",
  "jak",
  "jako",
  "tego",
  "tej",
  "tym",
  "sie",
  "nie",
  "tak",
  "mam",
  "mamy",
  "chce",
  "prosty",
  "proste",
  "prostego",
  "maly",
  "mala",
  "male",
  "aplikacja",
  "system",
  "narzedzie",
  "projekt",
  "potrzebuje",
  "prowadze",
]);

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (char) => POLISH_MAP[char] ?? char)
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function fnv1aHash(token: string, seed: number): number {
  let hash = seed >>> 0;
  for (let i = 0; i < token.length; i += 1) {
    hash ^= token.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

function extractTokens(text: string): string[] {
  const normalized = normalizeText(text);
  if (!normalized) return ["empty"];

  const words = normalized.split(" ").filter((word) => word.length >= 3 && !STOP_WORDS.has(word));
  const tokens: string[] = [];

  for (const word of words) {
    tokens.push(`w:${word}`);
    if (word.length >= 5) {
      tokens.push(`s:${word.slice(0, 5)}`);
    }
    if (word.length >= 6) {
      tokens.push(`s4:${word.slice(0, 4)}`);
    }
  }

  return tokens.length > 0 ? tokens : ["fallback"];
}

export class MockAiProvider implements AiProvider {
  public readonly name = "mock" as const;
  private readonly embeddingDim: number;

  constructor(embeddingDim: number) {
    this.embeddingDim = embeddingDim;
  }

  async embed(text: string, _taskType?: EmbedTaskType): Promise<number[]> {
    void _taskType;
    const vector = new Array<number>(this.embeddingDim).fill(0);
    const tokens = extractTokens(text);

    for (const token of tokens) {
      const idx1 = fnv1aHash(token, 2166136261) % this.embeddingDim;
      const idx2 = fnv1aHash(token, 374761393) % this.embeddingDim;
      const sign1 = (fnv1aHash(token, 668265263) & 1) === 0 ? 1 : -1;
      const sign2 = (fnv1aHash(token, 1274126177) & 1) === 0 ? 1 : -1;
      const weight = token.startsWith("w:") ? 1.5 : 1.0;

      vector[idx1] = (vector[idx1] ?? 0) + sign1 * weight;
      vector[idx2] = (vector[idx2] ?? 0) + sign2 * (weight * 0.5);
    }

    const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
    if (norm === 0) {
      vector[0] = 1;
      return vector;
    }
    return vector.map((val) => val / norm);
  }

  async generateJson<T>(options: GenerateJsonOptions<T>): Promise<T> {
    if (options.task === "generate_card") {
      const repoMatch = options.prompt.match(/repo(?:FullName)?:\s*([^\n\r]+)/i);
      const repoFullName = repoMatch?.[1]?.trim() || "autor/projekt-demo";
      const repoSlug = repoFullName.split("/").pop() ?? "projekt-demo";
      const title = repoSlug
        .split(/[-_]+/)
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");

      const mockCard = {
        title: title || "Aplikacja z GitHuba",
        summary:
          "Gotowa podstawa aplikacji webowej przygotowana jako projekt studencki lub hackathonowy. Ułatwia codzienną organizację pracy małym zespołom i lokalnym inicjatywom bez zbędnych kosztów.",
        tags: ["organizacja", "aplikacja webowa", "open-source", "dla małych firm"],
        stack: ["TypeScript", "Next.js", "PostgreSQL"],
        readiness: "MVP",
        whatWorks: [
          "Podstawowy interfejs użytkownika i nawigacja",
          "Zapis danych w bazie i prosty panel zarządzania",
        ],
        whatMissing: [
          "Automatyczne powiadomienia e-mail lub SMS",
          "Rozbudowana instrukcja wdrożenia dla osób nietechnicznych",
        ],
        linkedinText: `Odkurzyłem swój projekt ${title || repoSlug} i udostępniam go za darmo na ShelfLife! Jeśli ktoś szuka prostego narzędzia do codziennej pracy albo chce rozwinąć go dalej — zapraszam do kontaktu. #NieMarnujPodajDalej #ShelfLife #OpenSource`,
        suggestedLicence: "MIT",
        suggestedMode: "CO_DEVELOP",
      };

      return options.schema.parse(mockCard);
    }

    if (options.task === "match_gap") {
      const mockGap = {
        coJuzMa: [
          "Gotowy szkielet aplikacji odpowiadający głównym punktom Twojej potrzeby",
          "Prosty, czytelny interfejs gotowy do dalszego dostosowania",
        ],
        czegoBrakuje: [
          "Automatycznych powiadomień SMS dla klientów",
          "Integracji z płatnościami online",
        ],
        explanation:
          "Projekt dobrze pokrywa podstawowe wymagania z opisu i wymaga jedynie dopracowania funkcji dodatkowych.",
      };
      return options.schema.parse(mockGap);
    }

    return options.schema.parse({});
  }
}
