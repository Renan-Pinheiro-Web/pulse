import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const badge = cva(
  "inline-flex items-center gap-1.5 rounded-panel px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.1em]",
  {
    variants: {
      tone: {
        neutral: "bg-panel-raised text-muted",
        pulse: "bg-pulse-soft text-pulse",
        amber: "bg-amber-soft text-amber",
        coral: "bg-coral-soft text-coral",
        solid: "bg-ink text-void",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export function Badge({
  children,
  tone,
  className,
}: VariantProps<typeof badge> & { children: ReactNode; className?: string }) {
  return <span className={cn(badge({ tone }), className)}>{children}</span>;
}
