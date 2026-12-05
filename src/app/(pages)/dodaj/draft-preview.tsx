import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { pl } from "@/features/i18n/pl";
import type { ProjectDraft } from "@/features/project-import/api";

const copy = pl.projectImport;

export function DraftPreview({ draft, onEdit }: { draft: ProjectDraft; onEdit: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{draft.title}</CardTitle>
        <p>{draft.summary}</p>
        <p>
          {pl.readiness[draft.readiness]} · {pl.modes[draft.suggestedMode]} ·{" "}
          {draft.suggestedLicence}
        </p>
        <p>{[...draft.tags, ...draft.stack].join(" · ")}</p>
        <h3>{pl.match.whatWorksHeading}</h3>
        <p>{draft.whatWorks.join(" · ")}</p>
        <h3>{pl.match.whatMissingHeading}</h3>
        <p>{draft.whatMissing.join(" · ")}</p>
        <h3>{copy.linkedin}</h3>
        <p>{draft.linkedinText}</p>
        <p>
          <Button asChild variant="outline">
            <a href="https://github.com/bit-hack-2026-karzhaneuski/shelflife/issues/9">
              {copy.sharedCardIssue}
            </a>
          </Button>
        </p>
        <p>
          <Button onClick={onEdit}>{copy.edit}</Button>
        </p>
      </CardHeader>
    </Card>
  );
}

// #11 replaces this placeholder with the editor, using the full generated draft.
export function DraftEditor({ draft, onBack }: { draft: ProjectDraft; onBack: () => void }) {
  return (
    <section>
      <h2 tabIndex={-1} ref={(heading) => heading?.focus()}>
        {copy.editorHeading}
      </h2>
      <p>{draft.title}</p>
      <p>{copy.editorPending}</p>
      <Button onClick={onBack}>{copy.back}</Button>
    </section>
  );
}
