import { createContext, useContext } from "react";

export type FormValidationBehavior = "native" | "aria";
export type FormValidationErrors = Record<string, string | string[] | undefined>;

export interface FormContextValue {
  validationBehavior: FormValidationBehavior;
  validationErrors: FormValidationErrors;
}

export const FormContext = createContext<FormContextValue | null>(null);

export function useFormContext() {
  return useContext(FormContext);
}

export function getFormFieldError(
  errors: FormValidationErrors | undefined,
  name: string | undefined,
): string | undefined {
  if (!errors || !name) return undefined;
  const entry = errors[name];
  if (Array.isArray(entry)) {
    return entry.filter(Boolean).join("；") || undefined;
  }
  return entry || undefined;
}
