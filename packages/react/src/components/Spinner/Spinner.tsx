import type { HTMLAttributes, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Spinner.css";

export type SpinnerSize = "sm" | "md" | "lg" | "xl";
export type SpinnerColor = "current" | "accent" | "success" | "warning" | "danger";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Size scale: `"sm"`, `"md"` (default), `"lg"`, or `"xl"`. */
  size?: SpinnerSize;
  /** Semantic color variant. Defaults to `"accent"`. */
  color?: SpinnerColor;
  ref?: Ref<HTMLSpanElement>;
}

export function Spinner({
  size = "md",
  color = "accent",
  role = "status",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  ref,
  ...rest
}: SpinnerProps) {
  const resolvedAriaLabel = ariaLabel ?? (ariaLabelledBy ? undefined : "加载中");

  return (
    <span
      ref={ref}
      role={role}
      aria-label={resolvedAriaLabel}
      aria-labelledby={ariaLabelledBy}
      data-slot="spinner"
      data-size={size}
      data-color={color}
      className={cn(
        "nd-spinner",
        `nd-spinner--${size}`,
        `nd-spinner--${color}`,
        className,
      )}
      {...rest}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="nd-spinner__svg"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="2.5"
          className="nd-spinner__track"
        />
        <path
          d="M12 3a9 9 0 0 1 9 9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="nd-spinner__arc"
        />
      </svg>
    </span>
  );
}

Spinner.displayName = "NextDesign.Spinner";
