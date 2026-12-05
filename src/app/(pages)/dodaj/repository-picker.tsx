"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { pl } from "@/features/i18n/pl";
import {
  filterRepos,
  generateProjectCard,
  listMyRepos,
  type ProjectDraft,
} from "@/features/project-import/api";
import { DraftEditor, DraftPreview } from "./draft-preview";

const copy = pl.projectImport;

export function RepositoryPicker({ signInAction }: { signInAction: () => Promise<void> }) {
  const [repos, setRepos] = useState<Awaited<ReturnType<typeof listMyRepos>>>();
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const [draft, setDraft] = useState<ProjectDraft>();
  const [generating, setGenerating] = useState(false);
  const [failure, setFailure] = useState<"unauthorized" | "error">();
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void listMyRepos(controller.signal).then((result) => {
      if (!controller.signal.aborted) setRepos(result);
    });
    return () => controller.abort();
  }, [attempt]);

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || generating) return;
    setGenerating(true);
    setFailure(undefined);
    setDraft(undefined);
    const result = await generateProjectCard(selected);
    if (result.status === "success") setDraft(result.data);
    else setFailure(result.status);
    setGenerating(false);
  }

  if (!repos) return <p role="status">{copy.loadingRepos}</p>;
  if (repos.status === "unauthorized" || failure === "unauthorized") {
    return (
      <form action={signInAction}>
        <p role="alert">{copy.signInAgain}</p>
        <Button type="submit">{pl.nav.signInGithub}</Button>
      </form>
    );
  }
  if (repos.status === "error") {
    return (
      <>
        <p role="alert">{copy.repoError}</p>
        <Button
          onClick={() => {
            setRepos(undefined);
            setAttempt((previous) => previous + 1);
          }}
        >
          {copy.retry}
        </Button>
      </>
    );
  }
  if (!repos.data.repos.length) return <p role="status">{copy.noRepos}</p>;
  if (editing && draft) return <DraftEditor draft={draft} onBack={() => setEditing(false)} />;

  const matches = filterRepos(repos.data.repos, query);
  const visibleSelection = matches.some((repo) => repo.fullName === selected) ? selected : "";
  return (
    <>
      <form onSubmit={generate}>
        <div>
          <label htmlFor="repo-filter">{copy.filter}</label>
          <input
            id="repo-filter"
            type="search"
            disabled={generating}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="repository">{copy.repoLabel}</label>
          <select
            id="repository"
            value={visibleSelection}
            required
            disabled={generating || !matches.length}
            onChange={(event) => {
              setSelected(event.target.value);
              setDraft(undefined);
              setFailure(undefined);
            }}
          >
            <option value="">{copy.chooseRepo}</option>
            {matches.map((repo) => (
              <option key={repo.id} value={repo.fullName}>
                {repo.fullName}
              </option>
            ))}
          </select>
        </div>
        {!matches.length && <p role="status">{copy.noMatches}</p>}
        <Button type="submit" disabled={!visibleSelection || generating}>
          {failure ? copy.retryCard : copy.generate}
        </Button>
      </form>
      <p role="status">{generating ? copy.generating : draft ? copy.generated : ""}</p>
      {failure && <p role="alert">{copy.cardError}</p>}
      {draft && <DraftPreview draft={draft} onEdit={() => setEditing(true)} />}
    </>
  );
}
