import { cn } from "@/lib/utils";

type PulseLineProps = {
  tone?: "pulse" | "amber" | "coral";
  className?: string;
};

const COLORS = {
  pulse: "var(--color-pulse)",
  amber: "var(--color-amber)",
  coral: "var(--color-coral)",
};

export function PulseLine({ tone = "pulse", className }: PulseLineProps) {
  return (
    <svg
      viewBox="0 0 400 80"
      preserveAspectRatio="none"
      role="presentation"
      className={cn("h-16 w-full", className)}
    >
      <path
        d="M0 40 H120 L138 40 L150 12 L166 68 L180 40 L200 40 L214 26 L228 54 L240 40 H400"
        fill="none"
        stroke={COLORS[tone]}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
