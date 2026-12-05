import { z } from "zod";

export const HANDOVER_MODES = ["USE", "CO_DEVELOP", "TAKE_OVER"] as const;
export const READINESS_LEVELS = ["PROTOTYPE", "MVP", "READY"] as const;
export const REQUEST_STATUSES = ["NEW", "ACCEPTED", "REJECTED"] as const;
export const NEED_STATUSES = ["OPEN", "RESOLVED", "CLOSED"] as const;
export const SUPPORTED_LICENCES = [
  "MIT",
  "Apache-2.0",
  "GPL-3.0",
  "BSD-3",
  "CC-BY-4.0",
  "Inna/Brak",
] as const;

export const handoverModeSchema = z.enum(HANDOVER_MODES);
export const readinessLevelSchema = z.enum(READINESS_LEVELS);
export const requestStatusSchema = z.enum(REQUEST_STATUSES);
export const needStatusSchema = z.enum(NEED_STATUSES);

const githubRepoFullNameRegex = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

export const generateCardRequestSchema = z.object({
  repoFullName: z
    .string()
    .trim()
    .regex(githubRepoFullNameRegex, "Podaj poprawną nazwę repozytorium (właściciel/nazwa)."),
});

export const createProjectSchema = z.object({
  repoFullName: z
    .string()
    .trim()
    .regex(githubRepoFullNameRegex, "Nieprawidłowa nazwa repozytorium GitHub."),
  repoUrl: z.url("Podaj poprawny adres URL repozytorium."),
  title: z.string().trim().min(3, "Tytuł projektu jest za krótki.").max(120),
  summary: z
    .string()
    .trim()
    .min(20, "Opis projektu powinien mieć co najmniej 20 znaków.")
    .max(1500),
  tags: z.array(z.string().trim().min(1).max(40)).min(1, "Dodaj co najmniej jeden tag.").max(8),
  stack: z.array(z.string().trim().min(1).max(40)).min(1, "Podaj użyte technologie.").max(12),
  readiness: readinessLevelSchema,
  licence: z.string().trim().min(1, "Wybierz licencję.").max(40),
  mode: handoverModeSchema,
  whatWorks: z.array(z.string().trim().min(2).max(200)).min(1).max(10),
  whatMissing: z.array(z.string().trim().min(2).max(200)).min(1).max(10),
  linkedinText: z.string().trim().min(20).max(2000),
});

export const matchRequestSchema = z.object({
  query: z
    .string()
    .trim()
    .min(10, "Opisz swoją potrzebę nieco dokładniej (min. 10 znaków).")
    .max(1000, "Opis potrzeby może mieć maksymalnie 1000 znaków."),
});

export const createRequestSchema = z.object({
  projectId: z.string().trim().min(1, "Brak identyfikatora projektu."),
  requesterName: z.string().trim().min(2, "Podaj swoje imię.").max(100),
  requesterEmail: z.email("Podaj poprawny adres e-mail."),
  action: handoverModeSchema,
  message: z
    .string()
    .trim()
    .min(10, "Wiadomość powinna mieć co najmniej 10 znaków.")
    .max(2000, "Wiadomość jest za długa."),
  consent: z.literal(true, {
    message: "Musisz wyrazić zgodę na przekazanie adresu e-mail autorowi projektu.",
  }),
  website: z.string().optional(),
});

export const updateRequestStatusSchema = z.object({
  status: requestStatusSchema,
});

export const createNeedSchema = z.object({
  title: z.string().trim().min(5, "Tytuł potrzeby powinien mieć co najmniej 5 znaków.").max(140),
  description: z
    .string()
    .trim()
    .min(15, "Opisz potrzebę dokładniej (min. 15 znaków).")
    .max(2000, "Opis potrzeby jest za długi."),
  tags: z.array(z.string().trim().min(1).max(40)).max(6).optional().default([]),
  contactEmail: z
    .union([z.email("Podaj poprawny adres e-mail."), z.literal("")])
    .optional()
    .transform((value) => (value ? value : undefined)),
  website: z.string().optional(),
});

export const createNeedResponseSchema = z
  .object({
    projectId: z.string().trim().min(1).optional(),
    repoUrl: z.url("Podaj poprawny adres URL repozytorium GitHub.").optional(),
    message: z
      .string()
      .trim()
      .min(10, "Dodaj krótką wiadomość (min. 10 znaków).")
      .max(1000, "Wiadomość może mieć maksymalnie 1000 znaków."),
  })
  .refine((data) => Boolean(data.projectId || data.repoUrl), {
    message: "Wybierz opublikowany projekt lub podaj link do repozytorium GitHub.",
    path: ["projectId"],
  });

export function slugify(input: string): string {
  const polishMap: Record<string, string> = {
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
  return input
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (char) => polishMap[char] ?? char)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}
