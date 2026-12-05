export interface GitHubRepoSummary {
  id: number;
  fullName: string;
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  updatedAt: string;
  licence: string | null;
}

export interface InspectedRepo {
  fullName: string;
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  topics: string[];
  licence: string | null;
  readme: string;
  fileTree: string[];
  manifests: Record<string, string>;
}

const GITHUB_API_BASE = "https://api.github.com";
const MAX_README_CHARS = 4_000;
const MAX_MANIFEST_CHARS = 2_000;
const MANIFEST_FILES = [
  "package.json",
  "pyproject.toml",
  "requirements.txt",
  "Cargo.toml",
  "go.mod",
];

interface GitHubApiRepo {
  id: number;
  full_name: string;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  private: boolean;
  topics?: string[];
  license?: { spdx_id?: string | null } | null;
}

interface GitHubContentItem {
  name: string;
  path: string;
  type: string;
  content?: string;
  encoding?: string;
}

function buildHeaders(accessToken?: string): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "ShelfLife-App",
  };
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  return headers;
}

function decodeBase64Content(content: string | undefined, encoding: string | undefined): string {
  if (!content) return "";
  if (encoding === "base64") {
    return Buffer.from(content.replace(/\n/g, ""), "base64").toString("utf8");
  }
  return content;
}

export async function listAuthorRepos(
  accessToken: string,
  query?: string,
  fetchImpl: typeof fetch = fetch,
): Promise<GitHubRepoSummary[]> {
  const response = await fetchImpl(
    `${GITHUB_API_BASE}/user/repos?visibility=public&affiliation=owner&sort=updated&per_page=100`,
    {
      headers: buildHeaders(accessToken),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub API error (${response.status}) while listing repositories.`);
  }

  const rawRepos = (await response.json()) as GitHubApiRepo[];
  const normalizedQuery = query?.trim().toLowerCase();

  return rawRepos
    .filter((repo) => !repo.private)
    .map((repo) => ({
      id: repo.id,
      fullName: repo.full_name,
      name: repo.name,
      htmlUrl: repo.html_url,
      description: repo.description,
      language: repo.language,
      stargazersCount: repo.stargazers_count,
      updatedAt: repo.updated_at,
      licence:
        repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION"
          ? repo.license.spdx_id
          : null,
    }))
    .filter((repo) => {
      if (!normalizedQuery) return true;
      return (
        repo.fullName.toLowerCase().includes(normalizedQuery) ||
        (repo.description ?? "").toLowerCase().includes(normalizedQuery)
      );
    });
}

export async function inspectPublicRepo(
  repoFullName: string,
  accessToken?: string,
  fetchImpl: typeof fetch = fetch,
): Promise<InspectedRepo> {
  const headers = buildHeaders(accessToken);

  const [repoRes, readmeRes, contentsRes] = await Promise.all([
    fetchImpl(`${GITHUB_API_BASE}/repos/${repoFullName}`, { headers, cache: "no-store" }),
    fetchImpl(`${GITHUB_API_BASE}/repos/${repoFullName}/readme`, { headers, cache: "no-store" }),
    fetchImpl(`${GITHUB_API_BASE}/repos/${repoFullName}/contents`, { headers, cache: "no-store" }),
  ]);

  if (!repoRes.ok) {
    throw new Error(`Nie znaleziono publicznego repozytorium ${repoFullName} (${repoRes.status}).`);
  }

  const repo = (await repoRes.json()) as GitHubApiRepo;
  if (repo.private) {
    throw new Error("ShelfLife obsługuje wyłącznie publiczne repozytoria.");
  }

  let readme = "";
  if (readmeRes.ok) {
    const readmeJson = (await readmeRes.json()) as GitHubContentItem;
    readme = decodeBase64Content(readmeJson.content, readmeJson.encoding).slice(
      0,
      MAX_README_CHARS,
    );
  }

  let fileTree: string[] = [];
  const manifests: Record<string, string> = {};

  if (contentsRes.ok) {
    const items = (await contentsRes.json()) as GitHubContentItem[];
    if (Array.isArray(items)) {
      fileTree = items
        .slice(0, 60)
        .map((item) => (item.type === "dir" ? `${item.path}/` : item.path));

      const presentManifests = items.filter(
        (item) => item.type === "file" && MANIFEST_FILES.includes(item.name),
      );

      await Promise.all(
        presentManifests.map(async (manifest) => {
          const fileRes = await fetchImpl(
            `${GITHUB_API_BASE}/repos/${repoFullName}/contents/${manifest.path}`,
            { headers, cache: "no-store" },
          );
          if (!fileRes.ok) return;
          const fileJson = (await fileRes.json()) as GitHubContentItem;
          manifests[manifest.name] = decodeBase64Content(fileJson.content, fileJson.encoding).slice(
            0,
            MAX_MANIFEST_CHARS,
          );
        }),
      );
    }
  }

  return {
    fullName: repo.full_name,
    name: repo.name,
    htmlUrl: repo.html_url,
    description: repo.description,
    language: repo.language,
    topics: repo.topics ?? [],
    licence:
      repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION" ? repo.license.spdx_id : null,
    readme,
    fileTree,
    manifests,
  };
}
