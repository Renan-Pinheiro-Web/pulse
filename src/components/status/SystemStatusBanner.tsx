import { cn } from "@/lib/utils";
import { SYSTEM_STATUS_LABELS } from "@/lib/constants";
import type { SystemStatus } from "@/types";
import { StatusDot } from "@/components/status/StatusDot";

const STYLES: Record<SystemStatus, string> = {
  operational: "border-pulse/30 bg-pulse-soft text-pulse",
  degraded: "border-amber/30 bg-amber-soft text-amber",
  outage: "border-coral/30 bg-coral-soft text-coral",
};

const DOT_STATUS: Record<SystemStatus, "operational" | "degraded" | "down"> = {
  operational: "operational",
  degraded: "degraded",
  outage: "down",
};

export function SystemStatusBanner({ status }: { status: SystemStatus }) {
  return (
    <div className={cn("flex items-center gap-3 border px-5 py-4", STYLES[status])}>
      <StatusDot status={DOT_STATUS[status]} className="size-3" />
      <p className="font-display text-lg font-medium">{SYSTEM_STATUS_LABELS[status]}</p>
    </div>
  );
}
