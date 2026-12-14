import {
  Children,
  isValidElement,
  useMemo,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import { Avatar, type AvatarProps } from "../Avatar/Avatar";
import {
  AvatarGroupContext,
  type AvatarColor,
  type AvatarSize,
  type AvatarVariant,
} from "../Avatar/AvatarContext";
import "./AvatarGroup.css";

export type AvatarGroupOverlap = "ring" | "clip";

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Shared size applied to child Avatars when they omit `size`. Defaults to `"md"`. */
  size?: AvatarSize;
  /** Shared color applied to child Avatars when they omit `color`. */
  color?: AvatarColor;
  /** Shared variant applied to child Avatars when they omit `variant`. */
  variant?: AvatarVariant;
  /** Maximum number of avatars to display before showing an overflow count. */
  max?: number;
  /** Renders avatars in a wrapping grid without overlap. Defaults to `false`. */
  isGrid?: boolean;
  /** Overlap treatment when stacked: `"ring"` (default) or `"clip"`. */
  overlap?: AvatarGroupOverlap;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AvatarGroupCountProps extends AvatarProps {
  children?: ReactNode;
}

function AvatarGroupCount({
  children,
  className,
  ...rest
}: AvatarGroupCountProps) {
  return (
    <Avatar
      data-slot="avatar-group-count"
      className={cn("nd-avatar-group__count", className)}
      {...rest}
    >
      <Avatar.Fallback>{children}</Avatar.Fallback>
    </Avatar>
  );
}

AvatarGroupCount.displayName = "NextDesign.AvatarGroup.Count";

function AvatarGroupRoot({
  size = "md",
  color,
  variant,
  max,
  isGrid = false,
  overlap = "ring",
  className,
  children,
  ref,
  ...rest
}: AvatarGroupProps) {
  const contextValue = useMemo(
    () => ({ size, color, variant }),
    [size, color, variant],
  );

  const childArray = Children.toArray(children);
  const avatarChildren: ReactNode[] = [];
  const countChildren: ReactNode[] = [];

  for (const child of childArray) {
    if (isValidElement(child) && child.type === AvatarGroupCount) {
      countChildren.push(child);
    } else {
      avatarChildren.push(child);
    }
  }

  const hasMax = typeof max === "number" && max >= 0;
  const visibleAvatars = hasMax ? avatarChildren.slice(0, max) : avatarChildren;
  const remainingCount = hasMax ? Math.max(0, avatarChildren.length - max) : 0;

  return (
    <AvatarGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="group"
        data-slot="avatar-group"
        data-grid={isGrid ? "true" : undefined}
        data-overlap={isGrid ? undefined : overlap}
        className={cn(
          "nd-avatar-group",
          isGrid ? "nd-avatar-group--grid" : `nd-avatar-group--${overlap}`,
          className,
        )}
        {...rest}
      >
        {visibleAvatars}
        {countChildren.length > 0
          ? countChildren
          : remainingCount > 0 && (
              <AvatarGroupCount>+{remainingCount}</AvatarGroupCount>
            )}
      </div>
    </AvatarGroupContext.Provider>
  );
}

AvatarGroupRoot.displayName = "NextDesign.AvatarGroup";

export const AvatarGroup = Object.assign(AvatarGroupRoot, {
  Count: AvatarGroupCount,
});

export { AvatarGroupCount };
