import type { HTMLAttributes, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Separator.css";

export type SeparatorOrientation = "horizontal" | "vertical";
export type SeparatorVariant = "default" | "secondary" | "tertiary";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** Layout direction: `"horizontal"` (default) or `"vertical"`. */
  orientation?: SeparatorOrientation;
  /** Visual contrast level: `"default"`, `"secondary"`, or `"tertiary"`. */
  variant?: SeparatorVariant;
  /** When `true`, hides the separator from assistive technology. Defaults to `false`. */
  isDecorative?: boolean;
  ref?: Ref<HTMLDivElement>;
}

export function Separator({
  orientation = "horizontal",
  variant = "default",
  isDecorative = false,
  className,
  ref,
  ...rest
}: SeparatorProps) {
  return (
    <div
      ref={ref}
      role={isDecorative ? "none" : "separator"}
      aria-orientation={isDecorative ? undefined : orientation}
      aria-hidden={isDecorative ? true : undefined}
      data-slot="separator"
      data-orientation={orientation}
      data-variant={variant}
      className={cn(
        "nd-separator",
        `nd-separator--${orientation}`,
        `nd-separator--${variant}`,
        className,
      )}
      {...rest}
    />
  );
}

Separator.displayName = "NextDesign.Separator";
