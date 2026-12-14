import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import { extractPickerItems } from "../../utils/picker";
import { ListBoxPickerBridgeContext, type ListBoxKey } from "../ListBox/ListBoxContext";
import {
  ComboBoxContext,
  useComboBoxContext,
  type ComboBoxKey,
  type ComboBoxSize,
  type ComboBoxVariant,
} from "./ComboBoxContext";
import "./ComboBox.css";

export type {
  ComboBoxKey,
  ComboBoxSize,
  ComboBoxVariant,
} from "./ComboBoxContext";

export interface ComboBoxProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Controlled selected option key. */
  selectedKey?: ComboBoxKey | null;
  /** Uncontrolled initial selected option key. */
  defaultSelectedKey?: ComboBoxKey | null;
  /** Fired when selected key changes. */
  onSelectionChange?: (key: ComboBoxKey | null) => void;
  /** Controlled input text value. */
  inputValue?: string;
  /** Uncontrolled initial input text value. */
  defaultInputValue?: string;
  /** Fired when input text changes. */
  onInputChange?: (value: string) => void;
  /** Placeholder text for `ComboBox.Input`. */
  placeholder?: string;
  /** Surface variant: `"primary"` (default) or `"secondary"`. */
  variant?: ComboBoxVariant;
  /** Control height scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: ComboBoxSize;
  /** Controlled popover open state. */
  isOpen?: boolean;
  /** Default open state. */
  defaultOpen?: boolean;
  /** Fired when popover open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Disables the combobox. */
  isDisabled?: boolean;
  /** Makes the input read-only. */
  isReadOnly?: boolean;
  /** Marks the field as invalid. */
  isInvalid?: boolean;
  /** Marks the field as required. */
  isRequired?: boolean;
  /** Stretches to full container width. */
  fullWidth?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ComboBoxInputGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ComboBoxInputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
}

