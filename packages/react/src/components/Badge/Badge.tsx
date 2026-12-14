import {
  createContext,
  useContext,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import "./Badge.css";

export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";
export type BadgeColor = "default" | "accent" | "success" | "warning" | "danger";
export type BadgeVariant = "primary" | "secondary" | "soft";
export type BadgeSize = "sm" | "md" | "lg";
export type BadgePlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";

const BadgeAnchorContext = createContext(false);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Legacy tone alias (`"primary"` maps to `"accent"`, `"neutral"` maps to `"default"`). */
  tone?: BadgeTone;
  /** Semantic color theme. Defaults to `"default"`. */
  color?: BadgeColor;
  /** Visual style: `"primary"` (solid), `"secondary"`, or `"soft"`. */
  variant?: BadgeVariant;
  /** Size scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: BadgeSize;
  /** Placement when rendered inside `<Badge.Anchor>`. Defaults to `"top-right"`. */
  placement?: BadgePlacement;
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface BadgeAnchorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface BadgeLabelProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function mapToneToColor(tone?: BadgeTone): BadgeColor {
  switch (tone) {
    case "primary":
      return "accent";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "danger":
      return "danger";
    case "neutral":
    default:
      return "default";
  }
}

function BadgeAnchor({ className, children, ref, ...rest }: BadgeAnchorProps) {
  return (
    <BadgeAnchorContext.Provider value={true}>
      <span
        ref={ref}
        data-slot="badge-anchor"
        className={cn("nd-badge-anchor", className)}
        {...rest}
      >
        {children}
      </span>
    </BadgeAnchorContext.Provider>
  );
}

BadgeAnchor.displayName = "NextDesign.Badge.Anchor";

function BadgeLabel({ className, children, ref, ...rest }: BadgeLabelProps) {
  return (
    <span
      ref={ref}
      data-slot="badge-label"
      className={cn("nd-badge__label", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

BadgeLabel.displayName = "NextDesign.Badge.Label";

/**
 * Semantic status pill badge & anchored notification indicator.
 */
function BadgeRoot({
  tone,
  color,
  variant,
  size = "md",
  placement = "top-right",
  className,
  ref,
  children,
  ...rest
}: BadgeProps) {
  const isAnchored = useContext(BadgeAnchorContext);
  const resolvedColor: BadgeColor = color ?? mapToneToColor(tone);
  const resolvedVariant: BadgeVariant = variant ?? (isAnchored ? "primary" : "soft");
  const isDot = children === undefined || children === null || children === "";

  const content =
    isDot ? null : typeof children === "string" || typeof children === "number" ? (
      <BadgeLabel>{children}</BadgeLabel>
    ) : (
      children
    );

  return (
    <span
      ref={ref}
      data-slot="badge"
      data-color={resolvedColor}
      data-variant={resolvedVariant}
      data-size={size}
      data-placement={isAnchored ? placement : undefined}
      data-dot={isDot ? "true" : undefined}
      className={cn(
        "nd-badge",
        `nd-badge--${resolvedVariant}`,
        `nd-badge--${resolvedColor}`,
        `nd-badge--${size}`,
        isDot && "nd-badge--dot",
        isAnchored && `nd-badge--anchored nd-badge--${placement}`,
        className,
      )}
      {...rest}
    >
      {content}
    </span>
  );
}

BadgeRoot.displayName = "NextDesign.Badge";

export const Badge = Object.assign(BadgeRoot, {
  Anchor: BadgeAnchor,
  Label: BadgeLabel,
});

export { BadgeAnchor, BadgeLabel };
