import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  SearchFieldContext,
  useSearchFieldContext,
  type SearchFieldSize,
  type SearchFieldVariant,
} from "./SearchFieldContext";
import "./SearchField.css";

export type { SearchFieldSize, SearchFieldVariant } from "./SearchFieldContext";

export interface SearchFieldProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "onSubmit"> {
  /** Controlled search query value. */
  value?: string;
  /** Default search query value (uncontrolled). */
  defaultValue?: string;
  /** Handler called when the search query changes. */
  onChange?: (value: string) => void;
  /** Handler called when the user submits the search (Enter key). */
  onSubmit?: (value: string) => void;
  /** Handler called when the search query is cleared. */
  onClear?: () => void;
  /** Visual variant of the search field. */
  variant?: SearchFieldVariant;
  /** Control height & font scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: SearchFieldSize;
  /** Whether the search field fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether the search field is disabled. */
  isDisabled?: boolean;
  /** Whether the search field is read-only. */
  isReadOnly?: boolean;
  /** Whether the search field is in an invalid state. */
  isInvalid?: boolean;
  /** Whether search input is required for form submission. */
  isRequired?: boolean;
  /** Native form input name attribute. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SearchFieldGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SearchFieldIconProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface SearchFieldInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> {
  ref?: Ref<HTMLInputElement>;
}

export interface SearchFieldClearButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

function DefaultSearchSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.75 10.75L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DefaultClearSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchFieldGroup({
  className,
  children,
  ref,
  ...rest
}: SearchFieldGroupProps) {
  const ctx = useSearchFieldContext();

  return (
    <div
      ref={ref}
      data-slot="search-field-group"
      data-variant={ctx?.variant}
      data-full-width={ctx?.fullWidth ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      className={cn(
        "nd-search-field__group",
        ctx && `nd-search-field__group--${ctx.variant}`,
        ctx && `nd-search-field__group--${ctx.size}`,
        ctx?.fullWidth && "nd-search-field__group--full-width",
        ctx?.isInvalid && "nd-search-field__group--invalid",
        ctx?.isDisabled && "nd-search-field__group--disabled",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

SearchFieldGroup.displayName = "NextDesign.SearchField.Group";

function SearchFieldSearchIcon({
  className,
  children,
  ref,
  ...rest
}: SearchFieldIconProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="search-field-search-icon"
      className={cn("nd-search-field__icon", className)}
      {...rest}
    >
      {children ?? <DefaultSearchSvg />}
    </span>
  );
}

SearchFieldSearchIcon.displayName = "NextDesign.SearchField.SearchIcon";

function SearchFieldInput({
  className,
  placeholder = "搜索...",
  onKeyDown,
  ref,
  ...rest
}: SearchFieldInputProps) {
  const ctx = useSearchFieldContext();

  const assignRef = (node: HTMLInputElement | null) => {
    if (ctx) {
      ctx.inputRef.current = node;
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && typeof ref === "object") {
      (ref as { current: HTMLInputElement | null }).current = node;
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (!ctx || ctx.isDisabled) return;
    if (event.key === "Enter") {
      event.preventDefault();
      ctx.submit();
    } else if (event.key === "Escape" && !ctx.isReadOnly && ctx.value.length > 0) {
      event.preventDefault();
      ctx.clear();
    }
  };

  return (
    <input
      ref={assignRef}
      id={ctx?.inputId}
      name={ctx?.name}
      type="search"
      placeholder={placeholder}
      value={ctx?.value ?? ""}
      disabled={ctx?.isDisabled}
      readOnly={ctx?.isReadOnly}
      required={ctx?.isRequired}
      aria-invalid={ctx?.isInvalid || undefined}
      aria-disabled={ctx?.isDisabled || undefined}
      aria-readonly={ctx?.isReadOnly || undefined}
      aria-required={ctx?.isRequired || undefined}
      data-slot="search-field-input"
      className={cn("nd-search-field__input", className)}
      onChange={(event) => ctx?.setValue(event.target.value)}
      onKeyDown={handleKeyDown}
      {...rest}
    />
  );
}

SearchFieldInput.displayName = "NextDesign.SearchField.Input";

function SearchFieldClearButton({
  className,
  children,
  "aria-label": ariaLabel = "清空搜索",
  onClick,
  ref,
  ...rest
}: SearchFieldClearButtonProps) {
  const ctx = useSearchFieldContext();

  if (!ctx || ctx.value.length === 0 || ctx.isDisabled || ctx.isReadOnly) {
    return null;
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="search-field-clear-button"
      className={cn("nd-search-field__clear", className)}
      onClick={(event) => {
        ctx.clear();
        onClick?.(event);
      }}
      {...rest}
    >
      {children ?? <DefaultClearSvg />}
    </button>
  );
}

SearchFieldClearButton.displayName = "NextDesign.SearchField.ClearButton";

function SearchFieldRoot({
  value: controlledValue,
  defaultValue = "",
  onChange,
  onSubmit,
  onClear,
  variant = "primary",
  size = "md",
  fullWidth = false,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  name,
  className,
  children,
  ref,
  ...rest
}: SearchFieldProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);

  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : uncontrolledValue;

  const setValue = useCallback(
    (next: string) => {
      if (isDisabled || isReadOnly) return;
      if (!isControlled) {
        setUncontrolledValue(next);
      }
      onChange?.(next);
    },
    [isControlled, isDisabled, isReadOnly, onChange],
  );

  const submit = useCallback(() => {
    if (isDisabled) return;
    onSubmit?.(currentValue);
  }, [currentValue, isDisabled, onSubmit]);

  const clear = useCallback(() => {
    if (isDisabled || isReadOnly) return;
    if (!isControlled) {
      setUncontrolledValue("");
    }
    onChange?.("");
    onClear?.();
    inputRef.current?.focus();
  }, [isControlled, isDisabled, isReadOnly, onChange, onClear]);

  const contextValue = useMemo(
    () => ({
      inputId,
      inputRef,
      name,
      value: currentValue,
      variant,
      size,
      fullWidth,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
      setValue,
      submit,
      clear,
    }),
    [
      inputId,
      name,
      currentValue,
      variant,
      size,
      fullWidth,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
      setValue,
      submit,
      clear,
    ],
  );

  return (
    <SearchFieldContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="search-field"
        data-variant={variant}
        data-full-width={fullWidth ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={isInvalid ? "true" : undefined}
        data-required={isRequired ? "true" : undefined}
        data-empty={currentValue.length === 0 ? "true" : undefined}
        className={cn(
          "nd-search-field",
          fullWidth && "nd-search-field--full-width",
          isDisabled && "nd-search-field--disabled",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </SearchFieldContext.Provider>
  );
}

SearchFieldRoot.displayName = "NextDesign.SearchField";

/**
 * Compound SearchField component following HeroUI v3 anatomy
 * (SearchField.Group, SearchField.SearchIcon, SearchField.Input, SearchField.ClearButton)
 * and Next Design System tokens.
 */
export const SearchField = Object.assign(SearchFieldRoot, {
  Group: SearchFieldGroup,
  SearchIcon: SearchFieldSearchIcon,
  Input: SearchFieldInput,
  ClearButton: SearchFieldClearButton,
});

export {
  SearchFieldClearButton,
  SearchFieldGroup,
  SearchFieldInput,
  SearchFieldSearchIcon,
};
