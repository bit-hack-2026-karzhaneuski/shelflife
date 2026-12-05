import { Button } from "@/components/ui/button";
import { pl } from "@/features/i18n/pl";
import type { ProjectDraft } from "@/features/project-import/api";

const copy = pl.projectImport;

export function DraftPreview({ draft, onEdit }: { draft: ProjectDraft; onEdit: () => void }) {
  return (
    <section>
      <h2 tabIndex={-1} ref={(heading) => heading?.focus()}>
        {draft.title}
      </h2>
      <p>{draft.summary}</p>
      <p>
        {pl.readiness[draft.readiness]} · {pl.modes[draft.suggestedMode]} · {draft.suggestedLicence}
      </p>
      <p>{[...draft.tags, ...draft.stack].join(" · ")}</p>
      <h3>{pl.match.whatWorksHeading}</h3>
      <p>{draft.whatWorks.join(" · ")}</p>
      <h3>{pl.match.whatMissingHeading}</h3>
      <p>{draft.whatMissing.join(" · ")}</p>
      <h3>{copy.linkedin}</h3>
      <p>{draft.linkedinText}</p>
      <Button asChild variant="outline" size="sm">
        <a href="https://github.com/bit-hack-2026-karzhaneuski/shelflife/issues/9">
          {copy.sharedCardIssue}
        </a>
      </Button>
      <Button onClick={onEdit}>{copy.edit}</Button>
    </section>
  );
}

export function DraftEditor({ draft, onBack }: { draft: ProjectDraft; onBack: () => void }) {
  return (
    <section>
      <h2 tabIndex={-1} ref={(heading) => heading?.focus()}>
        {draft.title}
      </h2>
      <p>{copy.editorPending}</p>
      <Button onClick={onBack}>{copy.back}</Button>
    </section>
  );
}
