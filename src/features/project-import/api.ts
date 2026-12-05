import type { operations } from "@/types/api";

type RepoList = operations["listMyRepos"]["responses"][200]["content"]["application/json"];
export type ProjectDraft =
  operations["generateProjectCard"]["responses"][200]["content"]["application/json"];
type GenerateInput =
  operations["generateProjectCard"]["requestBody"]["content"]["application/json"];

async function request<T>(url: string, init?: RequestInit) {
  try {
    const response = await fetch(url, init);
    if (response.status === 401) return { status: "unauthorized" } as const;
    if (response.ok) return { status: "success", data: (await response.json()) as T } as const;
  } catch {
    // Network failures and unreadable responses can be retried from the picker.
  }
  return { status: "error" } as const;
}

export function listMyRepos(signal: AbortSignal) {
  return request<RepoList>("/api/repos", { signal, cache: "no-store" });
}

export function generateProjectCard(repoFullName: string) {
  const body: GenerateInput = { repoFullName };
  return request<ProjectDraft>("/api/projects/generate-card", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function filterRepos(repos: RepoList["repos"], query: string) {
  const needle = query.trim().toLowerCase();
  return repos.filter(
    ({ fullName, description }) =>
      fullName.toLowerCase().includes(needle) || description?.toLowerCase().includes(needle),
  );
}
