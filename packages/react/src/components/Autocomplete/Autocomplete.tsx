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
  AutocompleteContext,
  useAutocompleteContext,
  type AutocompleteKey,
  type AutocompleteSelectionMode,
  type AutocompleteSize,
  type AutocompleteValueRenderProps,
  type AutocompleteVariant,
} from "./AutocompleteContext";
import "./Autocomplete.css";

export type {
  AutocompleteKey,
  AutocompleteSelectionMode,
  AutocompleteSize,
  AutocompleteValueRenderProps,
  AutocompleteVariant,
} from "./AutocompleteContext";

export interface AutocompleteProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Single or multiple selection mode. Defaults to `"single"`. */
  selectionMode?: AutocompleteSelectionMode;
  /** Controlled single selected key. */
  selectedKey?: AutocompleteKey | null;
  /** Uncontrolled initial single selected key. */
  defaultSelectedKey?: AutocompleteKey | null;
  /** Controlled selected keys. */
  selectedKeys?: Iterable<AutocompleteKey>;
  /** Uncontrolled initial selected keys. */
  defaultSelectedKeys?: Iterable<AutocompleteKey>;
  /** Fired when selected keys change. */
  onSelectionChange?: (keys: Set<AutocompleteKey>) => void;
  /** Convenience single-key change callback. */
  onChange?: (key: AutocompleteKey | null) => void;
  /** Controlled filter text inside the popover. */
  filterText?: string;
  /** Fired when filter text changes. */
  onFilterChange?: (text: string) => void;
  /** Placeholder shown in the trigger when nothing is selected. */
  placeholder?: string;
  /** Surface variant: `"primary"` (default) or `"secondary"`. */
  variant?: AutocompleteVariant;
  /** Trigger height scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: AutocompleteSize;
  /** Controlled popover open state. */
  isOpen?: boolean;
  /** Default open state. */
  defaultOpen?: boolean;
  /** Fired when popover open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Disables the autocomplete. */
  isDisabled?: boolean;
  /** Marks the autocomplete as invalid. */
  isInvalid?: boolean;
  /** Marks the autocomplete as required. */
  isRequired?: boolean;
  /** Stretches to full container width. */
  fullWidth?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AutocompleteTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface AutocompleteValueProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  children?: ReactNode | ((state: AutocompleteValueRenderProps) => ReactNode);
  ref?: Ref<HTMLSpanElement>;
}

