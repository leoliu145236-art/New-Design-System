import type { HTMLAttributes, LabelHTMLAttributes, ReactNode, Ref } from "react";
import { useCheckboxGroupContext } from "../CheckboxGroup/CheckboxGroupContext";
import { useDateFieldContext } from "../DateField/DateFieldContext";
import { useDateRangePickerContext } from "../DateRangePicker/DateRangePickerContext";
import { useTimeFieldContext } from "../TimeField/TimeFieldContext";
import { useTextFieldContext } from "../Input/TextFieldContext";
import { useNumberFieldContext } from "../NumberField/NumberFieldContext";
import { useRadioGroupContext } from "../RadioGroup/RadioGroupContext";
import { useSearchFieldContext } from "../SearchField/SearchFieldContext";
import { cn } from "../../utils/cn";
import "./Label.css";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** The id of the form control element associated with this label. */
  htmlFor?: string;
  /** Whether to display a required indicator asterisk. */
  isRequired?: boolean;
  /** Whether the label is in a disabled state. */
  isDisabled?: boolean;
  /** Whether the label is in an invalid state. */
  isInvalid?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLLabelElement>;
}

/**
 * Accessible form label component following HeroUI v3 API and Next Design System tokens.
 */
export function Label({
  htmlFor,
  isRequired,
  isDisabled,
  isInvalid,
  className,
  children,
  ref,
  ...rest
}: LabelProps) {
  const checkboxGroup = useCheckboxGroupContext();
  const dateField = useDateFieldContext();
  const dateRangePicker = useDateRangePickerContext();
  const timeField = useTimeFieldContext();
  const textField = useTextFieldContext();
  const numberField = useNumberFieldContext();
  const radioGroup = useRadioGroupContext();
  const searchField = useSearchFieldContext();

  const resolvedHtmlFor =
    htmlFor ?? textField?.inputId ?? numberField?.inputId ?? searchField?.inputId;
  const resolvedRequired = Boolean(
    isRequired ??
      (checkboxGroup?.isRequired ||
        dateField?.isRequired ||
        dateRangePicker?.isRequired ||
        timeField?.isRequired ||
        textField?.isRequired ||
        numberField?.isRequired ||
        radioGroup?.isRequired ||
        searchField?.isRequired),
  );
  const resolvedDisabled = Boolean(
    isDisabled ??
      (checkboxGroup?.isDisabled ||
        dateField?.isDisabled ||
        dateRangePicker?.isDisabled ||
        timeField?.isDisabled ||
        textField?.isDisabled ||
        numberField?.isDisabled ||
        radioGroup?.isDisabled ||
        searchField?.isDisabled),
  );
  const resolvedInvalid = Boolean(
    isInvalid ??
      (checkboxGroup?.isInvalid ||
        dateField?.isInvalid ||
        dateRangePicker?.isInvalid ||
        timeField?.isInvalid ||
        textField?.isInvalid ||
        numberField?.isInvalid ||
        radioGroup?.isInvalid ||
        searchField?.isInvalid),
  );

  const classes = cn(
    "nd-label",
    resolvedRequired && "nd-label--required",
    resolvedDisabled && "nd-label--disabled",
    resolvedInvalid && "nd-label--invalid",
    className,
  );

  const dataAttrs = {
    "data-slot": "label",
    "data-required": resolvedRequired ? "true" : undefined,
    "data-disabled": resolvedDisabled ? "true" : undefined,
    "data-invalid": resolvedInvalid ? "true" : undefined,
  };

  const content = (
    <>
      {children}
      {resolvedRequired && (
        <span className="nd-label__required" aria-hidden="true">
          *
        </span>
      )}
    </>
  );

  if (!resolvedHtmlFor && (checkboxGroup || radioGroup || dateField || dateRangePicker || timeField)) {
    return (
      <span
        {...dataAttrs}
        className={classes}
        {...(rest as HTMLAttributes<HTMLSpanElement>)}
      >
        {content}
      </span>
    );
  }

  return (
    <label
      ref={ref}
      htmlFor={resolvedHtmlFor}
      {...dataAttrs}
      className={classes}
      {...rest}
    >
      {content}
    </label>
  );
}

Label.displayName = "NextDesign.Label";
