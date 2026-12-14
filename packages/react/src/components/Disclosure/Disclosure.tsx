import {
  useCallback,
  useId,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  useDisclosureGroupContext,
  type DisclosureGroupKey,
} from "../DisclosureGroup/DisclosureGroupContext";
import {
  DisclosureContext,
  useDisclosureContext,
  type DisclosureVariant,
} from "./DisclosureContext";
import "./Disclosure.css";

export type { DisclosureVariant } from "./DisclosureContext";

export interface DisclosureProps extends Omit<HTMLAttributes<HTMLDivElement>, "id"> {
  /** Unique identifier used when coordinating inside a `DisclosureGroup`. */
  id?: DisclosureGroupKey;
  /** Controlled expanded state. */
  isExpanded?: boolean;
  /** Default expanded state (uncontrolled). Defaults to `false`. */
  defaultExpanded?: boolean;
  /** Handler called when the expanded state changes. */
  onExpandedChange?: (isExpanded: boolean) => void;
  /** Whether the disclosure is disabled. */
  isDisabled?: boolean;
  /** Visual variant: `"default"` or `"surface"`. Defaults to `"default"` (or inherits from `DisclosureGroup`). */
  variant?: DisclosureVariant;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DisclosureHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading element level. Defaults to `"h3"`. */
  as?: "h2" | "h3" | "h4" | "div";
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

export interface DisclosureTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface DisclosureIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DisclosureContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DisclosureBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function DefaultChevronSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DisclosureHeading({
  as = "h3",
  className,
  children,
  ref,
  ...rest
}: DisclosureHeadingProps) {
  const Tag = as;
  return (
    <Tag
      ref={ref as Ref<HTMLHeadingElement & HTMLDivElement>}
      data-slot="disclosure-heading"
      className={cn("nd-disclosure__heading", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

DisclosureHeading.displayName = "NextDesign.Disclosure.Heading";

function DisclosureTrigger({
  className,
  children,
  disabled,
  onClick,
  ref,
  ...rest
}: DisclosureTriggerProps) {
  const ctx = useDisclosureContext();
  const isBtnDisabled = Boolean(disabled || ctx?.isDisabled);

  return (
    <button
      ref={ref}
      id={ctx?.triggerId}
      type="button"
      disabled={isBtnDisabled}
      aria-expanded={ctx?.isExpanded ?? false}
      aria-controls={ctx?.contentId}
      data-slot="disclosure-trigger"
      data-expanded={ctx?.isExpanded ? "true" : undefined}
      data-disabled={isBtnDisabled ? "true" : undefined}
      className={cn("nd-disclosure__trigger", className)}
      onClick={(e) => {
        if (!isBtnDisabled) {
          ctx?.toggle();
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

DisclosureTrigger.displayName = "NextDesign.Disclosure.Trigger";

function DisclosureIndicator({
  className,
  children,
  ref,
  ...rest
}: DisclosureIndicatorProps) {
  const ctx = useDisclosureContext();

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="disclosure-indicator"
      data-expanded={ctx?.isExpanded ? "true" : undefined}
      className={cn("nd-disclosure__indicator", className)}
      {...rest}
    >
      {children ?? <DefaultChevronSvg />}
    </span>
  );
}

DisclosureIndicator.displayName = "NextDesign.Disclosure.Indicator";

function DisclosureContent({
  className,
  children,
  ref,
  ...rest
}: DisclosureContentProps) {
  const ctx = useDisclosureContext();
  const isExpanded = ctx?.isExpanded ?? false;

  return (
    <div
      ref={ref}
      id={ctx?.contentId}
      role="region"
      aria-labelledby={ctx?.triggerId}
      aria-hidden={!isExpanded}
      data-slot="disclosure-content"
      data-expanded={isExpanded ? "true" : undefined}
      className={cn("nd-disclosure__content", className)}
      {...rest}
    >
      <div className="nd-disclosure__content-inner">{children}</div>
    </div>
  );
}

DisclosureContent.displayName = "NextDesign.Disclosure.Content";

function DisclosureBody({
  className,
  children,
  ref,
  ...rest
}: DisclosureBodyProps) {
  return (
    <div
      ref={ref}
      data-slot="disclosure-body"
      className={cn("nd-disclosure__body", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

DisclosureBody.displayName = "NextDesign.Disclosure.Body";

function DisclosureRoot({
  id,
  isExpanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  isDisabled = false,
  variant: variantProp,
  className,
  children,
  ref,
  ...rest
}: DisclosureProps) {
  const group = useDisclosureGroupContext();
  const autoId = useId();
  const resolvedId: DisclosureGroupKey = id ?? autoId;
  const triggerId = `nd-disclosure-trigger-${autoId}`;
  const contentId = `nd-disclosure-content-${autoId}`;

  const isControlled = controlledExpanded !== undefined;
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded);

  const resolvedDisabled = Boolean(group?.isDisabled || isDisabled);
  const resolvedVariant: DisclosureVariant = variantProp ?? group?.variant ?? "default";
  const currentExpanded = isControlled
    ? controlledExpanded
    : group
      ? group.expandedKeys.has(resolvedId)
      : uncontrolledExpanded;

  const toggle = useCallback(() => {
    if (resolvedDisabled) return;
    if (!isControlled && group) {
      group.toggleItem(resolvedId);
      onExpandedChange?.(!currentExpanded);
      return;
    }
    const next = !currentExpanded;
    if (!isControlled) {
      setUncontrolledExpanded(next);
    }
    onExpandedChange?.(next);
  }, [currentExpanded, group, isControlled, onExpandedChange, resolvedDisabled, resolvedId]);

  const contextValue = useMemo(
    () => ({
      isExpanded: currentExpanded,
      isDisabled: resolvedDisabled,
      variant: resolvedVariant,
      triggerId,
      contentId,
      toggle,
    }),
    [contentId, currentExpanded, resolvedDisabled, resolvedVariant, toggle, triggerId],
  );

  return (
    <DisclosureContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="disclosure"
        data-variant={resolvedVariant}
        data-expanded={currentExpanded ? "true" : undefined}
        data-disabled={resolvedDisabled ? "true" : undefined}
        className={cn(
          "nd-disclosure",
          resolvedVariant === "surface" && "nd-disclosure--surface",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </DisclosureContext.Provider>
  );
}

DisclosureRoot.displayName = "NextDesign.Disclosure";

/**
 * Compound Disclosure component following HeroUI v3 anatomy
 * (Disclosure, Disclosure.Heading, Disclosure.Trigger, Disclosure.Indicator,
 * Disclosure.Content, Disclosure.Body).
 */
export const Disclosure = Object.assign(DisclosureRoot, {
  Heading: DisclosureHeading,
  Trigger: DisclosureTrigger,
  Indicator: DisclosureIndicator,
  Content: DisclosureContent,
  Body: DisclosureBody,
});

export {
  DisclosureBody,
  DisclosureContent,
  DisclosureHeading,
  DisclosureIndicator,
  DisclosureTrigger,
};