export interface AutocompleteClearButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface AutocompleteIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface AutocompletePopoverProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AutocompleteFilterProps extends HTMLAttributes<HTMLDivElement> {
  /** Placeholder for the embedded filter search input. Defaults to `"搜索选项..."`. */
  searchPlaceholder?: string;
  /** Message shown when no items match the filter query. */
  emptyMessage?: ReactNode;
  /** Whether to render the built-in search input. Defaults to `true`. */
  showSearchInput?: boolean;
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

function SearchIconSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10.5 10.5L13.5 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AutocompleteTrigger({
  className,
  children,
  onClick,
  onKeyDown,
  disabled,
  ref,
  ...rest
}: AutocompleteTriggerProps) {
  const { isOpen, setOpen, isDisabled, isInvalid, variant, size, popoverId } =
    useAutocompleteContext();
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
      data-slot="autocomplete-trigger"
      data-open={isOpen ? "true" : undefined}
      data-invalid={isInvalid ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn(
        "nd-autocomplete__trigger",
        `nd-autocomplete__trigger--${variant}`,
        `nd-autocomplete__trigger--${size}`,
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

AutocompleteTrigger.displayName = "NextDesign.Autocomplete.Trigger";

function AutocompleteValue({
  className,
  children,
  ref,
  ...rest
}: AutocompleteValueProps) {
  const { selectedKeys, itemLabels, placeholder } = useAutocompleteContext();

  const selectedLabels = Array.from(selectedKeys).map(
    (key) => itemLabels.get(key) ?? String(key),
  );
  const selectedText = selectedLabels.join("、");
  const isPlaceholder = selectedLabels.length === 0;

  const renderState: AutocompleteValueRenderProps = {
    selectedKeys,
    selectedLabels,
    selectedText,
    isPlaceholder,
  };

  return (
    <span
      ref={ref}
      data-slot="autocomplete-value"
      data-placeholder={isPlaceholder ? "true" : undefined}
      className={cn(
        "nd-autocomplete__value",
        isPlaceholder && "nd-autocomplete__value--placeholder",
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

AutocompleteValue.displayName = "NextDesign.Autocomplete.Value";

function AutocompleteClearButton({
  className,
  children,
  onClick,
  "aria-label": ariaLabel = "清除已选项",
  ref,
  ...rest
}: AutocompleteClearButtonProps) {
  const { selectedKeys, isDisabled, onClear } = useAutocompleteContext();

  if (selectedKeys.size === 0 || isDisabled) {
    return null;
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="autocomplete-clear-button"
      className={cn("nd-autocomplete__clear-btn", className)}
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

AutocompleteClearButton.displayName = "NextDesign.Autocomplete.ClearButton";

function AutocompleteIndicator({
  className,
  children,
  ref,
  ...rest
}: AutocompleteIndicatorProps) {
  const { isOpen } = useAutocompleteContext();

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="autocomplete-indicator"
      data-open={isOpen ? "true" : undefined}
      className={cn("nd-autocomplete__indicator", className)}
      {...rest}
    >
      {children ?? <ChevronDownSvg />}
    </span>
  );
}

AutocompleteIndicator.displayName = "NextDesign.Autocomplete.Indicator";

function AutocompletePopover({
  className,
  children,
  ref,
  ...rest
}: AutocompletePopoverProps) {
  const { isOpen, popoverId } = useAutocompleteContext();

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={ref}
      id={popoverId}
      data-slot="autocomplete-popover"
      className={cn("nd-autocomplete__popover", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

AutocompletePopover.displayName = "NextDesign.Autocomplete.Popover";

function AutocompleteFilter({
  searchPlaceholder = "搜索选项...",
  emptyMessage = "无匹配结果",
  showSearchInput = true,
  className,
  children,
  ref,
  ...rest
}: AutocompleteFilterProps) {
  const { filterText, setFilterText, hasMatches } = useAutocompleteContext();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (showSearchInput) {
      inputRef.current?.focus();
    }
  }, [showSearchInput]);

  return (
    <div
      ref={ref}
      data-slot="autocomplete-filter"
      className={cn("nd-autocomplete__filter", className)}
      {...rest}
    >
      {showSearchInput && (
        <div className="nd-autocomplete__search">
          <span className="nd-autocomplete__search-icon">
            <SearchIconSvg />
          </span>
          <input
            ref={inputRef}
            type="text"
            className="nd-autocomplete__search-input"
            value={filterText}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            onChange={(e) => setFilterText(e.target.value)}
          />
          {filterText && (
            <button
              type="button"
              className="nd-autocomplete__clear-btn"
              aria-label="清空搜索"
              onClick={() => setFilterText("")}
            >
              <ClearIconSvg />
            </button>
          )}
        </div>
      )}
      <div className="nd-autocomplete__list">
        {hasMatches ? (
          children
        ) : (
          <div className="nd-autocomplete__empty" role="status">
            {emptyMessage}
          </div>
        )}
      </div>
    </div>
  );
}

AutocompleteFilter.displayName = "NextDesign.Autocomplete.Filter";

function AutocompleteRoot({
  selectionMode = "single",
  selectedKey,
  defaultSelectedKey,
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  onChange,
  filterText: controlledFilterText,
  onFilterChange,
  placeholder = "搜索并选择...",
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
}: AutocompleteProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const popoverId = useId();

  const isOpenControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isOpen = isOpenControlled ? controlledOpen : uncontrolledOpen;

  const isFilterControlled = controlledFilterText !== undefined;
  const [uncontrolledFilter, setUncontrolledFilter] = useState("");
  const currentFilterText = isFilterControlled ? controlledFilterText : uncontrolledFilter;

  const setFilterText = useCallback(
    (text: string) => {
      if (!isFilterControlled) {
        setUncontrolledFilter(text);
      }
      onFilterChange?.(text);
    },
    [isFilterControlled, onFilterChange],
  );

  const setOpen = useCallback(
    (next: boolean) => {
      if (isDisabled && next) return;
      if (!isOpenControlled) {
        setUncontrolledOpen(next);
      }
      if (!next) {
        setFilterText("");
      }
      onOpenChange?.(next);
    },
    [isDisabled, isOpenControlled, onOpenChange, setFilterText],
  );

  const isSelectionControlled =
    controlledSelectedKeys !== undefined || selectedKey !== undefined;

  const [uncontrolledKeys, setUncontrolledKeys] = useState<Set<AutocompleteKey>>(() => {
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
      return selectedKey === null
        ? new Set<AutocompleteKey>()
        : new Set([selectedKey]);
    }
    return uncontrolledKeys;
  }, [controlledSelectedKeys, selectedKey, uncontrolledKeys]);

  const itemLabels = useMemo(() => extractPickerItems(children), [children]);

  const hasMatches = useMemo(() => {
    const query = currentFilterText.trim().toLowerCase();
    if (!query || itemLabels.size === 0) return true;
    for (const label of itemLabels.values()) {
      if (label.toLowerCase().includes(query)) return true;
    }
    return false;
  }, [currentFilterText, itemLabels]);

  const handleSelectKeys = useCallback(
    (next: Set<AutocompleteKey>) => {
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
    const empty = new Set<AutocompleteKey>();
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
      filterText: currentFilterText,
      setFilterText,
      placeholder,
      variant,
      size,
      isDisabled,
      isInvalid,
      onSelectKeys: handleSelectKeys,
      onClear: handleClear,
      popoverId,
      hasMatches,
    }),
    [
      isOpen,
      setOpen,
      selectionMode,
      currentKeys,
      itemLabels,
      currentFilterText,
      setFilterText,
      placeholder,
      variant,
      size,
      isDisabled,
      isInvalid,
      handleSelectKeys,
      handleClear,
      popoverId,
      hasMatches,
    ],
  );

  const listBoxBridge = useMemo(
    () => ({
      selectionMode,
      selectedKeys: currentKeys,
      isDisabled,
      onSelectionChange: handleSelectKeys,
      filterText: currentFilterText,
    }),
    [currentFilterText, currentKeys, handleSelectKeys, isDisabled, selectionMode],
  );

  return (
    <AutocompleteContext.Provider value={contextValue}>
      <ListBoxPickerBridgeContext.Provider value={listBoxBridge}>
        <div
          ref={assignRef}
          data-slot="autocomplete"
          data-open={isOpen ? "true" : undefined}
          data-disabled={isDisabled ? "true" : undefined}
          data-invalid={isInvalid ? "true" : undefined}
          data-required={isRequired ? "true" : undefined}
          className={cn(
            "nd-autocomplete",
            fullWidth && "nd-autocomplete--full-width",
            className,
          )}
          {...rest}
        >
          {children}
        </div>
      </ListBoxPickerBridgeContext.Provider>
    </AutocompleteContext.Provider>
  );
}

AutocompleteRoot.displayName = "NextDesign.Autocomplete";

export const Autocomplete = Object.assign(AutocompleteRoot, {
  Trigger: AutocompleteTrigger,
  Value: AutocompleteValue,
  ClearButton: AutocompleteClearButton,
  Indicator: AutocompleteIndicator,
  Popover: AutocompletePopover,
  Filter: AutocompleteFilter,
});

export {
  AutocompleteTrigger,
  AutocompleteValue,
  AutocompleteClearButton,
  AutocompleteIndicator,
  AutocompletePopover,
  AutocompleteFilter,
};
