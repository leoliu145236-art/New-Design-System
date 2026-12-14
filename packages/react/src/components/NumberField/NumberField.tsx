import {
  useCallback,
  useEffect,
  useId,
  useMemo,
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
  NumberFieldContext,
  useNumberFieldContext,
  type NumberFieldVariant,
} from "./NumberFieldContext";
import "./NumberField.css";

export type { NumberFieldVariant } from "./NumberFieldContext";

export interface NumberFieldProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Controlled numeric value. */
  value?: number;
  /** Default numeric value (uncontrolled). */
  defaultValue?: number;
  /** Handler called when the numeric value changes. */
  onChange?: (value: number) => void;
  /** Minimum allowed value. */
  minValue?: number;
  /** Maximum allowed value. */
  maxValue?: number;
  /** Step increment/decrement amount. */
  step?: number;
  /** Intl.NumberFormat options for formatting displayed value. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Visual variant of the number field. */
  variant?: NumberFieldVariant;
  /** Whether the number field fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether the number field is disabled. */
  isDisabled?: boolean;
  /** Whether the number field is read-only. */
  isReadOnly?: boolean;
  /** Whether the number field is in an invalid state. */
  isInvalid?: boolean;
  /** Whether input is required for form submission. */
  isRequired?: boolean;
  /** Native form input name attribute. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface NumberFieldGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface NumberFieldInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> {
  ref?: Ref<HTMLInputElement>;
}

export interface NumberFieldButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

function getStepPrecision(step: number): number {
  const str = String(step);
  const dot = str.indexOf(".");
  return dot === -1 ? 0 : str.length - dot - 1;
}

function clampAndRound(
  val: number,
  minValue?: number,
  maxValue?: number,
  step = 1,
): number {
  let result = val;
  if (minValue !== undefined && result < minValue) {
    result = minValue;
  }
  if (maxValue !== undefined && result > maxValue) {
    result = maxValue;
  }
  const precision = getStepPrecision(step);
  if (precision > 0) {
    result = Number(result.toFixed(precision));
  }
  return result;
}

function formatNumericValue(
  val: number,
  formatOptions?: Intl.NumberFormatOptions,
): string {
  if (Number.isNaN(val)) return "";
  try {
    return new Intl.NumberFormat(undefined, formatOptions).format(val);
  } catch {
    return String(val);
  }
}

function parseNumericText(
  text: string,
  formatOptions?: Intl.NumberFormatOptions,
): number {
  const trimmed = text.trim();
  if (trimmed === "") return Number.NaN;
  const cleaned = trimmed.replace(/[^0-9eE.+-]/g, "");
  if (cleaned === "" || cleaned === "-" || cleaned === "+") return Number.NaN;
  const parsed = Number(cleaned);
  if (Number.isNaN(parsed)) return Number.NaN;
  if (formatOptions?.style === "percent") {
    return parsed / 100;
  }
  return parsed;
}

function MinusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8H12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 3.5V12.5M3.5 8H12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NumberFieldGroup({
  className,
  children,
  ref,
  ...rest
}: NumberFieldGroupProps) {
  const ctx = useNumberFieldContext();

  return (
    <div
      ref={ref}
      data-slot="number-field-group"
      data-variant={ctx?.variant}
      data-full-width={ctx?.fullWidth ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      className={cn(
        "nd-number-field__group",
        ctx && `nd-number-field__group--${ctx.variant}`,
        ctx?.fullWidth && "nd-number-field__group--full-width",
        ctx?.isInvalid && "nd-number-field__group--invalid",
        ctx?.isDisabled && "nd-number-field__group--disabled",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

NumberFieldGroup.displayName = "NextDesign.NumberField.Group";

function NumberFieldInput({
  className,
  placeholder,
  onKeyDown,
  onFocus,
  onBlur,
  ref,
  ...rest
}: NumberFieldInputProps) {
  const ctx = useNumberFieldContext();

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (!ctx || ctx.isDisabled || ctx.isReadOnly) return;
    if (event.key === "ArrowUp") {
      event.preventDefault();
      ctx.increment();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      ctx.decrement();
    } else if (event.key === "Enter") {
      ctx.commitInputValue();
    }
  };

  return (
    <input
      ref={ref}
      id={ctx?.inputId}
      name={ctx?.name}
      type="text"
      inputMode="decimal"
      role="spinbutton"
      placeholder={placeholder}
      value={ctx?.inputValue ?? ""}
      disabled={ctx?.isDisabled}
      readOnly={ctx?.isReadOnly}
      required={ctx?.isRequired}
      aria-valuenow={ctx && !Number.isNaN(ctx.value) ? ctx.value : undefined}
      aria-valuemin={ctx?.minValue}
      aria-valuemax={ctx?.maxValue}
      aria-invalid={ctx?.isInvalid || undefined}
      aria-disabled={ctx?.isDisabled || undefined}
      aria-readonly={ctx?.isReadOnly || undefined}
      aria-required={ctx?.isRequired || undefined}
      data-slot="number-field-input"
      className={cn("nd-number-field__input", className)}
      onChange={(event) => ctx?.setInputValue(event.target.value)}
      onKeyDown={handleKeyDown}
      onFocus={(event) => {
        ctx?.onFocusInput();
        onFocus?.(event);
      }}
      onBlur={(event) => {
        ctx?.onBlurInput();
        onBlur?.(event);
      }}
      {...rest}
    />
  );
}

NumberFieldInput.displayName = "NextDesign.NumberField.Input";

function NumberFieldDecrementButton({
  className,
  children,
  disabled,
  "aria-label": ariaLabel = "减少",
  onClick,
  ref,
  ...rest
}: NumberFieldButtonProps) {
  const ctx = useNumberFieldContext();
  const resolvedDisabled = Boolean(disabled || !ctx?.canDecrement);

  return (
    <button
      ref={ref}
      type="button"
      tabIndex={-1}
      disabled={resolvedDisabled}
      aria-label={ariaLabel}
      data-slot="number-field-decrement-button"
      className={cn(
        "nd-number-field__button",
        "nd-number-field__button--decrement",
        className,
      )}
      onClick={(event) => {
        ctx?.decrement();
        onClick?.(event);
      }}
      {...rest}
    >
      {children ?? <MinusIcon />}
    </button>
  );
}

NumberFieldDecrementButton.displayName = "NextDesign.NumberField.DecrementButton";

function NumberFieldIncrementButton({
  className,
  children,
  disabled,
  "aria-label": ariaLabel = "增加",
  onClick,
  ref,
  ...rest
}: NumberFieldButtonProps) {
  const ctx = useNumberFieldContext();
  const resolvedDisabled = Boolean(disabled || !ctx?.canIncrement);

  return (
    <button
      ref={ref}
      type="button"
      tabIndex={-1}
      disabled={resolvedDisabled}
      aria-label={ariaLabel}
      data-slot="number-field-increment-button"
      className={cn(
        "nd-number-field__button",
        "nd-number-field__button--increment",
        className,
      )}
      onClick={(event) => {
        ctx?.increment();
        onClick?.(event);
      }}
      {...rest}
    >
      {children ?? <PlusIcon />}
    </button>
  );
}

NumberFieldIncrementButton.displayName = "NextDesign.NumberField.IncrementButton";

function NumberFieldRoot({
  value: controlledValue,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  step = 1,
  formatOptions,
  variant = "primary",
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
}: NumberFieldProps) {
  const inputId = useId();
  const isControlled = controlledValue !== undefined;

  const [uncontrolledValue, setUncontrolledValue] = useState<number>(() =>
    defaultValue !== undefined ? defaultValue : Number.NaN,
  );
  const currentValue = isControlled ? controlledValue : uncontrolledValue;

  const [isFocused, setIsFocused] = useState(false);
  const [draftText, setDraftText] = useState<string>(() =>
    formatNumericValue(currentValue, formatOptions),
  );

  useEffect(() => {
    if (!isFocused) {
      setDraftText(formatNumericValue(currentValue, formatOptions));
    }
  }, [currentValue, formatOptions, isFocused]);

  const updateValue = useCallback(
    (nextVal: number) => {
      if (!isControlled) {
        setUncontrolledValue(nextVal);
      }
      onChange?.(nextVal);
    },
    [isControlled, onChange],
  );

  const commitInputValue = useCallback(() => {
    if (isDisabled || isReadOnly) return;
    const parsed = parseNumericText(draftText, formatOptions);
    if (Number.isNaN(parsed)) {
      if (draftText.trim() === "") {
        updateValue(Number.NaN);
        setDraftText("");
      } else {
        setDraftText(formatNumericValue(currentValue, formatOptions));
      }
      return;
    }
    const clamped = clampAndRound(parsed, minValue, maxValue, step);
    updateValue(clamped);
    setDraftText(formatNumericValue(clamped, formatOptions));
  }, [
    currentValue,
    draftText,
    formatOptions,
    isDisabled,
    isReadOnly,
    maxValue,
    minValue,
    step,
    updateValue,
  ]);

  const increment = useCallback(() => {
    if (isDisabled || isReadOnly) return;
    const base = Number.isNaN(currentValue) ? (minValue ?? 0) : currentValue + step;
    const nextVal = clampAndRound(base, minValue, maxValue, step);
    updateValue(nextVal);
    setDraftText(formatNumericValue(nextVal, formatOptions));
  }, [
    currentValue,
    formatOptions,
    isDisabled,
    isReadOnly,
    maxValue,
    minValue,
    step,
    updateValue,
  ]);

  const decrement = useCallback(() => {
    if (isDisabled || isReadOnly) return;
    const base = Number.isNaN(currentValue) ? (maxValue ?? 0) : currentValue - step;
    const nextVal = clampAndRound(base, minValue, maxValue, step);
    updateValue(nextVal);
    setDraftText(formatNumericValue(nextVal, formatOptions));
  }, [
    currentValue,
    formatOptions,
    isDisabled,
    isReadOnly,
    maxValue,
    minValue,
    step,
    updateValue,
  ]);

  const onFocusInput = useCallback(() => {
    setIsFocused(true);
    if (!Number.isNaN(currentValue)) {
      if (formatOptions?.style === "percent") {
        const pctPrecision = Math.max(0, getStepPrecision(step) - 2);
        setDraftText(String(Number((currentValue * 100).toFixed(pctPrecision))));
      } else {
        setDraftText(String(currentValue));
      }
    }
  }, [currentValue, formatOptions?.style, step]);

  const onBlurInput = useCallback(() => {
    setIsFocused(false);
    commitInputValue();
  }, [commitInputValue]);

  const canDecrement =
    !isDisabled &&
    !isReadOnly &&
    (minValue === undefined || Number.isNaN(currentValue) || currentValue > minValue);

  const canIncrement =
    !isDisabled &&
    !isReadOnly &&
    (maxValue === undefined || Number.isNaN(currentValue) || currentValue < maxValue);

  const contextValue = useMemo(
    () => ({
      inputId,
      name,
      value: currentValue,
      inputValue: draftText,
      minValue,
      maxValue,
      step,
      variant,
      fullWidth,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
      canDecrement,
      canIncrement,
      setInputValue: setDraftText,
      commitInputValue,
      increment,
      decrement,
      onFocusInput,
      onBlurInput,
    }),
    [
      inputId,
      name,
      currentValue,
      draftText,
      minValue,
      maxValue,
      step,
      variant,
      fullWidth,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
      canDecrement,
      canIncrement,
      commitInputValue,
      increment,
      decrement,
      onFocusInput,
      onBlurInput,
    ],
  );

  return (
    <NumberFieldContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="number-field"
        data-variant={variant}
        data-full-width={fullWidth ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={isInvalid ? "true" : undefined}
        data-required={isRequired ? "true" : undefined}
        className={cn(
          "nd-number-field",
          fullWidth && "nd-number-field--full-width",
          isDisabled && "nd-number-field--disabled",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </NumberFieldContext.Provider>
  );
}

NumberFieldRoot.displayName = "NextDesign.NumberField";

/**
 * Compound NumberField component following HeroUI v3 anatomy
 * (NumberField.Group, NumberField.Input, NumberField.DecrementButton, NumberField.IncrementButton)
 * and Next Design System tokens.
 */
export const NumberField = Object.assign(NumberFieldRoot, {
  Group: NumberFieldGroup,
  Input: NumberFieldInput,
  DecrementButton: NumberFieldDecrementButton,
  IncrementButton: NumberFieldIncrementButton,
});

export {
  NumberFieldDecrementButton,
  NumberFieldGroup,
  NumberFieldIncrementButton,
  NumberFieldInput,
};
