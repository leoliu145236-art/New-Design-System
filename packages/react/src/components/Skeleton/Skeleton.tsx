import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Skeleton.css";

export type SkeletonAnimationType = "shimmer" | "pulse" | "none";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Animation style: `"shimmer"` (default), `"pulse"`, or `"none"`. */
  animationType?: SkeletonAnimationType;
  /** When `true` and `children` is provided, renders `children` directly instead of the placeholder. */
  isLoaded?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export function Skeleton({
  animationType = "shimmer",
  isLoaded = false,
  className,
  children,
  ref,
  ...rest
}: SkeletonProps) {
  if (isLoaded && children !== undefined) {
    return <>{children}</>;
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="skeleton"
      data-animation={animationType}
      className={cn(
        "nd-skeleton",
        `nd-skeleton--${animationType}`,
        className,
      )}
      {...rest}
    >
      {children !== undefined ? (
        <div className="nd-skeleton__content">{children}</div>
      ) : null}
    </div>
  );
}

Skeleton.displayName = "NextDesign.Skeleton";
