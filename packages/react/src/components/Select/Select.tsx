import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import { extractPickerItems } from "../../utils/picker";
import { ListBoxPickerBridgeContext } from "../ListBox/ListBoxContext";
import {
  SelectContext,
  useSelectContext,
  type SelectKey,
  type SelectSelectionMode,
  type SelectSize,
  type SelectValueRenderProps,
  type SelectVariant,
} from "./SelectContext";
import "./Select.css";

export type {
  SelectKey,
  SelectSelectionMode,
  SelectSize,
  SelectValueRenderProps,
  SelectVariant,
} from "./SelectContext";

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Single or multiple selection mode. Defaults to `"single"`. */
  selectionMode?: SelectSelectionMode;
  /** Controlled single selected key. */
  selectedKey?: SelectKey | null;
  /** Uncontrolled initial single selected key. */
  defaultSelectedKey?: SelectKey | null;
  /** Controlled selected keys (for single or multiple mode). */
  selectedKeys?: Iterable<SelectKey>;
  /** Uncontrolled initial selected keys. */
  defaultSelectedKeys?: Iterable<SelectKey>;
  /** Fired when selection changes. */
  onSelectionChange?: (keys: Set<SelectKey>) => void;
  /** Convenience single-key change callback. */
  onChange?: (key: SelectKey | null) => void;
  /** Placeholder shown when nothing is selected. */
  placeholder?: string;
  /** Surface variant: `"primary"` (default) or `"secondary"`. */
  variant?: SelectVariant;
  /** Trigger height scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: SelectSize;
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state. */
  defaultOpen?: boolean;
  /** Fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Disables the select. */
  isDisabled?: boolean;
  /** Marks the select as invalid. */
  isInvalid?: boolean;
  /** Marks the select as required. */
  isRequired?: boolean;
  /** Stretches select to full container width. */
  fullWidth?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SelectTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface SelectValueProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  children?: ReactNode | ((state: SelectValueRenderProps) => ReactNode);
  ref?: Ref<HTMLSpanElement>;
}

export interface SelectClearButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface SelectIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface SelectPopoverProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function ChevronDownSvg() {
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

function ClearIconSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M11.5 4.5L4.5 11.5M4.5 4.5L11.5 11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SelectTrigger({
  className,
  children,
  onClick,
  onKeyDown,
  disabled,
  ref,
  ...rest
}: SelectTriggerProps) {
  const { isOpen, setOpen, isDisabled, isInvalid, variant, size, popoverId } =
    useSelectContext();
  const resolvedDisabled = Boolean(disabled || isDisabled);

  return (
    <button
      ref={ref}
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      aria-controls={popoverId}
      aria-invalid={isInvalid || undefined}
      disabled={resolvedDisabled}
      data-slot="select-trigger"
      data-open={isOpen ? "true" : undefined}
      data-invalid={isInvalid ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn(
        "nd-select__trigger",
        `nd-select__trigger--${variant}`,
        `nd-select__trigger--${size}`,
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !resolvedDisabled) {
          setOpen(!isOpen);
        }
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented || resolvedDisabled) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (!isOpen) setOpen(true);
        } else if (e.key === "Escape" && isOpen) {
          e.preventDefault();
          setOpen(false);
        }
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

SelectTrigger.displayName = "NextDesign.Select.Trigger";

function SelectValue({ className, children, ref, ...rest }: SelectValueProps) {
  const { selectedKeys, itemLabels, placeholder } = useSelectContext();

  const selectedLabels = Array.from(selectedKeys).map(
    (key) => itemLabels.get(key) ?? String(key),
  );
  const selectedText = selectedLabels.join("、");
  const isPlaceholder = selectedLabels.length === 0;

  const renderState: SelectValueRenderProps = {
    selectedKeys,
    selectedLabels,
    selectedText,
    isPlaceholder,
  };

  return (
    <span
      ref={ref}
      data-slot="select-value"
      data-placeholder={isPlaceholder ? "true" : undefined}
      className={cn(
        "nd-select__value",
        isPlaceholder && "nd-select__value--placeholder",
        className,
      )}
      {...rest}
    >
      {typeof children === "function"
        ? children(renderState)
        : children !== undefined
          ? children
          : isPlaceholder
            ? placeholder
            : selectedText}
    </span>
  );
}

SelectValue.displayName = "NextDesign.Select.Value";

function SelectClearButton({
  className,
  children,
  onClick,
  "aria-label": ariaLabel = "清除已选项",
  ref,
  ...rest
}: SelectClearButtonProps) {
  const { selectedKeys, isDisabled, onClear } = useSelectContext();

  if (selectedKeys.size === 0 || isDisabled) {
    return null;
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="select-clear-button"
      className={cn("nd-select__clear-btn", className)}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(e);
        if (!e.defaultPrevented) {
          onClear();
        }
      }}
      {...rest}
    >
      {children ?? <ClearIconSvg />}
    </button>
  );
}

SelectClearButton.displayName = "NextDesign.Select.ClearButton";

