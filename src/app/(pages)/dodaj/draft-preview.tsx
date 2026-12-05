"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { pl } from "@/features/i18n/pl";
import type { ProjectDraft } from "@/features/project-import/api";

const copy = pl.projectImport;
const cardIssue = "https://github.com/bit-hack-2026-karzhaneuski/shelflife/issues/9";

function DraftHeading({ draft }: { draft: ProjectDraft }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), [draft]);
  return (
    <h2 tabIndex={-1} ref={heading}>
      {draft.title}
    </h2>
  );
}

function DraftList({ items }: { items: string[] }) {
  const rows = items.map((item, index) => <li key={index}>{item}</li>);
  return <ul>{rows}</ul>;
}

export function DraftPreview({ draft, onEdit }: { draft: ProjectDraft; onEdit: () => void }) {
  return (
    <section>
      <DraftHeading draft={draft} />
      <p>{draft.summary}</p>
      <p>
        {pl.readiness[draft.readiness]} · {pl.modes[draft.suggestedMode]} · {draft.suggestedLicence}
      </p>
      <p>{[...draft.tags, ...draft.stack].join(" · ")}</p>
      <h3>{pl.match.whatWorksHeading}</h3>
      <DraftList items={draft.whatWorks} />
      <h3>{pl.match.whatMissingHeading}</h3>
      <DraftList items={draft.whatMissing} />
      <h3>{copy.linkedin}</h3>
      <p>{draft.linkedinText}</p>
      <a href={cardIssue} target="_blank" rel="noopener noreferrer">
        {copy.sharedCardIssue}
      </a>
      <Button onClick={onEdit}>{copy.edit}</Button>
    </section>
  );
}

export function DraftEditor({ draft, onBack }: { draft: ProjectDraft; onBack: () => void }) {
  return (
    <section>
      <DraftHeading draft={draft} />
      <p>{copy.editorPending}</p>
      <Button onClick={onBack}>{copy.back}</Button>
    </section>
  );
}
