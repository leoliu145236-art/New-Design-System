import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";
import {
  DropdownContext,
  DropdownItemContext,
  useDropdownContext,
  useDropdownItemContext,
  type DropdownItemVariant,
  type DropdownKey,
  type DropdownPlacement,
  type DropdownSelectionMode,
} from "./DropdownContext";
import "./Dropdown.css";

export type {
  DropdownItemVariant,
  DropdownKey,
  DropdownPlacement,
  DropdownSelectionMode,
} from "./DropdownContext";

export interface DropdownProps {
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state (uncontrolled). Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Selection mode for menu items: `"none"` (default), `"single"`, or `"multiple"`. */
  selectionMode?: DropdownSelectionMode;
  /** Controlled set/iterable of selected keys. */
  selectedKeys?: Iterable<DropdownKey>;
  /** Initial selected keys (uncontrolled). */
  defaultSelectedKeys?: Iterable<DropdownKey>;
  /** Callback fired when selected keys change. */
  onSelectionChange?: (keys: Set<DropdownKey>) => void;
  /** Iterable of disabled item keys. */
  disabledKeys?: Iterable<DropdownKey>;
  /** Callback fired when an item is pressed/activated. */
  onAction?: (key: DropdownKey) => void;
  /** Whether selecting an item closes the menu. Defaults to `selectionMode !== "multiple"`. */
  closeOnSelect?: boolean;
  children?: ReactNode;
}

export interface DropdownTriggerProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DropdownPopoverProps extends HTMLAttributes<HTMLDivElement> {
  /** Preferred placement relative to the trigger. Defaults to `"bottom-start"`. */
  placement?: DropdownPlacement;
  /** Distance in pixels between trigger and menu. Defaults to `6`. */
  offset?: number;
  /** Automatically flips to the opposite side if overflowing the viewport. Defaults to `true`. */
  shouldFlip?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DropdownMenuProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DropdownSectionProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional section heading label. */
  title?: ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DropdownHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DropdownItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "id"> {
  /** Unique identifier for this menu item. */
  id: DropdownKey;
  /** Visual variant (`"default"` or `"danger"`). */
  variant?: DropdownItemVariant;
  /** Disables this individual item. */
  isDisabled?: boolean;
  /** Optional leading icon/element (16×16px recommended). */
  startContent?: ReactNode;
  /** Optional secondary description below the label. */
  description?: ReactNode;
  /** Optional keyboard shortcut hint displayed on the right. */
  shortcut?: ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface DropdownItemIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DropdownSeparatorProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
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

function DropdownTrigger({
  className,
  children,
  onClick,
  ref,
  ...rest
}: DropdownTriggerProps) {
  const ctx = useDropdownContext();

  const assignRef = (node: HTMLSpanElement | null) => {
    if (ctx) {
      (ctx.triggerRef as { current: HTMLElement | null }).current = node;
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLSpanElement | null }).current = node;
    }
  };

