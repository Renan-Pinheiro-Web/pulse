import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SlotProps = { children?: ReactNode; className?: string } & Record<string, unknown>;

export function Slot({ children, className, ...props }: SlotProps) {
  const child = Children.only(children) as ReactElement<{ className?: string }>;
  if (!isValidElement(child)) return null;

  return cloneElement(child, {
    ...props,
    className: cn(className, child.props.className),
  } as never);
}
