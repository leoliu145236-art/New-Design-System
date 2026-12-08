import type { HTMLAttributes, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Badge.css";

export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  ref?: Ref<HTMLSpanElement>;
}

/**
 * Semantic status pill badge.
 */
export function Badge({
  tone = "neutral",
  className,
  ref,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      ref={ref}
      className={cn("nd-badge", tone !== "neutral" && `nd-badge--${tone}`, className)}
      {...rest}
    >
      {children}
    </span>
  );
}
