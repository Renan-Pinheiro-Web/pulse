import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  hint,
  tone = "default",
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "pulse" | "amber" | "coral";
  className?: string;
}) {
  const toneClass = {
    default: "text-ink",
    pulse: "text-pulse",
    amber: "text-amber",
    coral: "text-coral",
  }[tone];

  return (
    <div className={cn("bg-panel p-5", className)}>
      <p className="tag">{label}</p>
      <p className={cn("mt-3 font-mono text-2xl", toneClass)}>{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
