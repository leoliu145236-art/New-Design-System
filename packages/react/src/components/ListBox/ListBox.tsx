import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  ListBoxContext,
  ListBoxItemContext,
  useListBoxContext,
  useListBoxItemContext,
  useListBoxPickerBridge,
  type ListBoxItemVariant,
  type ListBoxKey,
  type ListBoxSelectionMode,
} from "./ListBoxContext";
import { extractNodeText } from "../../utils/picker";
import "./ListBox.css";

export type {
  ListBoxItemVariant,
  ListBoxKey,
  ListBoxSelectionMode,
} from "./ListBoxContext";

export interface ListBoxProps extends HTMLAttributes<HTMLDivElement> {
  /** Selection mode: `"none"`, `"single"` (default), or `"multiple"`. */
  selectionMode?: ListBoxSelectionMode;
  /** Controlled selected keys. */
  selectedKeys?: Iterable<ListBoxKey>;
  /** Initial selected keys (uncontrolled). */
  defaultSelectedKeys?: Iterable<ListBoxKey>;
  /** Callback fired when selected keys change. */
  onSelectionChange?: (keys: Set<ListBoxKey>) => void;
  /** Disables specific items by ID. */
  disabledKeys?: Iterable<ListBoxKey>;
  /** Disables the entire listbox. */
  isDisabled?: boolean;
  /** Prevents deselecting the last remaining selected item. */
  disallowEmptySelection?: boolean;
  /** Callback fired whenever an item is clicked/activated. */
  onAction?: (key: ListBoxKey) => void;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ListBoxSectionProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional section title. */
  title?: ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ListBoxHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ListBoxItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "id"> {
  /** Unique identifier for this option. */
  id: ListBoxKey;
  /** Accessible plain-text label used for filtering and picker value display. */
  textValue?: string;
  /** Visual variant (`"default"` or `"danger"`). */
  variant?: ListBoxItemVariant;
  /** Disables this individual item. */
  isDisabled?: boolean;
  /** Optional leading icon/element (16×16px recommended). */
  startContent?: ReactNode;
  /** Optional helper description below the label. */
  description?: ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface ListBoxItemIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function CheckIconSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13 4.5L6.5 11L3.5 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ListBoxHeader({ className, children, ref, ...rest }: ListBoxHeaderProps) {
  return (
    <div
      ref={ref}
      role="presentation"
      data-slot="listbox-header"
      className={cn("nd-listbox__header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

ListBoxHeader.displayName = "NextDesign.ListBox.Header";

function ListBoxSection({
  title,
  className,
  children,
  ref,
  ...rest
}: ListBoxSectionProps) {
  return (
    <div
      ref={ref}
      role="group"
      data-slot="listbox-section"
      className={cn("nd-listbox__section", className)}
      {...rest}
    >
      {title && <ListBoxHeader>{title}</ListBoxHeader>}
      {children}
    </div>
  );
}

ListBoxSection.displayName = "NextDesign.ListBox.Section";

function ListBoxItemIndicator({
  className,
  children,
  ref,
  ...rest
}: ListBoxItemIndicatorProps) {
  const item = useListBoxItemContext();
  if (!item?.isSelected) return null;

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="listbox-item-indicator"
      className={cn("nd-listbox__item-indicator", className)}
      {...rest}
    >
      {children ?? <CheckIconSvg />}
    </span>
  );
}

ListBoxItemIndicator.displayName = "NextDesign.ListBox.ItemIndicator";

function ListBoxItem({
  id,
  textValue,
  variant = "default",
  isDisabled = false,
  disabled,
  startContent,
  description,
  className,
  children,
  onClick,
  ref,
  ...rest
}: ListBoxItemProps) {
  const ctx = useListBoxContext();
  const isSelected = ctx?.selectedKeys.has(id) ?? false;
  const resolvedDisabled = Boolean(
    disabled || isDisabled || ctx?.isDisabled || ctx?.disabledKeys.has(id),
  );

  const filterText = ctx?.filterText?.trim().toLowerCase() ?? "";
  if (filterText) {
    const searchable = (textValue ?? extractNodeText(children) ?? String(id)).toLowerCase();
    if (!searchable.includes(filterText)) {
      return null;
    }
  }

  const itemContext = useMemo(
    () => ({ id, isSelected, isDisabled: resolvedDisabled }),
    [id, isSelected, resolvedDisabled],
  );

  return (
    <ListBoxItemContext.Provider value={itemContext}>
      <button
        ref={ref}
        type="button"
        role="option"
        aria-selected={isSelected}
        disabled={resolvedDisabled}
        data-slot="listbox-item"
        data-variant={variant}
        data-selected={isSelected ? "true" : undefined}
        data-disabled={resolvedDisabled ? "true" : undefined}
        className={cn(
          "nd-listbox__item",
          variant === "danger" && "nd-listbox__item--danger",
          className,
        )}
        onClick={(e) => {
          onClick?.(e);
          if (!resolvedDisabled && !e.defaultPrevented) {
            ctx?.onItemActivate(id);
          }
        }}
        {...rest}
      >
        {startContent}
        {description ? (
          <span className="nd-listbox__item-main">
            <span>{children}</span>
            <span className="nd-listbox__item-desc">{description}</span>
          </span>
        ) : (
          <span className="nd-listbox__item-main">{children}</span>
        )}
        {ctx?.selectionMode !== "none" && <ListBoxItemIndicator />}
      </button>
    </ListBoxItemContext.Provider>
  );
}

ListBoxItem.displayName = "NextDesign.ListBox.Item";

function ListBoxRoot({
  selectionMode: selectionModeProp,
  selectedKeys: controlledSelectedProp,
  defaultSelectedKeys,
  onSelectionChange: onSelectionChangeProp,
  disabledKeys: disabledKeysProp,
  isDisabled: isDisabledProp,
  disallowEmptySelection = false,
  onAction: onActionProp,
  className,
  children,
  onKeyDown,
  ref,
  ...rest
}: ListBoxProps) {
  const bridge = useListBoxPickerBridge();
  const selectionMode = selectionModeProp ?? bridge?.selectionMode ?? "single";
  const controlledSelected = controlledSelectedProp ?? bridge?.selectedKeys;
  const isDisabled = isDisabledProp ?? bridge?.isDisabled ?? false;
  const disabledKeys = disabledKeysProp ?? bridge?.disabledKeys;
  const onSelectionChange = onSelectionChangeProp ?? bridge?.onSelectionChange;
  const onAction = onActionProp ?? bridge?.onAction;
  const filterText = bridge?.filterText;

  const listRef = useRef<HTMLDivElement | null>(null);
  const isControlled = controlledSelected !== undefined;
  const [uncontrolledSelected, setUncontrolledSelected] = useState<Set<ListBoxKey>>(
    () => new Set(defaultSelectedKeys ?? []),
  );

  const currentSelected = useMemo(
    () => (isControlled ? new Set(controlledSelected) : uncontrolledSelected),
    [controlledSelected, isControlled, uncontrolledSelected],
  );
  const disabledSet = useMemo(() => new Set(disabledKeys ?? []), [disabledKeys]);

  const onItemActivate = useCallback(
    (id: ListBoxKey) => {
      if (isDisabled || disabledSet.has(id)) return;
      onAction?.(id);

      if (selectionMode === "none") return;

      const next = new Set(currentSelected);
      if (selectionMode === "single") {
        if (next.has(id)) {
          if (!disallowEmptySelection) {
            next.delete(id);
          }
        } else {
          next.clear();
          next.add(id);
        }
      } else if (next.has(id)) {
        if (!disallowEmptySelection || next.size > 1) {
          next.delete(id);
        }
      } else {
        next.add(id);
      }

      if (!isControlled) {
        setUncontrolledSelected(next);
      }
      onSelectionChange?.(next);
    },
    [
      currentSelected,
      disallowEmptySelection,
      disabledSet,
      isControlled,
      isDisabled,
      onAction,
      onSelectionChange,
      selectionMode,
    ],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const root = listRef.current;
    if (!root) return;
    const items = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".nd-listbox__item:not(:disabled)"),
    );
    if (items.length === 0) return;

    const currentIdx = items.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(currentIdx + 1) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(currentIdx - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const assignRef = (node: HTMLDivElement | null) => {
    listRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const contextValue = useMemo(
    () => ({
      selectionMode,
      selectedKeys: currentSelected,
      disabledKeys: disabledSet,
      isDisabled,
      onItemActivate,
      filterText,
    }),
    [currentSelected, disabledSet, filterText, isDisabled, onItemActivate, selectionMode],
  );

  return (
    <ListBoxContext.Provider value={contextValue}>
      <div
        ref={assignRef}
        role="listbox"
        aria-multiselectable={selectionMode === "multiple" || undefined}
        aria-disabled={isDisabled || undefined}
        data-slot="listbox"
        data-selection-mode={selectionMode}
        data-disabled={isDisabled ? "true" : undefined}
        className={cn("nd-listbox", className)}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        {children}
      </div>
    </ListBoxContext.Provider>
  );
}

ListBoxRoot.displayName = "NextDesign.ListBox";

/**
 * Compound ListBox component following HeroUI v3 anatomy
 * (ListBox, ListBox.Section, ListBox.Header, ListBox.Item, ListBox.ItemIndicator).
 */
export const ListBox = Object.assign(ListBoxRoot, {
  Section: ListBoxSection,
  Header: ListBoxHeader,
  Item: ListBoxItem,
  ItemIndicator: ListBoxItemIndicator,
});

export { ListBoxHeader, ListBoxItem, ListBoxItemIndicator, ListBoxSection };
