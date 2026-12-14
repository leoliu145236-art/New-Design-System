import {
  isValidElement,
  useMemo,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  PaginationContext,
  usePaginationContext,
  type PaginationSize,
  type PaginationVariant,
} from "./PaginationContext";
import "./Pagination.css";

export type { PaginationSize, PaginationVariant } from "./PaginationContext";

export type PaginationRangeItem = number | "ellipsis";

/**
 * Generates an ordered array of page numbers and `"ellipsis"` markers
 * for paginating large page counts cleanly.
 */
export function getPaginationRange(
  currentPage: number,
  totalPages: number,
  siblings = 1,
  boundaries = 1,
): PaginationRangeItem[] {
  const safeTotal = Math.max(1, Math.floor(totalPages));
  const safeCurrent = Math.min(Math.max(1, Math.floor(currentPage)), safeTotal);
  const totalPageNumbers = siblings * 2 + 3 + boundaries * 2;

  if (totalPageNumbers >= safeTotal) {
    return Array.from({ length: safeTotal }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(safeCurrent - siblings, boundaries + 1);
  const rightSibling = Math.min(safeCurrent + siblings, safeTotal - boundaries);

  const showLeftEllipsis = leftSibling > boundaries + 2;
  const showRightEllipsis = rightSibling < safeTotal - boundaries - 1;

  const result: PaginationRangeItem[] = [];

  for (let i = 1; i <= boundaries; i += 1) {
    result.push(i);
  }

  if (showLeftEllipsis) {
    result.push("ellipsis");
  } else {
    for (let i = boundaries + 1; i < leftSibling; i += 1) {
      result.push(i);
    }
  }

  for (let i = leftSibling; i <= rightSibling; i += 1) {
    result.push(i);
  }

  if (showRightEllipsis) {
    result.push("ellipsis");
  } else {
    for (let i = rightSibling + 1; i <= safeTotal - boundaries; i += 1) {
      result.push(i);
    }
  }

  for (let i = safeTotal - boundaries + 1; i <= safeTotal; i += 1) {
    result.push(i);
  }

  return result;
}

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** Sizing scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: PaginationSize;
  /** Visual variant: `"default"`, `"bordered"`, or `"light"`. */
  variant?: PaginationVariant;
  /** Disables all pagination controls. */
  isDisabled?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export interface PaginationSummaryProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

export interface PaginationContentProps extends HTMLAttributes<HTMLUListElement> {
  children?: ReactNode;
  ref?: Ref<HTMLUListElement>;
}

export interface PaginationItemProps extends HTMLAttributes<HTMLLIElement> {
  children?: ReactNode;
  ref?: Ref<HTMLLIElement>;
}

export interface PaginationLinkProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Marks this page link as the active current page. */
  isActive?: boolean;
  /** Disables this individual page link. */
  isDisabled?: boolean;
  /** Convenience press callback. */
  onPress?: () => void;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface PaginationControlProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Disables this navigation control. */
  isDisabled?: boolean;
  /** Convenience press callback. */
  onPress?: () => void;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface PaginationIconProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface PaginationEllipsisProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function ChevronLeftSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 3.5L5.5 8L10 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3.5L10.5 8L6 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PaginationSummary({
  className,
  children,
  ref,
  ...rest
}: PaginationSummaryProps) {
  return (
    <p
      ref={ref}
      data-slot="pagination-summary"
      className={cn("nd-pagination__summary", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

PaginationSummary.displayName = "NextDesign.Pagination.Summary";

function PaginationContent({
  className,
  children,
  ref,
  ...rest
}: PaginationContentProps) {
  return (
    <ul
      ref={ref}
      data-slot="pagination-content"
      className={cn("nd-pagination__content", className)}
      {...rest}
    >
      {children}
    </ul>
  );
}

PaginationContent.displayName = "NextDesign.Pagination.Content";

function PaginationItem({ className, children, ref, ...rest }: PaginationItemProps) {
  return (
    <li
      ref={ref}
      data-slot="pagination-item"
      className={cn("nd-pagination__item", className)}
      {...rest}
    >
      {children}
    </li>
  );
}

PaginationItem.displayName = "NextDesign.Pagination.Item";

function PaginationLink({
  isActive = false,
  isDisabled = false,
  disabled,
  onPress,
  onClick,
  className,
  children,
  ref,
  ...rest
}: PaginationLinkProps) {
  const ctx = usePaginationContext();
  const resolvedDisabled = Boolean(disabled || isDisabled || ctx?.isDisabled);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (resolvedDisabled) return;
    onPress?.();
    onClick?.(event);
  };

  return (
    <button
      ref={ref}
      type="button"
      disabled={resolvedDisabled}
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn("nd-pagination__link", className)}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );
}

PaginationLink.displayName = "NextDesign.Pagination.Link";

function PaginationPreviousIcon({
  className,
  children,
  ref,
  ...rest
}: PaginationIconProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="pagination-previous-icon"
      className={cn("nd-pagination__icon", className)}
      {...rest}
    >
      {children ?? <ChevronLeftSvg />}
    </span>
  );
}

PaginationPreviousIcon.displayName = "NextDesign.Pagination.PreviousIcon";

function PaginationNextIcon({
  className,
  children,
  ref,
  ...rest
}: PaginationIconProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="pagination-next-icon"
      className={cn("nd-pagination__icon", className)}
      {...rest}
    >
      {children ?? <ChevronRightSvg />}
    </span>
  );
}

PaginationNextIcon.displayName = "NextDesign.Pagination.NextIcon";

function isIconOnlyContent(children: ReactNode): boolean {
  if (children === undefined || children === null) return true;
  if (
    isValidElement(children) &&
    (children.type === PaginationPreviousIcon || children.type === PaginationNextIcon)
  ) {
    return true;
  }
  return false;
}

function PaginationPrevious({
  isDisabled = false,
  disabled,
  onPress,
  onClick,
  className,
  children,
  "aria-label": ariaLabel = "上一页",
  ref,
  ...rest
}: PaginationControlProps) {
  const ctx = usePaginationContext();
  const resolvedDisabled = Boolean(disabled || isDisabled || ctx?.isDisabled);
  const iconOnly = isIconOnlyContent(children);

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      disabled={resolvedDisabled}
      data-slot="pagination-previous"
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn(
        "nd-pagination__control",
        iconOnly && "nd-pagination__control--icon-only",
        className,
      )}
      onClick={(e) => {
        if (resolvedDisabled) return;
        onPress?.();
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? <PaginationPreviousIcon />}
    </button>
  );
}

PaginationPrevious.displayName = "NextDesign.Pagination.Previous";

function PaginationNext({
  isDisabled = false,
  disabled,
  onPress,
  onClick,
  className,
  children,
  "aria-label": ariaLabel = "下一页",
  ref,
  ...rest
}: PaginationControlProps) {
  const ctx = usePaginationContext();
  const resolvedDisabled = Boolean(disabled || isDisabled || ctx?.isDisabled);
  const iconOnly = isIconOnlyContent(children);

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      disabled={resolvedDisabled}
      data-slot="pagination-next"
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn(
        "nd-pagination__control",
        iconOnly && "nd-pagination__control--icon-only",
        className,
      )}
      onClick={(e) => {
        if (resolvedDisabled) return;
        onPress?.();
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? <PaginationNextIcon />}
    </button>
  );
}

