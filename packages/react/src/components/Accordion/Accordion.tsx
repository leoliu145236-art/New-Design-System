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
  AccordionContext,
  AccordionItemContext,
  useAccordionContext,
  useAccordionItemContext,
  type AccordionKey,
  type AccordionVariant,
} from "./AccordionContext";
import "./Accordion.css";

export type { AccordionKey, AccordionVariant } from "./AccordionContext";

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual style variant (`"default"` or `"surface"`). Defaults to `"default"`. */
  variant?: AccordionVariant;
  /** Whether multiple items can be expanded simultaneously. Defaults to `false`. */
  allowsMultipleExpanded?: boolean;
  /** Controlled set/iterable of expanded item IDs. */
  expandedKeys?: Iterable<AccordionKey>;
  /** Initial expanded item IDs (uncontrolled). */
  defaultExpandedKeys?: Iterable<AccordionKey>;
  /** Callback fired when expanded items change. */
  onExpandedChange?: (keys: Set<AccordionKey>) => void;
  /** Disables all items in the accordion. */
  isDisabled?: boolean;
  /** Hides horizontal divider lines between items. */
  hideSeparator?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AccordionItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "id"> {
  /** Unique identifier for this accordion item. */
  id?: AccordionKey;
  /** Disables this individual item. */
  isDisabled?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AccordionHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading element level. Defaults to `"h3"`. */
  as?: "h2" | "h3" | "h4" | "div";
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

export interface AccordionTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface AccordionIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface AccordionPanelProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AccordionBodyProps extends HTMLAttributes<HTMLDivElement> {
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

function AccordionItem({
  id,
  isDisabled = false,
  className,
  children,
  ref,
  ...rest
}: AccordionItemProps) {
  const accordion = useAccordionContext();
  const autoId = useId();
  const resolvedId: AccordionKey = id ?? autoId;
  const triggerId = `nd-accordion-trigger-${autoId}`;
  const panelId = `nd-accordion-panel-${autoId}`;

  const isExpanded = accordion ? accordion.expandedKeys.has(resolvedId) : false;
  const resolvedDisabled = Boolean(accordion?.isDisabled || isDisabled);

  const toggle = useCallback(() => {
    if (resolvedDisabled) return;
    accordion?.toggleItem(resolvedId);
  }, [accordion, resolvedDisabled, resolvedId]);

  const itemContext = useMemo(
    () => ({
      id: resolvedId,
      isExpanded,
      isDisabled: resolvedDisabled,
      triggerId,
      panelId,
      toggle,
    }),
    [isExpanded, panelId, resolvedDisabled, resolvedId, toggle, triggerId],
  );

  return (
    <AccordionItemContext.Provider value={itemContext}>
      <div
        ref={ref}
        data-slot="accordion-item"
        data-expanded={isExpanded ? "true" : undefined}
        data-disabled={resolvedDisabled ? "true" : undefined}
        className={cn("nd-accordion__item", className)}
        {...rest}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

AccordionItem.displayName = "NextDesign.Accordion.Item";

function AccordionHeading({
  as = "h3",
  className,
  children,
  ref,
  ...rest
}: AccordionHeadingProps) {
  const Tag = as;
  return (
    <Tag
      ref={ref as Ref<HTMLHeadingElement & HTMLDivElement>}
      data-slot="accordion-heading"
      className={cn("nd-accordion__heading", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

AccordionHeading.displayName = "NextDesign.Accordion.Heading";

function AccordionTrigger({
  className,
  children,
  disabled,
  onClick,
  ref,
  ...rest
}: AccordionTriggerProps) {
  const item = useAccordionItemContext();
  const isBtnDisabled = Boolean(disabled || item?.isDisabled);

  return (
    <button
      ref={ref}
      id={item?.triggerId}
      type="button"
      disabled={isBtnDisabled}
      aria-expanded={item?.isExpanded ?? false}
      aria-controls={item?.panelId}
      data-slot="accordion-trigger"
      data-expanded={item?.isExpanded ? "true" : undefined}
      data-disabled={isBtnDisabled ? "true" : undefined}
      className={cn("nd-accordion__trigger", className)}
      onClick={(e) => {
        if (!isBtnDisabled) {
          item?.toggle();
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

AccordionTrigger.displayName = "NextDesign.Accordion.Trigger";

function AccordionIndicator({
  className,
  children,
  ref,
  ...rest
}: AccordionIndicatorProps) {
  const item = useAccordionItemContext();

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="accordion-indicator"
      data-expanded={item?.isExpanded ? "true" : undefined}
      className={cn("nd-accordion__indicator", className)}
      {...rest}
    >
      {children ?? <DefaultChevronSvg />}
    </span>
  );
}

AccordionIndicator.displayName = "NextDesign.Accordion.Indicator";

function AccordionPanel({
  className,
  children,
  ref,
  ...rest
}: AccordionPanelProps) {
  const item = useAccordionItemContext();
  const isExpanded = item?.isExpanded ?? false;

  return (
    <div
      ref={ref}
      id={item?.panelId}
      role="region"
      aria-labelledby={item?.triggerId}
      aria-hidden={!isExpanded}
      data-slot="accordion-panel"
      data-expanded={isExpanded ? "true" : undefined}
      className={cn("nd-accordion__panel", className)}
      {...rest}
    >
      <div className="nd-accordion__panel-inner">{children}</div>
    </div>
  );
}

AccordionPanel.displayName = "NextDesign.Accordion.Panel";

function AccordionBody({
  className,
  children,
  ref,
  ...rest
}: AccordionBodyProps) {
  return (
    <div
      ref={ref}
      data-slot="accordion-body"
      className={cn("nd-accordion__body", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

AccordionBody.displayName = "NextDesign.Accordion.Body";

function AccordionRoot({
  variant = "default",
  allowsMultipleExpanded = false,
  expandedKeys: controlledKeys,
  defaultExpandedKeys,
  onExpandedChange,
  isDisabled = false,
  hideSeparator = false,
  className,
  children,
  ref,
  ...rest
}: AccordionProps) {
  const isControlled = controlledKeys !== undefined;
  const [uncontrolledKeys, setUncontrolledKeys] = useState<Set<AccordionKey>>(
    () => new Set(defaultExpandedKeys ?? []),
  );

  const currentKeys = useMemo(
    () => (isControlled ? new Set(controlledKeys) : uncontrolledKeys),
    [controlledKeys, isControlled, uncontrolledKeys],
  );

  const toggleItem = useCallback(
    (id: AccordionKey) => {
      const next = new Set(currentKeys);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowsMultipleExpanded) {
          next.clear();
        }
        next.add(id);
      }
      if (!isControlled) {
        setUncontrolledKeys(next);
      }
      onExpandedChange?.(next);
    },
    [allowsMultipleExpanded, currentKeys, isControlled, onExpandedChange],
  );

  const contextValue = useMemo(
    () => ({
      expandedKeys: currentKeys,
      toggleItem,
      variant,
      allowsMultipleExpanded,
      isDisabled,
      hideSeparator,
    }),
    [allowsMultipleExpanded, currentKeys, hideSeparator, isDisabled, toggleItem, variant],
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="accordion"
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        data-hide-separator={hideSeparator ? "true" : undefined}
        className={cn(
          "nd-accordion",
          variant === "surface" && "nd-accordion--surface",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

AccordionRoot.displayName = "NextDesign.Accordion";

/**
 * Compound Accordion component following HeroUI v3 anatomy
 * (Accordion, Accordion.Item, Accordion.Heading, Accordion.Trigger,
 * Accordion.Indicator, Accordion.Panel, Accordion.Body).
 */
export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Heading: AccordionHeading,
  Trigger: AccordionTrigger,
  Indicator: AccordionIndicator,
  Panel: AccordionPanel,
  Body: AccordionBody,
});

export {
  AccordionBody,
  AccordionHeading,
  AccordionIndicator,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
};
