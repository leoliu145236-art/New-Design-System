import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import "./InputOTP.css";

export type InputOTPVariant = "primary";
export type InputOTPSize = "sm" | "md" | "lg";

export const REGEXP_ONLY_DIGITS = "^[0-9]*$";
export const REGEXP_ONLY_CHARS = "^[a-zA-Z]*$";
export const REGEXP_ONLY_DIGITS_AND_CHARS = "^[a-zA-Z0-9]*$";

interface InputOTPContextValue {
  value: string;
  maxLength: number;
  activeIndex: number;
  isFocused: boolean;
  variant: InputOTPVariant;
  size: InputOTPSize;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  focusAt: (index: number) => void;
}

const InputOTPContext = createContext<InputOTPContextValue | null>(null);

function useInputOTPContext() {
  return useContext(InputOTPContext);
}

export interface InputOTPProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Total number of character slots in the OTP sequence. */
  maxLength: number;
  /** Controlled OTP string value. */
  value?: string;
  /** Default OTP string value (uncontrolled). */
  defaultValue?: string;
  /** Called whenever the OTP value changes. */
  onChange?: (value: string) => void;
  /** Called automatically when all slots are filled. */
  onComplete?: (value: string) => void;
  /** Regular expression pattern restricting allowed input characters. */
  pattern?: string | RegExp;
  /** Visual variant of the OTP slots. */
  variant?: InputOTPVariant;
  /** Size preset mapped to control-height tokens. */
  size?: InputOTPSize;
  /** Whether the OTP input is disabled. */
  isDisabled?: boolean;
  /** Whether the OTP input is read-only. */
  isReadOnly?: boolean;
  /** Whether the OTP input is in an invalid state. */
  isInvalid?: boolean;
  /** Whether the OTP input is required for form submission. */
  isRequired?: boolean;
  /** Native form input name attribute. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface InputOTPGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface InputOTPSlotProps extends HTMLAttributes<HTMLDivElement> {
  /** Zero-based position index of this slot in the OTP sequence. */
  index: number;
  ref?: Ref<HTMLDivElement>;
}

export interface InputOTPSeparatorProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function matchesPattern(value: string, pattern?: string | RegExp): boolean {
  if (!pattern || value.length === 0) return true;
  const regex = typeof pattern === "string" ? new RegExp(pattern) : pattern;
  return regex.test(value);
}