PaginationNext.displayName = "NextDesign.Pagination.Next";

function PaginationEllipsis({
  className,
  children,
  ref,
  ...rest
}: PaginationEllipsisProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      className={cn("nd-pagination__ellipsis", className)}
      {...rest}
    >
      {children ?? "…"}
    </span>
  );
}

PaginationEllipsis.displayName = "NextDesign.Pagination.Ellipsis";

function PaginationRoot({
  size = "md",
  variant = "default",
  isDisabled = false,
  className,
  children,
  "aria-label": ariaLabel = "分页导航",
  ref,
  ...rest
}: PaginationProps) {
  const contextValue = useMemo(
    () => ({ size, variant, isDisabled }),
    [isDisabled, size, variant],
  );

  return (
    <PaginationContext.Provider value={contextValue}>
      <nav
        ref={ref}
        aria-label={ariaLabel}
        data-slot="pagination"
        data-size={size}
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        className={cn(
          "nd-pagination",
          `nd-pagination--${size}`,
          `nd-pagination--${variant}`,
          className,
        )}
        {...rest}
      >
        {children}
      </nav>
    </PaginationContext.Provider>
  );
}

PaginationRoot.displayName = "NextDesign.Pagination";

/**
 * Compound Pagination component following HeroUI v3 anatomy
 * (Pagination, Pagination.Summary, Pagination.Content, Pagination.Item,
 * Pagination.Previous, Pagination.PreviousIcon, Pagination.Link,
 * Pagination.Ellipsis, Pagination.Next, Pagination.NextIcon).
 */
export const Pagination = Object.assign(PaginationRoot, {
  Summary: PaginationSummary,
  Content: PaginationContent,
  Item: PaginationItem,
  Link: PaginationLink,
  Previous: PaginationPrevious,
  PreviousIcon: PaginationPreviousIcon,
  Next: PaginationNext,
  NextIcon: PaginationNextIcon,
  Ellipsis: PaginationEllipsis,
});

export {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationNextIcon,
  PaginationPrevious,
  PaginationPreviousIcon,
  PaginationSummary,
};
