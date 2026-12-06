import { pl } from "@/features/i18n/pl";
import type { ReadinessLevelValue } from "@/server/api-types";
import { READINESS_LEVELS } from "@/server/validation";

/** Prototype → MVP → Ready, with the current stage highlighted and explained. */
export function StageTimeline({ readiness }: { readiness: ReadinessLevelValue }) {
  const currentIndex = READINESS_LEVELS.indexOf(readiness);
  return (
    <div className="space-y-3">
      <ol className="grid grid-cols-3 gap-2">
        {READINESS_LEVELS.map((level, index) => {
          const reached = index <= currentIndex;
          const current = index === currentIndex;
          return (
            <li
              key={level}
              aria-current={current ? "step" : undefined}
              className={`flex min-h-[3.25rem] items-center justify-center rounded-xl border px-2 py-2 text-center text-sm leading-tight transition-colors ${
                current
                  ? "btn-chrome"
                  : reached
                    ? "border-white/30 bg-white/10 text-white"
                    : "border-white/10 bg-white/[0.02] text-muted-foreground"
              }`}
            >
              {pl.readiness[level]}
              {current ? <span className="sr-only"> ({pl.showcase.currentStage})</span> : null}
            </li>
          );
        })}
      </ol>
      <p className="text-sm">{pl.showcase.stages[readiness]}</p>
    </div>
  );
}
