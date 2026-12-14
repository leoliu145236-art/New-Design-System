import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Chip.css";

export type ChipColor = "default" | "accent" | "success" | "warning" | "danger";
export type ChipVariant = "primary" | "secondary" | "tertiary" | "soft";
export type ChipSize = "sm" | "md" | "lg";

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Semantic color theme. Defaults to `"default"`. */
  color?: ChipColor;
  /** Visual variant: `"primary"`, `"secondary"` (default), `"tertiary"`, or `"soft"`. */
  variant?: ChipVariant;
  /** Size scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: ChipSize;
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface ChipLabelProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function ChipLabel({ className, children, ref, ...rest }: ChipLabelProps) {
  return (
    <span
      ref={ref}
      data-slot="chip-label"
      className={cn("nd-chip__label", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

ChipLabel.displayName = "NextDesign.Chip.Label";

function ChipRoot({
  color = "default",
  variant = "secondary",
  size = "md",
  className,
  children,
  ref,
  ...rest
}: ChipProps) {
  const content =
    typeof children === "string" || typeof children === "number" ? (
      <ChipLabel>{children}</ChipLabel>
    ) : (
      children
    );

  return (
    <span
      ref={ref}
      data-slot="chip"
      data-color={color}
      data-variant={variant}
      data-size={size}
      className={cn(
        "nd-chip",
        `nd-chip--${variant}`,
        `nd-chip--${color}`,
        `nd-chip--${size}`,
        className,
      )}
      {...rest}
    >
      {content}
    </span>
  );
}

ChipRoot.displayName = "NextDesign.Chip";

export const Chip = Object.assign(ChipRoot, {
  Label: ChipLabel,
});

export { ChipLabel };
