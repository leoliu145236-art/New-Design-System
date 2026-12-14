import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Surface.css";

export type SurfaceVariant = "default" | "secondary" | "tertiary" | "transparent";

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** Surface visual prominence tier. Defaults to `"default"`. */
  variant?: SurfaceVariant;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export function Surface({
  variant = "default",
  className,
  children,
  ref,
  ...rest
}: SurfaceProps) {
  return (
    <div
      ref={ref}
      data-slot="surface"
      data-variant={variant}
      className={cn("nd-surface", `nd-surface--${variant}`, className)}
      {...rest}
    >
      {children}
    </div>
  );
}

Surface.displayName = "NextDesign.Surface";
