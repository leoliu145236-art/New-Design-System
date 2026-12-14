import {
  useCallback,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  CheckboxGroupContext,
  useCheckboxGroupContext,
  type CheckboxGroupOrientation,
} from "./CheckboxGroupContext";
import { useTextFieldContext } from "../Input/TextFieldContext";
import { useDateFieldContext } from "../DateField/DateFieldContext";
import { useDateRangePickerContext } from "../DateRangePicker/DateRangePickerContext";
import { useTimeFieldContext } from "../TimeField/TimeFieldContext";
import { getFormFieldError, useFormContext } from "../Form/FormContext";
import { useNumberFieldContext } from "../NumberField/NumberFieldContext";
import { useRadioGroupContext } from "../RadioGroup/RadioGroupContext";
import { useSearchFieldContext } from "../SearchField/SearchFieldContext";
import "./CheckboxGroup.css";

export type { CheckboxGroupOrientation } from "./CheckboxGroupContext";

export interface CheckboxGroupRenderProps {
  /** Currently selected values. */
  value: string[];
  /** Whether the checkbox group is disabled. */
  isDisabled: boolean;
  /** Whether the checkbox group is read-only. */
  isReadOnly: boolean;
  /** Whether the checkbox group is in an invalid state. */
  isInvalid: boolean;
  /** Whether user selection is required. */
  isRequired: boolean;
}

export interface CheckboxGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "className" | "onChange"> {
  /** Controlled selected values. */
  value?: string[];
  /** Default selected values (uncontrolled). */
  defaultValue?: string[];
  /** Handler called when selection changes. */
  onChange?: (value: string[]) => void;
  /** Alias handler called when selection changes. */
  onValueChange?: (value: string[]) => void;
  /** Layout direction of the checkbox group items. */
  orientation?: CheckboxGroupOrientation;
  /** Whether the checkbox group is disabled. */
  isDisabled?: boolean;
  /** Whether the checkbox group is read-only. */
  isReadOnly?: boolean;
  /** Whether the checkbox group is in an invalid state. */
  isInvalid?: boolean;
  /** Whether user selection is required before form submission. */
  isRequired?: boolean;
  /** HTML name attribute applied to child checkboxes. */
  name?: string;
  /** Custom CSS classes or render function receiving group state. */
  className?: string | ((values: CheckboxGroupRenderProps) => string);
  /** CheckboxGroup content (Label, Description, Checkbox items, FieldError) or render prop. */
  children?: ReactNode | ((values: CheckboxGroupRenderProps) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface DescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

export interface FieldErrorProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

/**
 * Supplementary helper text used inside CheckboxGroup or Checkbox.
 */
export function Description({
  className,
  children,
  ref,
  ...rest
}: DescriptionProps) {
  return (
    <p
      ref={ref}
      data-slot="description"
      className={cn("nd-description", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

Description.displayName = "NextDesign.Description";

/**
 * Validation error message rendered when its parent group is invalid (or standalone).
 */
export function FieldError({
  className,
  children,
  ref,
  ...rest
}: FieldErrorProps) {
  const form = useFormContext();
  const checkboxGroup = useCheckboxGroupContext();
  const dateField = useDateFieldContext();
  const dateRangePicker = useDateRangePickerContext();
  const timeField = useTimeFieldContext();
  const textField = useTextFieldContext();
  const numberField = useNumberFieldContext();
  const radioGroup = useRadioGroupContext();
  const searchField = useSearchFieldContext();

  const fieldName =
    textField?.name ??
    dateField?.name ??
    dateRangePicker?.name ??
    timeField?.name ??
    checkboxGroup?.name ??
    radioGroup?.name;
  const formError = getFormFieldError(form?.validationErrors, fieldName);

  if (checkboxGroup && !checkboxGroup.isInvalid && !formError) {
    return null;
  }

  if (dateField && !dateField.isInvalid && !formError) {
    return null;
  }

  if (dateRangePicker && !dateRangePicker.isInvalid && !formError) {
    return null;
  }

  if (timeField && !timeField.isInvalid && !formError) {
    return null;
  }

  if (textField && !textField.isInvalid && !formError) {
    return null;
  }

  if (numberField && !numberField.isInvalid) {
    return null;
  }

  if (radioGroup && !radioGroup.isInvalid && !formError) {
    return null;
  }

  if (searchField && !searchField.isInvalid) {
    return null;
  }

  const content = children ?? formError;
  if (content === null || content === undefined || content === false || content === "") {
    return null;
  }

  return (
    <p
      ref={ref}
      role="alert"
      data-slot="field-error"
      className={cn("nd-field-error", className)}
      {...rest}
    >
      {content}
    </p>
  );
}

FieldError.displayName = "NextDesign.FieldError";

/**
 * Compound CheckboxGroup component managing multi-selection state, orientation,
 * validation, and context propagation to child Checkbox, Label, Description, and FieldError.
 */
export function CheckboxGroup({
  value: controlledValue,
  defaultValue = [],
  onChange,
  onValueChange,
  orientation = "vertical",
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  name,
  className,
  children,
  ref,
  ...rest
}: CheckboxGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<string[]>(defaultValue);

  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : uncontrolledValue;

  const toggleValue = useCallback(
    (itemValue: string) => {
      const next = currentValue.includes(itemValue)
        ? currentValue.filter((v) => v !== itemValue)
        : [...currentValue, itemValue];

      if (!isControlled) {
        setUncontrolledValue(next);
      }
      onChange?.(next);
      onValueChange?.(next);
    },
    [currentValue, isControlled, onChange, onValueChange],
  );

  const renderProps = useMemo<CheckboxGroupRenderProps>(
    () => ({
      value: currentValue,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
    }),
    [currentValue, isDisabled, isReadOnly, isInvalid, isRequired],
  );

  const contextValue = useMemo(
    () => ({
      value: currentValue,
      toggleValue,
      name,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
    }),
    [currentValue, toggleValue, name, isDisabled, isReadOnly, isInvalid, isRequired],
  );

  const resolvedClassName =
    typeof className === "function" ? className(renderProps) : className;

  return (
    <CheckboxGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="group"
        aria-disabled={isDisabled || undefined}
        aria-invalid={isInvalid || undefined}
        aria-readonly={isReadOnly || undefined}
        aria-required={isRequired || undefined}
        data-slot="checkbox-group"
        data-orientation={orientation}
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={isInvalid ? "true" : undefined}
        data-required={isRequired ? "true" : undefined}
        className={cn(
          "nd-checkbox-group",
          `nd-checkbox-group--${orientation}`,
          isDisabled && "nd-checkbox-group--disabled",
          isInvalid && "nd-checkbox-group--invalid",
          resolvedClassName,
        )}
        {...rest}
      >
        {typeof children === "function" ? children(renderProps) : children}
      </div>
    </CheckboxGroupContext.Provider>
  );
}

CheckboxGroup.displayName = "NextDesign.CheckboxGroup";
