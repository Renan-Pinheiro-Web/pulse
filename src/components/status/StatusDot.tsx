import { cn } from "@/lib/utils";
import type { MonitorStatus } from "@/types";

const TONE: Record<MonitorStatus, { bg: string; text: string; live: boolean }> = {
  operational: { bg: "bg-pulse", text: "text-pulse", live: true },
  degraded: { bg: "bg-amber", text: "text-amber", live: true },
  down: { bg: "bg-coral", text: "text-coral", live: true },
};

export function StatusDot({ status, className }: { status: MonitorStatus; className?: string }) {
  const tone = TONE[status];

  return (
    <span
      className={cn("relative inline-flex size-2 rounded-full", tone.bg, tone.text, className)}
      aria-hidden="true"
    >
      {tone.live ? (
        <span className={cn("pulse-live absolute inset-0 rounded-full", tone.bg)} />
      ) : null}
    </span>
  );
}
