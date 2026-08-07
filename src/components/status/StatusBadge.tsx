import { Badge } from "@/components/ui/Badge";
import { StatusDot } from "@/components/status/StatusDot";
import { MONITOR_STATUS_LABELS } from "@/lib/constants";
import type { MonitorStatus } from "@/types";

const TONE_MAP = { operational: "pulse", degraded: "amber", down: "coral" } as const;

export function StatusBadge({ status }: { status: MonitorStatus }) {
  return (
    <Badge tone={TONE_MAP[status]}>
      <StatusDot status={status} />
      {MONITOR_STATUS_LABELS[status]}
    </Badge>
  );
}