  return (
    <span
      ref={assignRef}
      data-slot="dropdown-trigger"
      aria-haspopup="menu"
      aria-expanded={ctx?.isOpen ?? false}
      className={cn("nd-dropdown__trigger-wrap", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          ctx?.toggle();
        }
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

DropdownTrigger.displayName = "NextDesign.Dropdown.Trigger";

function DropdownPopover({
  placement = "bottom-start",
  offset = 6,
  shouldFlip = true,
  className,
  style,
  children,
  ref,
  ...rest
}: DropdownPopoverProps) {
  const ctx = useDropdownContext();
  const [coords, setCoords] = useState<{ top: number; left: number; ready: boolean }>({
    top: 0,
    left: 0,
    ready: false,
  });

  const updatePosition = useCallback(() => {
    const triggerEl = ctx?.triggerRef.current;
    const popoverEl = ctx?.popoverRef.current;
    if (!triggerEl || !popoverEl) return;

    const triggerRect = triggerEl.getBoundingClientRect();
    const popRect = popoverEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 8;

    const [rawSide, rawAlign] = placement.split("-") as [
      "top" | "bottom" | "left" | "right",
      "start" | "end" | undefined,
    ];
    let side = rawSide;
    const align = rawAlign ?? "center";

    if (shouldFlip) {
      if (
        side === "bottom" &&
        triggerRect.bottom + offset + popRect.height > vh - pad &&
        triggerRect.top - offset - popRect.height >= pad
      ) {
        side = "top";
      } else if (
        side === "top" &&
        triggerRect.top - offset - popRect.height < pad &&
        triggerRect.bottom + offset + popRect.height <= vh - pad
      ) {
        side = "bottom";
      }
    }

    let top = 0;
    let left = 0;
    if (side === "bottom" || side === "top") {
      top =
        side === "bottom"
          ? triggerRect.bottom + offset
          : triggerRect.top - popRect.height - offset;
      left =
        align === "start"
          ? triggerRect.left
          : align === "end"
            ? triggerRect.right - popRect.width
            : triggerRect.left + triggerRect.width / 2 - popRect.width / 2;
    } else {
      left =
        side === "right"
          ? triggerRect.right + offset
          : triggerRect.left - popRect.width - offset;
      top =
        align === "start"
          ? triggerRect.top
          : align === "end"
            ? triggerRect.bottom - popRect.height
            : triggerRect.top + triggerRect.height / 2 - popRect.height / 2;
    }

    left = Math.min(Math.max(left, pad), Math.max(pad, vw - popRect.width - pad));
    top = Math.min(Math.max(top, pad), Math.max(pad, vh - popRect.height - pad));
    setCoords({ top, left, ready: true });
  }, [ctx, offset, placement, shouldFlip]);

  useLayoutEffect(() => {
    if (!ctx?.isOpen) return;
    updatePosition();
  }, [ctx?.isOpen, updatePosition]);

  useEffect(() => {
    if (!ctx?.isOpen) return;
    const onReposition = () => updatePosition();
    window.addEventListener("scroll", onReposition, true);
    window.addEventListener("resize", onReposition);
    return () => {
      window.removeEventListener("scroll", onReposition, true);
      window.removeEventListener("resize", onReposition);
    };
  }, [ctx?.isOpen, updatePosition]);

  if (!ctx?.isOpen) return null;

  const assignRef = (node: HTMLDivElement | null) => {
    (ctx.popoverRef as { current: HTMLDivElement | null }).current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const node = (
    <div
      ref={assignRef}
      data-slot="dropdown-popover"
      className={cn("nd-dropdown__popover", className)}
      style={{
        top: coords.top,
        left: coords.left,
        visibility: coords.ready ? "visible" : "hidden",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );

  if (typeof document === "undefined") return node;
  return createPortal(node, document.body);
}

DropdownPopover.displayName = "NextDesign.Dropdown.Popover";

function DropdownMenu({
  className,
  children,
  onKeyDown,
  ref,
  ...rest
}: DropdownMenuProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const root = menuRef.current;
    if (!root) return;
    const items = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".nd-dropdown__item:not(:disabled)"),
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
    menuRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  return (
    <div
      ref={assignRef}
      role="menu"
      data-slot="dropdown-menu"
      className={cn("nd-dropdown__menu", className)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {children}
    </div>
  );
}

DropdownMenu.displayName = "NextDesign.Dropdown.Menu";

function DropdownHeader({ className, children, ref, ...rest }: DropdownHeaderProps) {
  return (
    <div
      ref={ref}
      role="presentation"
      data-slot="dropdown-header"
      className={cn("nd-dropdown__header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

DropdownHeader.displayName = "NextDesign.Dropdown.Header";

function DropdownSection({
  title,
  className,
  children,
  ref,
  ...rest
}: DropdownSectionProps) {
  return (
    <div
      ref={ref}
      role="group"
      data-slot="dropdown-section"
      className={cn("nd-dropdown__section", className)}
      {...rest}
    >
      {title && <DropdownHeader>{title}</DropdownHeader>}
      {children}
    </div>
  );
}

DropdownSection.displayName = "NextDesign.Dropdown.Section";

function DropdownSeparator({ className, ref, ...rest }: DropdownSeparatorProps) {
  return (
    <div
      ref={ref}
      role="separator"
      data-slot="dropdown-separator"
      className={cn("nd-dropdown__separator", className)}
      {...rest}
    />
  );
}

DropdownSeparator.displayName = "NextDesign.Dropdown.Separator";

function DropdownItemIndicator({
  className,
  children,
  ref,
  ...rest
}: DropdownItemIndicatorProps) {
  const item = useDropdownItemContext();
  if (!item?.isSelected) return null;

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="dropdown-item-indicator"
      className={cn("nd-dropdown__item-indicator", className)}
      {...rest}
    >
      {children ?? <CheckIconSvg />}
    </span>
  );
}

DropdownItemIndicator.displayName = "NextDesign.Dropdown.ItemIndicator";

function DropdownItem({
  id,
  variant = "default",
  isDisabled = false,
  disabled,
  startContent,
  description,
  shortcut,
  className,
  children,
  onClick,
  ref,
  ...rest
}: DropdownItemProps) {
  const ctx = useDropdownContext();
  const isSelected = ctx?.selectedKeys.has(id) ?? false;
  const resolvedDisabled = Boolean(
    disabled || isDisabled || ctx?.disabledKeys.has(id),
  );

  const role =
    ctx?.selectionMode === "single"
      ? "menuitemradio"
      : ctx?.selectionMode === "multiple"
        ? "menuitemcheckbox"
        : "menuitem";

  const itemContext = useMemo(
    () => ({ id, isSelected, isDisabled: resolvedDisabled }),
    [id, isSelected, resolvedDisabled],
  );

  return (
    <DropdownItemContext.Provider value={itemContext}>
      <button
        ref={ref}
        type="button"
        role={role}
        aria-checked={ctx?.selectionMode !== "none" ? isSelected : undefined}
        disabled={resolvedDisabled}
        data-slot="dropdown-item"
        data-variant={variant}
        data-selected={isSelected ? "true" : undefined}
        data-disabled={resolvedDisabled ? "true" : undefined}
        className={cn(
          "nd-dropdown__item",
          variant === "danger" && "nd-dropdown__item--danger",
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
          <span className="nd-dropdown__item-main">
            <span>{children}</span>
            <span className="nd-dropdown__item-desc">{description}</span>
          </span>
        ) : (
          <span className="nd-dropdown__item-main">{children}</span>
        )}
        {shortcut && <kbd className="nd-dropdown__item-shortcut">{shortcut}</kbd>}
        {ctx?.selectionMode !== "none" && <DropdownItemIndicator />}
      </button>
    </DropdownItemContext.Provider>
  );
}

DropdownItem.displayName = "NextDesign.Dropdown.Item";

function DropdownRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  selectionMode = "none",
  selectedKeys: controlledSelected,
  defaultSelectedKeys,
  onSelectionChange,
  disabledKeys,
  onAction,
  closeOnSelect,
  children,
}: DropdownProps) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  const isOpenControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const currentOpen = isOpenControlled ? controlledOpen : uncontrolledOpen;

  const isSelectionControlled = controlledSelected !== undefined;
  const [uncontrolledSelected, setUncontrolledSelected] = useState<Set<DropdownKey>>(
    () => new Set(defaultSelectedKeys ?? []),
  );
  const currentSelected = useMemo(
    () =>
      isSelectionControlled ? new Set(controlledSelected) : uncontrolledSelected,
    [controlledSelected, isSelectionControlled, uncontrolledSelected],
  );
  const disabledSet = useMemo(() => new Set(disabledKeys ?? []), [disabledKeys]);

  const setIsOpen = useCallback(
    (next: boolean) => {
      if (!isOpenControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isOpenControlled, onOpenChange],
  );

  const toggle = useCallback(() => setIsOpen(!currentOpen), [currentOpen, setIsOpen]);
  const close = useCallback(() => setIsOpen(false), [setIsOpen]);

  const shouldClose = closeOnSelect ?? selectionMode !== "multiple";

  const onItemActivate = useCallback(
    (id: DropdownKey) => {
      if (disabledSet.has(id)) return;
      onAction?.(id);

      if (selectionMode !== "none") {
        const next = new Set(currentSelected);
        if (selectionMode === "single") {
          next.clear();
          next.add(id);
        } else if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        if (!isSelectionControlled) {
          setUncontrolledSelected(next);
        }
        onSelectionChange?.(next);
      }

      if (shouldClose) {
        close();
      }
    },
    [
      close,
      currentSelected,
      disabledSet,
      isSelectionControlled,
      onAction,
      onSelectionChange,
      selectionMode,
      shouldClose,
    ],
  );

  useEffect(() => {
    if (!currentOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      close();
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, currentOpen]);

  const contextValue = useMemo(
    () => ({
      isOpen: currentOpen,
      setIsOpen,
      toggle,
      close,
      selectionMode,
      selectedKeys: currentSelected,
      disabledKeys: disabledSet,
      onItemActivate,
      triggerRef,
      popoverRef,
    }),
    [
      close,
      currentOpen,
      currentSelected,
      disabledSet,
      onItemActivate,
      selectionMode,
      setIsOpen,
      toggle,
    ],
  );

  return (
    <DropdownContext.Provider value={contextValue}>
      {children}
    </DropdownContext.Provider>
  );
}

DropdownRoot.displayName = "NextDesign.Dropdown";

/**
 * Compound Dropdown component following HeroUI v3 anatomy
 * (Dropdown, Dropdown.Trigger, Dropdown.Popover, Dropdown.Menu,
 * Dropdown.Section, Dropdown.Header, Dropdown.Item,
 * Dropdown.ItemIndicator, Dropdown.Separator).
 */
export const Dropdown = Object.assign(DropdownRoot, {
  Trigger: DropdownTrigger,
  Popover: DropdownPopover,
  Menu: DropdownMenu,
  Section: DropdownSection,
  Header: DropdownHeader,
  Item: DropdownItem,
  ItemIndicator: DropdownItemIndicator,
  Separator: DropdownSeparator,
});

export {
  DropdownHeader,
  DropdownItem,
  DropdownItemIndicator,
  DropdownMenu,
  DropdownPopover,
  DropdownSection,
  DropdownSeparator,
  DropdownTrigger,
};
