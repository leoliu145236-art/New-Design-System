import {
  type ChangeEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
} from "react";
import type { InputVariant } from "../Input/Input";
import { useTextFieldContext } from "../Input/TextFieldContext";
import { cn } from "../../utils/cn";
import "./InputGroup.css";

export interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual variant of the input group container. */
  variant?: InputVariant;
  /** Whether the input group fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether the input group is disabled. */
  isDisabled?: boolean;
  /** Whether the input group is in an invalid state. */
  isInvalid?: boolean;
  /** Whether the input group is required (inherits from parent TextField). */
  isRequired?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface InputGroupPrefixProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface InputGroupSuffixProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface InputGroupInputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
}

export interface InputGroupTextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Optional visual variant alignment. */
  variant?: InputVariant;
  ref?: Ref<HTMLTextAreaElement>;
}

function InputGroupPrefix({
  className,
  children,
  ref,
  ...rest
}: InputGroupPrefixProps) {
  return (
    <span
      ref={ref}
      data-slot="input-group-prefix"
      className={cn("nd-input-group__prefix", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

InputGroupPrefix.displayName = "NextDesign.InputGroup.Prefix";

function InputGroupSuffix({
  className,
  children,
  ref,
  ...rest
}: InputGroupSuffixProps) {
  return (
    <span
      ref={ref}
      data-slot="input-group-suffix"
      className={cn("nd-input-group__suffix", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

InputGroupSuffix.displayName = "NextDesign.InputGroup.Suffix";

function InputGroupInput({
  id,
  name,
  value,
  defaultValue,
  onChange,
  disabled,
  readOnly,
  required,
  "aria-invalid": ariaInvalid,
  className,
  ref,
  ...rest
}: InputGroupInputProps) {
  const field = useTextFieldContext();

  const resolvedId = id ?? field?.inputId;
  const resolvedName = name ?? field?.name;
  const resolvedDisabled = Boolean(disabled ?? field?.isDisabled ?? false);
  const resolvedReadOnly = Boolean(readOnly ?? field?.isReadOnly ?? false);
  const resolvedRequired = Boolean(required ?? field?.isRequired ?? false);
  const resolvedInvalid = Boolean(
    ariaInvalid === true || ariaInvalid === "true" || field?.isInvalid,
  );
  const resolvedValue = value !== undefined ? value : field?.value;
  const resolvedDefaultValue =
    resolvedValue === undefined ? (defaultValue ?? field?.defaultValue) : undefined;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    field?.onChange?.(event.target.value);
  };

  return (
    <input
      ref={ref}
      id={resolvedId}
      name={resolvedName}
      value={resolvedValue}
      defaultValue={resolvedDefaultValue}
      disabled={resolvedDisabled}
      readOnly={resolvedReadOnly}
      required={resolvedRequired}
      aria-invalid={resolvedInvalid || undefined}
      data-slot="input-group-input"
      className={cn("nd-input-group__input", className)}
      onChange={handleChange}
      {...rest}
    />
  );
}

InputGroupInput.displayName = "NextDesign.InputGroup.Input";

function InputGroupTextArea({
  id,
  name,
  value,
  defaultValue,
  onChange,
  disabled,
  readOnly,
  required,
  rows = 3,
  variant,
  "aria-invalid": ariaInvalid,
  className,
  ref,
  ...rest
}: InputGroupTextAreaProps) {
  const field = useTextFieldContext();

  const resolvedId = id ?? field?.inputId;
  const resolvedName = name ?? field?.name;
  const resolvedDisabled = Boolean(disabled ?? field?.isDisabled ?? false);
  const resolvedReadOnly = Boolean(readOnly ?? field?.isReadOnly ?? false);
  const resolvedRequired = Boolean(required ?? field?.isRequired ?? false);
  const resolvedInvalid = Boolean(
    ariaInvalid === true || ariaInvalid === "true" || field?.isInvalid,
  );
  const resolvedValue = value !== undefined ? value : field?.value;
  const resolvedDefaultValue =
    resolvedValue === undefined ? (defaultValue ?? field?.defaultValue) : undefined;

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(event);
    field?.onChange?.(event.target.value);
  };

  return (
    <textarea
      ref={ref}
      id={resolvedId}
      name={resolvedName}
      rows={rows}
      value={resolvedValue}
      defaultValue={resolvedDefaultValue}
      disabled={resolvedDisabled}
      readOnly={resolvedReadOnly}
      required={resolvedRequired}
      aria-invalid={resolvedInvalid || undefined}
      data-slot="input-group-textarea"
      data-variant={variant}
      className={cn("nd-input-group__textarea", className)}
      onChange={handleChange}
      {...rest}
    />
  );
}

InputGroupTextArea.displayName = "NextDesign.InputGroup.TextArea";

function InputGroupRoot({
  variant = "primary",
  fullWidth,
  isDisabled,
  isInvalid,
  isRequired,
  className,
  children,
  ref,
  ...rest
}: InputGroupProps) {
  const field = useTextFieldContext();
  const resolvedFullWidth = Boolean(fullWidth ?? field?.fullWidth ?? false);
  const resolvedDisabled = Boolean(isDisabled ?? field?.isDisabled ?? false);
  const resolvedInvalid = Boolean(isInvalid ?? field?.isInvalid ?? false);
  const resolvedRequired = Boolean(isRequired ?? field?.isRequired ?? false);

  return (
    <div
      ref={ref}
      data-slot="input-group"
      data-variant={variant}
      data-full-width={resolvedFullWidth ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      data-invalid={resolvedInvalid ? "true" : undefined}
      data-required={resolvedRequired ? "true" : undefined}
      className={cn(
        "nd-input-group",
        `nd-input-group--${variant}`,
        resolvedFullWidth && "nd-input-group--full-width",
        resolvedDisabled && "nd-input-group--disabled",
        resolvedInvalid && "nd-input-group--invalid",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

InputGroupRoot.displayName = "NextDesign.InputGroup";

/**
 * Compound InputGroup container supporting Prefix, Input, TextArea, and Suffix slots.
 */
export const InputGroup = Object.assign(InputGroupRoot, {
  Prefix: InputGroupPrefix,
  Input: InputGroupInput,
  TextArea: InputGroupTextArea,
  Suffix: InputGroupSuffix,
});

export {
  InputGroupInput,
  InputGroupPrefix,
  InputGroupSuffix,
  InputGroupTextArea,
};
