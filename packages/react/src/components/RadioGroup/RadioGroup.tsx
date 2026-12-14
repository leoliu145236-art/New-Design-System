import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  RadioGroupContext,
  useRadioGroupContext,
  type RadioGroupOrientation,
  type RadioGroupVariant,
} from "./RadioGroupContext";
import "./RadioGroup.css";

export type {
  RadioGroupOrientation,
  RadioGroupVariant,
} from "./RadioGroupContext";

export interface RadioIndicatorRenderProps {
  /** Whether this radio option is currently selected. */
  isSelected: boolean;
}

interface RadioItemContextValue {
  variant: RadioGroupVariant;
  isSelected: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
}

const RadioItemContext = createContext<RadioItemContextValue | null>(null);

function useRadioItemContext() {
  return useContext(RadioItemContext);
}

export interface RadioGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Controlled selected value. */
  value?: string;
  /** Default selected value (uncontrolled). */
  defaultValue?: string;
  /** Handler called when the selected value changes. */
  onChange?: (value: string) => void;
  /** Layout orientation of the radio items. */
  orientation?: RadioGroupOrientation;
  /** Visual variant of the radio group. */
  variant?: RadioGroupVariant;
  /** Whether all radio items in the group are disabled. */
  isDisabled?: boolean;
  /** Whether the radio group is read-only. */
  isReadOnly?: boolean;
  /** Whether the radio group is in an invalid state. */
  isInvalid?: boolean;
  /** Whether a selection is required for form submission. */
  isRequired?: boolean;
  /** HTML name attribute shared across radio inputs in this group. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface RadioProps extends HTMLAttributes<HTMLLabelElement> {
  /** Unique value represented by this radio option. */
  value: string;
  /** Disables this specific radio option. */
  isDisabled?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLLabelElement>;
}

export interface RadioControlProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface RadioIndicatorProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  children?: ReactNode | ((values: RadioIndicatorRenderProps) => ReactNode);
  ref?: Ref<HTMLSpanElement>;
}

export interface RadioContentProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function RadioControl({ className, children, ref, ...rest }: RadioControlProps) {
  const ctx = useRadioItemContext();

  return (
    <span
      ref={ref}
      data-slot="radio-control"
      data-selected={ctx?.isSelected ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      className={cn("nd-radio__control", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

RadioControl.displayName = "NextDesign.Radio.Control";

function RadioIndicator({ className, children, ref, ...rest }: RadioIndicatorProps) {
  const ctx = useRadioItemContext();
  const isSelected = Boolean(ctx?.isSelected);

  let content: ReactNode = null;
  if (typeof children === "function") {
    content = children({ isSelected });
  } else if (children !== undefined) {
    content = isSelected ? children : null;
  } else if (isSelected) {
    content = <span className="nd-radio__dot" />;
  }

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="radio-indicator"
      data-selected={isSelected ? "true" : undefined}
      className={cn("nd-radio__indicator", className)}
      {...rest}
    >
      {content}
    </span>
  );
}

RadioIndicator.displayName = "NextDesign.Radio.Indicator";

function RadioContent({ className, children, ref, ...rest }: RadioContentProps) {
  return (
    <span
      ref={ref}
      data-slot="radio-content"
      className={cn("nd-radio__content", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

RadioContent.displayName = "NextDesign.Radio.Content";

function RadioRoot({
  value,
  isDisabled,
  id,
  className,
  children,
  ref,
  ...rest
}: RadioProps) {
  const group = useRadioGroupContext();

  const variant = group?.variant ?? "primary";
  const isSelected = group?.value === value;
  const resolvedDisabled = Boolean(isDisabled ?? group?.isDisabled ?? false);
  const resolvedReadOnly = Boolean(group?.isReadOnly ?? false);
  const resolvedInvalid = Boolean(group?.isInvalid ?? false);
  const resolvedRequired = Boolean(group?.isRequired ?? false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (resolvedDisabled || resolvedReadOnly) {
      event.preventDefault();
      return;
    }
    group?.selectValue(value);
  };

  const itemContextValue = useMemo<RadioItemContextValue>(
    () => ({
      variant,
      isSelected,
      isDisabled: resolvedDisabled,
      isInvalid: resolvedInvalid,
      isReadOnly: resolvedReadOnly,
    }),
    [variant, isSelected, resolvedDisabled, resolvedInvalid, resolvedReadOnly],
  );

  return (
    <RadioItemContext.Provider value={itemContextValue}>
      <label
        ref={ref}
        data-slot="radio"
        data-variant={variant}
        data-selected={isSelected ? "true" : undefined}
        data-invalid={resolvedInvalid ? "true" : undefined}
        data-disabled={resolvedDisabled ? "true" : undefined}
        data-readonly={resolvedReadOnly ? "true" : undefined}
        className={cn(
          "nd-radio",
          `nd-radio--${variant}`,
          resolvedInvalid && "nd-radio--invalid",
          resolvedDisabled && "nd-radio--disabled",
          resolvedReadOnly && "nd-radio--readonly",
          className,
        )}
        {...rest}
      >
        <input
          id={id}
          type="radio"
          className="nd-radio__input"
          name={group?.name}
          value={value}
          checked={isSelected}
          disabled={resolvedDisabled}
          readOnly={resolvedReadOnly}
          required={resolvedRequired}
          aria-checked={isSelected}
          aria-invalid={resolvedInvalid || undefined}
          aria-readonly={resolvedReadOnly || undefined}
          onChange={handleChange}
        />
        {children}
      </label>
    </RadioItemContext.Provider>
  );
}

RadioRoot.displayName = "NextDesign.Radio";

/**
 * Compound Radio option component (Radio.Content, Radio.Control, Radio.Indicator).
 */
export const Radio = Object.assign(RadioRoot, {
  Control: RadioControl,
  Indicator: RadioIndicator,
  Content: RadioContent,
});

/**
 * Compound RadioGroup container managing single-selection state, orientation,
 * variant, validation, and context propagation to Radio, Label, Description, and FieldError.
 */
export function RadioGroup({
  value: controlledValue,
  defaultValue,
  onChange,
  orientation = "vertical",
  variant = "primary",
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  name,
  className,
  children,
  ref,
  ...rest
}: RadioGroupProps) {
  const autoName = useId();
  const [uncontrolledValue, setUncontrolledValue] = useState<string | undefined>(
    defaultValue,
  );

  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : uncontrolledValue;

  const selectValue = useCallback(
    (nextVal: string) => {
      if (isDisabled || isReadOnly) return;
      if (!isControlled) {
        setUncontrolledValue(nextVal);
      }
      onChange?.(nextVal);
    },
    [isControlled, isDisabled, isReadOnly, onChange],
  );

  const contextValue = useMemo(
    () => ({
      name: name ?? autoName,
      value: currentValue,
      selectValue,
      variant,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
    }),
    [
      name,
      autoName,
      currentValue,
      selectValue,
      variant,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
    ],
  );

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="radiogroup"
        aria-orientation={orientation}
        aria-disabled={isDisabled || undefined}
        aria-invalid={isInvalid || undefined}
        aria-readonly={isReadOnly || undefined}
        aria-required={isRequired || undefined}
        data-slot="radio-group"
        data-orientation={orientation}
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={isInvalid ? "true" : undefined}
        data-required={isRequired ? "true" : undefined}
        className={cn(
          "nd-radio-group",
          `nd-radio-group--${orientation}`,
          isDisabled && "nd-radio-group--disabled",
          isInvalid && "nd-radio-group--invalid",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

RadioGroup.displayName = "NextDesign.RadioGroup";

export { RadioContent, RadioControl, RadioIndicator };
