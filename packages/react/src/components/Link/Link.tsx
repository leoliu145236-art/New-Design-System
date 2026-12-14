import {
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import "./Link.css";

export type LinkColor =
  | "primary"
  | "foreground"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

export type LinkSize = "sm" | "md" | "lg";
export type LinkUnderline = "none" | "hover" | "always";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Semantic color tone. Defaults to `"primary"`. */
  color?: LinkColor;
  /** Font size scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: LinkSize;
  /** Underline display behavior: `"none"`, `"hover"` (default), or `"always"`. */
  underline?: LinkUnderline;
  /** Opens the link in a new tab with `rel="noopener noreferrer"`. */
  isExternal?: boolean;
  /** Disables navigation and interaction. */
  isDisabled?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
}

export interface LinkIconProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function DefaultExternalIconSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6.25 3.75H4C3.30964 3.75 2.75 4.30964 2.75 5V12C2.75 12.6904 3.30964 13.25 4 13.25H11C11.6904 13.25 12.25 12.6904 12.25 12V9.75"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 2.75H13.25V6.5M13.25 2.75L7.75 8.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkIcon({ className, children, ref, ...rest }: LinkIconProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="link-icon"
      className={cn("nd-link__icon", className)}
      {...rest}
    >
      {children ?? <DefaultExternalIconSvg />}
    </span>
  );
}

LinkIcon.displayName = "NextDesign.Link.Icon";

function LinkRoot({
  color = "primary",
  size = "md",
  underline = "hover",
  isExternal = false,
  isDisabled = false,
  href,
  target,
  rel,
  onClick,
  className,
  children,
  tabIndex,
  ref,
  ...rest
}: LinkProps) {
  const resolvedTarget = target ?? (isExternal ? "_blank" : undefined);
  const resolvedRel =
    rel ?? (resolvedTarget === "_blank" ? "noopener noreferrer" : undefined);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isDisabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <a
      ref={ref}
      href={isDisabled ? undefined : href}
      target={resolvedTarget}
      rel={resolvedRel}
      tabIndex={isDisabled ? -1 : tabIndex}
      aria-disabled={isDisabled || undefined}
      data-slot="link"
      data-color={color}
      data-size={size}
      data-underline={underline}
      data-disabled={isDisabled ? "true" : undefined}
      className={cn(
        "nd-link",
        `nd-link--${color}`,
        `nd-link--${size}`,
        underline !== "none" && `nd-link--underline-${underline}`,
        className,
      )}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </a>
  );
}

LinkRoot.displayName = "NextDesign.Link";

/**
 * Compound Link component following HeroUI v3 anatomy (`Link`, `Link.Icon`)
 * with semantic colors, sizes, underline modes, and external link support.
 */
export const Link = Object.assign(LinkRoot, {
  Icon: LinkIcon,
});

export { LinkIcon };