export interface ComboBoxTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface ComboBoxClearButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface ComboBoxPopoverProps extends HTMLAttributes<HTMLDivElement> {
  /** Message shown when no items match the filter query. */
  emptyMessage?: ReactNode;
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

function ComboBoxInputGroup({
  className,
  children,
  ref,
  ...rest
}: ComboBoxInputGroupProps) {
  const { isOpen, isDisabled, isInvalid, variant, size } = useComboBoxContext();

  return (
    <div
      ref={ref}
      data-slot="combobox-input-group"
      data-open={isOpen ? "true" : undefined}
      data-disabled={isDisabled ? "true" : undefined}
      data-invalid={isInvalid ? "true" : undefined}
      className={cn(
        "nd-combobox__input-group",
        `nd-combobox__input-group--${variant}`,
        `nd-combobox__input-group--${size}`,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

ComboBoxInputGroup.displayName = "NextDesign.ComboBox.InputGroup";

function ComboBoxInput({
  className,
  placeholder: placeholderProp,
  onChange,
  onFocus,
  onKeyDown,
  disabled,
  readOnly,
  ref,
  ...rest
}: ComboBoxInputProps) {
  const {
    isOpen,
    setOpen,
    inputValue,
    setInputValue,
    placeholder,
    isDisabled,
    isReadOnly,
    isInvalid,
    popoverId,
  } = useComboBoxContext();

  return (
    <input
      ref={ref}
      type="text"
      role="combobox"
      aria-autocomplete="list"
      aria-expanded={isOpen}
      aria-controls={popoverId}
      aria-invalid={isInvalid || undefined}
      disabled={Boolean(disabled || isDisabled)}
      readOnly={Boolean(readOnly || isReadOnly)}
      value={inputValue}
      placeholder={placeholderProp ?? placeholder}
      data-slot="combobox-input"
      className={cn("nd-combobox__input", className)}
      onChange={(e) => {
        onChange?.(e);
        if (!e.defaultPrevented && !isReadOnly) {
          setInputValue(e.target.value);
          if (!isOpen) setOpen(true, false);
        }
      }}
      onFocus={(e) => {
        onFocus?.(e);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "ArrowDown" && !isOpen) {
          e.preventDefault();
          setOpen(true, true);
        } else if (e.key === "Escape" && isOpen) {
          e.preventDefault();
          setOpen(false);
        }
      }}
      {...rest}
    />
  );
}

ComboBoxInput.displayName = "NextDesign.ComboBox.Input";

function ComboBoxClearButton({
  className,
  children,
  onClick,
  "aria-label": ariaLabel = "清除输入",
  ref,
  ...rest
}: ComboBoxClearButtonProps) {
  const { inputValue, selectedKey, isDisabled, isReadOnly, onClear } =
    useComboBoxContext();

  if ((!inputValue && selectedKey === null) || isDisabled || isReadOnly) {
    return null;
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="combobox-clear-button"
      className={cn("nd-combobox__clear-btn", className)}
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

ComboBoxClearButton.displayName = "NextDesign.ComboBox.ClearButton";

function ComboBoxTrigger({
  className,
  children,
  onClick,
  disabled,
  "aria-label": ariaLabel = "展开选项",
  ref,
  ...rest
}: ComboBoxTriggerProps) {
  const { isOpen, setOpen, isDisabled } = useComboBoxContext();
  const resolvedDisabled = Boolean(disabled || isDisabled);

  return (
    <button
      ref={ref}
      type="button"
      tabIndex={-1}
      aria-label={ariaLabel}
      aria-expanded={isOpen}
      disabled={resolvedDisabled}
      data-slot="combobox-trigger"
      data-open={isOpen ? "true" : undefined}
      className={cn("nd-combobox__trigger", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !resolvedDisabled) {
          setOpen(!isOpen, true);
        }
      }}
      {...rest}
    >
      {children ?? <ChevronDownSvg />}
    </button>
  );
}

ComboBoxTrigger.displayName = "NextDesign.ComboBox.Trigger";

function ComboBoxPopover({
  emptyMessage = "无匹配选项",
  className,
  children,
  ref,
  ...rest
}: ComboBoxPopoverProps) {
  const { isOpen, popoverId, hasMatches } = useComboBoxContext();

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={ref}
      id={popoverId}
      data-slot="combobox-popover"
      className={cn("nd-combobox__popover", className)}
      {...rest}
    >
      {hasMatches ? (
        children
      ) : (
        <div className="nd-combobox__empty" role="status">
          {emptyMessage}
        </div>
      )}
    </div>
  );
}

ComboBoxPopover.displayName = "NextDesign.ComboBox.Popover";

function ComboBoxRoot({
  selectedKey: controlledSelectedKey,
  defaultSelectedKey = null,
  onSelectionChange,
  inputValue: controlledInputValue,
  defaultInputValue,
  onInputChange,
  placeholder = "输入搜索或选择...",
  variant = "primary",
  size = "md",
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  fullWidth = false,
  className,
  children,
  ref,
  ...rest
}: ComboBoxProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const popoverId = useId();
  const itemLabels = useMemo(() => extractPickerItems(children), [children]);

  const isOpenControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = isOpenControlled ? controlledOpen : uncontrolledOpen;
  const [showAllOnOpen, setShowAllOnOpen] = useState(false);

  const setOpen = useCallback(
    (next: boolean, showAll = false) => {
      if (isDisabled && next) return;
      setShowAllOnOpen(next ? showAll : false);
      if (!isOpenControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isDisabled, isOpenControlled, onOpenChange],
  );

  const isSelectionControlled = controlledSelectedKey !== undefined;
  const [uncontrolledSelected, setUncontrolledSelected] = useState<ComboBoxKey | null>(
    defaultSelectedKey,
  );
  const currentSelectedKey = isSelectionControlled
    ? controlledSelectedKey
    : uncontrolledSelected;

  const isInputControlled = controlledInputValue !== undefined;
  const [uncontrolledInput, setUncontrolledInput] = useState<string>(() => {
    if (defaultInputValue !== undefined) return defaultInputValue;
    if (defaultSelectedKey !== null && defaultSelectedKey !== undefined) {
      return itemLabels.get(defaultSelectedKey) ?? String(defaultSelectedKey);
    }
    return "";
  });
  const currentInputValue = isInputControlled ? controlledInputValue : uncontrolledInput;

  const setInputValue = useCallback(
    (val: string) => {
      setShowAllOnOpen(false);
      if (!isInputControlled) {
        setUncontrolledInput(val);
      }
      onInputChange?.(val);
    },
    [isInputControlled, onInputChange],
  );

  const handleSelectKeys = useCallback(
    (keys: Set<ListBoxKey>) => {
      const nextKey = keys.values().next().value ?? null;
      if (!isSelectionControlled) {
        setUncontrolledSelected(nextKey);
      }
      onSelectionChange?.(nextKey);

      const nextLabel = nextKey !== null ? itemLabels.get(nextKey) ?? String(nextKey) : "";
      if (!isInputControlled) {
        setUncontrolledInput(nextLabel);
      }
      onInputChange?.(nextLabel);
      setOpen(false);
    },
    [
      isInputControlled,
      isSelectionControlled,
      itemLabels,
      onInputChange,
      onSelectionChange,
      setOpen,
    ],
  );

  const handleClear = useCallback(() => {
    if (!isSelectionControlled) {
      setUncontrolledSelected(null);
    }
    onSelectionChange?.(null);
    if (!isInputControlled) {
      setUncontrolledInput("");
    }
    onInputChange?.("");
  }, [isInputControlled, isSelectionControlled, onInputChange, onSelectionChange]);

  const activeFilterText = showAllOnOpen ? "" : currentInputValue;

  const hasMatches = useMemo(() => {
    const query = activeFilterText.trim().toLowerCase();
    if (!query || itemLabels.size === 0) return true;
    for (const label of itemLabels.values()) {
      if (label.toLowerCase().includes(query)) return true;
    }
    return false;
  }, [activeFilterText, itemLabels]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isOpen, setOpen]);

  const assignRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const selectedKeysSet = useMemo(
    () =>
      currentSelectedKey !== null
        ? new Set<ListBoxKey>([currentSelectedKey])
        : new Set<ListBoxKey>(),
    [currentSelectedKey],
  );

  const contextValue = useMemo(
    () => ({
      isOpen,
      setOpen,
      inputValue: currentInputValue,
      setInputValue,
      selectedKey: currentSelectedKey,
      placeholder,
      variant,
      size,
      isDisabled,
      isReadOnly,
      isInvalid,
      onClear: handleClear,
      popoverId,
      hasMatches,
    }),
    [
      isOpen,
      setOpen,
      currentInputValue,
      setInputValue,
      currentSelectedKey,
      placeholder,
      variant,
      size,
      isDisabled,
      isReadOnly,
      isInvalid,
      handleClear,
      popoverId,
      hasMatches,
    ],
  );

  const listBoxBridge = useMemo(
    () => ({
      selectionMode: "single" as const,
      selectedKeys: selectedKeysSet,
      isDisabled,
      onSelectionChange: handleSelectKeys,
      filterText: activeFilterText,
    }),
    [activeFilterText, handleSelectKeys, isDisabled, selectedKeysSet],
  );

  return (
    <ComboBoxContext.Provider value={contextValue}>
      <ListBoxPickerBridgeContext.Provider value={listBoxBridge}>
        <div
          ref={assignRef}
          data-slot="combobox"
          data-open={isOpen ? "true" : undefined}
          data-disabled={isDisabled ? "true" : undefined}
          data-invalid={isInvalid ? "true" : undefined}
          data-required={isRequired ? "true" : undefined}
          className={cn(
            "nd-combobox",
            fullWidth && "nd-combobox--full-width",
            className,
          )}
          {...rest}
        >
          {children}
        </div>
      </ListBoxPickerBridgeContext.Provider>
    </ComboBoxContext.Provider>
  );
}

ComboBoxRoot.displayName = "NextDesign.ComboBox";

export const ComboBox = Object.assign(ComboBoxRoot, {
  InputGroup: ComboBoxInputGroup,
  Input: ComboBoxInput,
  ClearButton: ComboBoxClearButton,
  Trigger: ComboBoxTrigger,
  Popover: ComboBoxPopover,
});

export {
  ComboBoxInputGroup,
  ComboBoxInput,
  ComboBoxClearButton,
  ComboBoxTrigger,
  ComboBoxPopover,
};