function InputOTPGroup({
  className,
  children,
  ref,
  ...rest
}: InputOTPGroupProps) {
  return (
    <div
      ref={ref}
      data-slot="input-otp-group"
      className={cn("nd-input-otp__group", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

InputOTPGroup.displayName = "NextDesign.InputOTP.Group";

function InputOTPSlot({ index, className, ref, ...rest }: InputOTPSlotProps) {
  const ctx = useInputOTPContext();
  const char = ctx?.value[index] ?? "";
  const isActive = Boolean(ctx?.isFocused && ctx.activeIndex === index);
  const showCaret = isActive && char === "" && !ctx?.isReadOnly && !ctx?.isDisabled;

  return (
    <div
      ref={ref}
      data-slot="input-otp-slot"
      data-index={index}
      data-active={isActive ? "true" : undefined}
      data-filled={char !== "" ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-readonly={ctx?.isReadOnly ? "true" : undefined}
      className={cn(
        "nd-input-otp__slot",
        ctx && `nd-input-otp__slot--${ctx.variant}`,
        ctx && `nd-input-otp__slot--${ctx.size}`,
        isActive && "nd-input-otp__slot--active",
        ctx?.isInvalid && "nd-input-otp__slot--invalid",
        ctx?.isReadOnly && "nd-input-otp__slot--readonly",
        className,
      )}
      onMouseDown={(event) => {
        event.preventDefault();
        ctx?.focusAt(index);
      }}
      {...rest}
    >
      {char}
      {showCaret && <span className="nd-input-otp__caret" aria-hidden="true" />}
    </div>
  );
}

InputOTPSlot.displayName = "NextDesign.InputOTP.Slot";

function InputOTPSeparator({
  className,
  children,
  ref,
  ...rest
}: InputOTPSeparatorProps) {
  return (
    <div
      ref={ref}
      role="separator"
      aria-hidden="true"
      data-slot="input-otp-separator"
      className={cn("nd-input-otp__separator", className)}
      {...rest}
    >
      {children ?? <span className="nd-input-otp__separator-dash" />}
    </div>
  );
}

InputOTPSeparator.displayName = "NextDesign.InputOTP.Separator";

function InputOTPRoot({
  maxLength,
  value: controlledValue,
  defaultValue = "",
  onChange,
  onComplete,
  pattern,
  variant = "primary",
  size = "md",
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  name,
  id,
  "aria-label": ariaLabel = "一次性密码输入",
  className,
  children,
  ref,
  ...rest
}: InputOTPProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(
    () => defaultValue.slice(0, maxLength),
  );
  const [isFocused, setIsFocused] = useState(false);
  const [selectionIndex, setSelectionIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = controlledValue !== undefined;
  const currentValue = (isControlled ? controlledValue : uncontrolledValue).slice(
    0,
    maxLength,
  );

  const activeIndex = Math.min(
    Math.max(selectionIndex, 0),
    Math.min(currentValue.length, maxLength - 1),
  );

  const focusAt = useCallback(
    (index: number) => {
      if (isDisabled) return;
      const input = inputRef.current;
      if (!input) return;
      input.focus();
      const targetPos = Math.min(index, currentValue.length);
      input.setSelectionRange(targetPos, targetPos);
      setSelectionIndex(Math.min(targetPos, maxLength - 1));
    },
    [currentValue.length, isDisabled, maxLength],
  );

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (isDisabled || isReadOnly) return;
    const raw = event.target.value.slice(0, maxLength);
    if (!matchesPattern(raw, pattern)) {
      return;
    }

    if (!isControlled) {
      setUncontrolledValue(raw);
    }

    const nextActive = Math.min(raw.length, maxLength - 1);
    setSelectionIndex(nextActive);
    onChange?.(raw);

    if (raw.length === maxLength && raw !== currentValue) {
      onComplete?.(raw);
    }
  };

  const syncSelection = () => {
    const input = inputRef.current;
    if (!input) return;
    const start = input.selectionStart ?? currentValue.length;
    setSelectionIndex(Math.min(start, maxLength - 1));
  };

  const contextValue = useMemo<InputOTPContextValue>(
    () => ({
      value: currentValue,
      maxLength,
      activeIndex,
      isFocused,
      variant,
      size,
      isDisabled,
      isReadOnly,
      isInvalid,
      focusAt,
    }),
    [
      currentValue,
      maxLength,
      activeIndex,
      isFocused,
      variant,
      size,
      isDisabled,
      isReadOnly,
      isInvalid,
      focusAt,
    ],
  );

  const isNumericOnly =
    pattern === REGEXP_ONLY_DIGITS ||
    (pattern instanceof RegExp && pattern.source === "^[0-9]*$");

  return (
    <InputOTPContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="input-otp"
        data-variant={variant}
        data-size={size}
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={isInvalid ? "true" : undefined}
        data-required={isRequired ? "true" : undefined}
        className={cn(
          "nd-input-otp",
          `nd-input-otp--${variant}`,
          isDisabled && "nd-input-otp--disabled",
          className,
        )}
        {...rest}
      >
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          inputMode={isNumericOnly ? "numeric" : "text"}
          autoComplete="one-time-code"
          maxLength={maxLength}
          value={currentValue}
          disabled={isDisabled}
          readOnly={isReadOnly}
          required={isRequired}
          aria-label={ariaLabel}
          aria-invalid={isInvalid || undefined}
          aria-disabled={isDisabled || undefined}
          aria-readonly={isReadOnly || undefined}
          aria-required={isRequired || undefined}
          className="nd-input-otp__native"
          onChange={handleInputChange}
          onFocus={() => {
            setIsFocused(true);
            syncSelection();
          }}
          onBlur={() => setIsFocused(false)}
          onKeyUp={syncSelection}
          onSelect={syncSelection}
        />
        {children}
      </div>
    </InputOTPContext.Provider>
  );
}

InputOTPRoot.displayName = "NextDesign.InputOTP";

/**
 * Compound InputOTP component following HeroUI v3 anatomy
 * (InputOTP.Group, InputOTP.Slot, InputOTP.Separator) and Next Design System tokens.
 */
export const InputOTP = Object.assign(InputOTPRoot, {
  Group: InputOTPGroup,
  Slot: InputOTPSlot,
  Separator: InputOTPSeparator,
});

export { InputOTPGroup, InputOTPSeparator, InputOTPSlot };
