import { cn, formatDateTime } from "@/lib/utils";
import { STAGE_LABELS } from "@/lib/constants";
import type { IncidentUpdate } from "@/types";

const STAGE_TONE: Record<string, string> = {
  investigando: "bg-coral",
  identificado: "bg-amber",
  monitorando: "bg-amber",
  resolvido: "bg-pulse",
};

export function IncidentTimeline({ updates }: { updates: IncidentUpdate[] }) {
  const ordered = [...updates].reverse();

  return (
    <ol className="relative space-y-6 border-l border-line pl-6">
      {ordered.map((update, index) => (
        <li key={update.timestamp} className="relative">
          <span
            className={cn(
              "absolute -left-[1.65rem] top-1 size-2.5 rounded-full ring-4 ring-void",
              STAGE_TONE[update.stage],
            )}
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-baseline gap-2">
            <p className="font-display text-sm font-medium text-ink">{STAGE_LABELS[update.stage]}</p>
            <time dateTime={update.timestamp} className="font-mono text-xs text-muted">
              {formatDateTime(update.timestamp)}
            </time>
          </div>
          <p className="mt-1 text-sm text-muted">{update.message}</p>
          {index === 0 && ordered.length > 1 ? (
            <span className="tag mt-1 inline-block text-pulse">Atualização mais recente</span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