function SelectIndicator({ className, children, ref, ...rest }: SelectIndicatorProps) {
  const { isOpen } = useSelectContext();

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="select-indicator"
      data-open={isOpen ? "true" : undefined}
      className={cn("nd-select__indicator", className)}
      {...rest}
    >
      {children ?? <ChevronDownSvg />}
    </span>
  );
}

SelectIndicator.displayName = "NextDesign.Select.Indicator";

function SelectPopover({ className, children, ref, ...rest }: SelectPopoverProps) {
  const { isOpen, popoverId } = useSelectContext();

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={ref}
      id={popoverId}
      data-slot="select-popover"
      className={cn("nd-select__popover", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

SelectPopover.displayName = "NextDesign.Select.Popover";

function SelectRoot({
  selectionMode = "single",
  selectedKey,
  defaultSelectedKey,
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  onChange,
  placeholder = "请选择",
  variant = "primary",
  size = "md",
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isDisabled = false,
  isInvalid = false,
  isRequired = false,
  fullWidth = false,
  className,
  children,
  ref,
  ...rest
}: SelectProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const popoverId = useId();

  const isOpenControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = isOpenControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (isDisabled && next) return;
      if (!isOpenControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isDisabled, isOpenControlled, onOpenChange],
  );

  const isSelectionControlled =
    controlledSelectedKeys !== undefined || selectedKey !== undefined;

  const [uncontrolledKeys, setUncontrolledKeys] = useState<Set<SelectKey>>(() => {
    if (defaultSelectedKeys !== undefined) {
      return new Set(defaultSelectedKeys);
    }
    if (defaultSelectedKey !== undefined && defaultSelectedKey !== null) {
      return new Set([defaultSelectedKey]);
    }
    return new Set();
  });

  const currentKeys = useMemo(() => {
    if (controlledSelectedKeys !== undefined) {
      return new Set(controlledSelectedKeys);
    }
    if (selectedKey !== undefined) {
      return selectedKey === null ? new Set<SelectKey>() : new Set([selectedKey]);
    }
    return uncontrolledKeys;
  }, [controlledSelectedKeys, selectedKey, uncontrolledKeys]);

  const itemLabels = useMemo(() => extractPickerItems(children), [children]);

  const handleSelectKeys = useCallback(
    (next: Set<SelectKey>) => {
      if (!isSelectionControlled) {
        setUncontrolledKeys(next);
      }
      onSelectionChange?.(next);
      const first = next.values().next().value ?? null;
      onChange?.(first);
      if (selectionMode === "single") {
        setOpen(false);
      }
    },
    [isSelectionControlled, onChange, onSelectionChange, selectionMode, setOpen],
  );

  const handleClear = useCallback(() => {
    const empty = new Set<SelectKey>();
    if (!isSelectionControlled) {
      setUncontrolledKeys(empty);
    }
    onSelectionChange?.(empty);
    onChange?.(null);
  }, [isSelectionControlled, onChange, onSelectionChange]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setOpen]);

  const assignRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const contextValue = useMemo(
    () => ({
      isOpen,
      setOpen,
      selectionMode,
      selectedKeys: currentKeys,
      itemLabels,
      placeholder,
      variant,
      size,
      isDisabled,
      isInvalid,
      onSelectKeys: handleSelectKeys,
      onClear: handleClear,
      popoverId,
    }),
    [
      isOpen,
      setOpen,
      selectionMode,
      currentKeys,
      itemLabels,
      placeholder,
      variant,
      size,
      isDisabled,
      isInvalid,
      handleSelectKeys,
      handleClear,
      popoverId,
    ],
  );

  const listBoxBridge = useMemo(
    () => ({
      selectionMode,
      selectedKeys: currentKeys,
      isDisabled,
      onSelectionChange: handleSelectKeys,
    }),
    [currentKeys, handleSelectKeys, isDisabled, selectionMode],
  );

  return (
    <SelectContext.Provider value={contextValue}>
      <ListBoxPickerBridgeContext.Provider value={listBoxBridge}>
        <div
          ref={assignRef}
          data-slot="select"
          data-open={isOpen ? "true" : undefined}
          data-disabled={isDisabled ? "true" : undefined}
          data-invalid={isInvalid ? "true" : undefined}
          data-required={isRequired ? "true" : undefined}
          className={cn("nd-select", fullWidth && "nd-select--full-width", className)}
          {...rest}
        >
          {children}
        </div>
      </ListBoxPickerBridgeContext.Provider>
    </SelectContext.Provider>
  );
}

SelectRoot.displayName = "NextDesign.Select";

export const Select = Object.assign(SelectRoot, {
  Trigger: SelectTrigger,
  Value: SelectValue,
  ClearButton: SelectClearButton,
  Indicator: SelectIndicator,
  Popover: SelectPopover,
});

export {
  SelectTrigger,
  SelectValue,
  SelectClearButton,
  SelectIndicator,
  SelectPopover,
};
