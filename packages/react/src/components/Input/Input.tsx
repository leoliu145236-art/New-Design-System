import {
  useId,
  useMemo,
  type ChangeEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import { getFormFieldError, useFormContext } from "../Form/FormContext";
import { TextFieldContext, useTextFieldContext } from "./TextFieldContext";
import "./Input.css";

export type InputVariant = "primary";
export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visual variant of the input. */
  variant?: InputVariant;
  /** Control height & font scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: InputSize;
  /** Native HTML `size` attribute if needed. */
  htmlSize?: number;
  /** Whether the input fills the full width of its container. */
  fullWidth?: boolean;
  ref?: Ref<HTMLInputElement>;
}

export interface TextFieldProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Controlled input value. */
  value?: string;
  /** Default input value (uncontrolled). */
  defaultValue?: string;
  /** Handler called when input value changes. */
  onChange?: (value: string) => void;
  /** HTML name attribute forwarded to Input / TextArea. */
  name?: string;
  /** HTML input type attribute forwarded to Input. */
  type?: string;
  /** Whether the field is disabled. */
  isDisabled?: boolean;
  /** Whether the field is read-only. */
  isReadOnly?: boolean;
  /** Whether the field is in an invalid state. */
  isInvalid?: boolean;
  /** Whether input is required for form submission. */
  isRequired?: boolean;
  /** Whether the field and its Input fill the full container width. */
  fullWidth?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Primitive single-line text input following HeroUI v3 API and Next Design System tokens.
 * Composes seamlessly inside TextField with Label, Description, and FieldError.
 */
export function Input({
  variant = "primary",
  size = "md",
  htmlSize,
  fullWidth,
  id,
  name,
  type,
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
}: InputProps) {
  const field = useTextFieldContext();

  const resolvedId = id ?? field?.inputId;
  const resolvedName = name ?? field?.name;
  const resolvedType = type ?? field?.type;
  const resolvedFullWidth = Boolean(fullWidth ?? field?.fullWidth ?? false);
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
      type={resolvedType}
      value={resolvedValue}
      defaultValue={resolvedDefaultValue}
      disabled={resolvedDisabled}
      readOnly={resolvedReadOnly}
      required={resolvedRequired}
      aria-invalid={resolvedInvalid || undefined}
      aria-disabled={resolvedDisabled || undefined}
      aria-readonly={resolvedReadOnly || undefined}
      aria-required={resolvedRequired || undefined}
      data-slot="input"
      data-variant={variant}
      data-full-width={resolvedFullWidth ? "true" : undefined}
      data-invalid={resolvedInvalid ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      data-readonly={resolvedReadOnly ? "true" : undefined}
      size={htmlSize}
      className={cn(
        "nd-input",
        `nd-input--${variant}`,
        `nd-input--${size}`,
        resolvedFullWidth && "nd-input--full-width",
        resolvedInvalid && "nd-input--invalid",
        className,
      )}
      onChange={handleChange}
      {...rest}
    />
  );
}

Input.displayName = "NextDesign.Input";

/**
 * Compound TextField container pairing Label, Input, Description, and FieldError
 * with automatic accessibility linking and validation state propagation.
 */
export function TextField({
  value,
  defaultValue,
  onChange,
  name,
  type,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  fullWidth = false,
  className,
  children,
  ref,
  ...rest
}: TextFieldProps) {
  const inputId = useId();
  const form = useFormContext();
  const formError = getFormFieldError(form?.validationErrors, name);
  const resolvedInvalid = Boolean(isInvalid || formError);

  const contextValue = useMemo(
    () => ({
      inputId,
      name,
      type,
      value,
      defaultValue,
      onChange,
      isDisabled,
      isReadOnly,
      isInvalid: resolvedInvalid,
      isRequired,
      fullWidth,
    }),
    [
      inputId,
      name,
      type,
      value,
      defaultValue,
      onChange,
      isDisabled,
      isReadOnly,
      resolvedInvalid,
      isRequired,
      fullWidth,
    ],
  );

  return (
    <TextFieldContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="text-field"
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={resolvedInvalid ? "true" : undefined}
        data-required={isRequired ? "true" : undefined}
        data-full-width={fullWidth ? "true" : undefined}
        className={cn(
          "nd-text-field",
          fullWidth && "nd-text-field--full-width",
          isDisabled && "nd-text-field--disabled",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </TextFieldContext.Provider>
  );
}

TextField.displayName = "NextDesign.TextField";
