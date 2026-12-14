import {
  useMemo,
  type FormHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  FormContext,
  type FormValidationBehavior,
  type FormValidationErrors,
} from "./FormContext";
import "./Form.css";

export type {
  FormValidationBehavior,
  FormValidationErrors,
} from "./FormContext";

export interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  /** Whether to use native HTML form validation or ARIA custom validation. */
  validationBehavior?: FormValidationBehavior;
  /** Map of field names to validation error messages (e.g. from server or schema validation). */
  validationErrors?: FormValidationErrors;
  children?: ReactNode;
  ref?: Ref<HTMLFormElement>;
}

const EMPTY_ERRORS: FormValidationErrors = {};

/**
 * Accessible Form container following HeroUI v3 API, coordinating native/ARIA
 * validation behavior and propagating `validationErrors` by field `name`.
 */
export function Form({
  validationBehavior = "native",
  validationErrors = EMPTY_ERRORS,
  noValidate,
  className,
  children,
  ref,
  ...rest
}: FormProps) {
  const contextValue = useMemo(
    () => ({
      validationBehavior,
      validationErrors,
    }),
    [validationBehavior, validationErrors],
  );

  const resolvedNoValidate = noValidate ?? validationBehavior === "aria";

  return (
    <FormContext.Provider value={contextValue}>
      <form
        ref={ref}
        noValidate={resolvedNoValidate}
        data-slot="form"
        data-validation-behavior={validationBehavior}
        className={cn("nd-form", className)}
        {...rest}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

Form.displayName = "NextDesign.Form";
