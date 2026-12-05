import { afterEach, expect, it, vi } from "vitest";
import { filterRepos, generateProjectCard, listMyRepos } from "@/features/project-import/api";
import type { components } from "@/types/api";

const repo: components["schemas"]["GitHubRepoSummary"] = {
  id: 1,
  fullName: "ola/zapisy",
  name: "zapisy",
  htmlUrl: "https://github.com/ola/zapisy",
  description: "Kalendarz wizyt",
  language: null,
  stargazersCount: 0,
  updatedAt: "2026-01-01T00:00:00Z",
  licence: null,
};

afterEach(() => vi.unstubAllGlobals());

it("filters by full name or description and keeps repos without a description for an empty query", () => {
  const other = { ...repo, id: 2, fullName: "ola/inne", description: null };
  expect(filterRepos([repo, other], " ZAPISY ")).toEqual([repo]);
  expect(filterRepos([repo, other], "kalendarz")).toEqual([repo]);
  expect(filterRepos([repo, other], "brak")).toEqual([]);
  expect(filterRepos([repo, other], "")).toEqual([repo, other]);
});

it("loads the author's repos from the contract endpoint", async () => {
  const data = { repos: [repo] } satisfies components["schemas"]["RepoListResponse"];
  const expired = new Response(null, { status: 401 });
  const fetch = vi.fn().mockResolvedValueOnce(expired).mockResolvedValueOnce(Response.json(data));
  vi.stubGlobal("fetch", fetch);
  const { signal } = new AbortController();
  await expect(listMyRepos(signal)).resolves.toEqual({ status: "unauthorized" });
  await expect(listMyRepos(signal)).resolves.toEqual({ status: "success", data });
  expect(fetch).toHaveBeenCalledWith("/api/repos", { signal, cache: "no-store" });
});

it("sends the selected repo, permits retry, and returns the full draft", async () => {
  const data: components["schemas"]["GeneratedProjectCard"] = {
    repoFullName: repo.fullName,
    repoUrl: repo.htmlUrl,
    title: "Terminarz",
    summary: "Prosty kalendarz wizyt.",
    tags: ["zapisy"],
    stack: ["TypeScript"],
    readiness: "MVP",
    whatWorks: ["Dodawanie wizyt"],
    whatMissing: ["Przypomnienia"],
    linkedinText: "Udostępniam terminarz.",
    suggestedLicence: "MIT",
    suggestedMode: "USE",
  };
  const fetch = vi
    .fn()
    .mockRejectedValueOnce(new TypeError())
    .mockResolvedValue(Response.json(data));
  vi.stubGlobal("fetch", fetch);
  await expect(generateProjectCard(repo.fullName)).resolves.toEqual({ status: "error" });
  await expect(generateProjectCard(repo.fullName)).resolves.toEqual({ status: "success", data });
  expect(fetch).toHaveBeenLastCalledWith("/api/projects/generate-card", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ repoFullName: repo.fullName }),
  });
});
