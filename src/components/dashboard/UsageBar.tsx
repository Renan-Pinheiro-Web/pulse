import { cn } from "@/lib/utils";
import { usagePercent, usageTone } from "@/lib/plan";

const FILL = {
  pulse: "bg-pulse",
  amber: "bg-amber",
  coral: "bg-coral",
};

export function UsageBar({
  label,
  used,
  limit,
  formatValue,
}: {
  label: string;
  used: number;
  limit: number;
  formatValue: (value: number) => string;
}) {
  const percent = usagePercent(used, limit);
  const tone = usageTone(percent);

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-ink">{label}</span>
        <span className="font-mono text-xs text-muted">
          {formatValue(used)} / {formatValue(limit)}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-panel-raised">
        <div
          className={cn("h-full rounded-full transition-all", FILL[tone])}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label}: ${percent}% usado`}
        />
      </div>
    </div>
  );
}
