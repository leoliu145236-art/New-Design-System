import { createContext, useContext } from "react";

export type CheckboxGroupOrientation = "vertical" | "horizontal";

export interface CheckboxGroupContextValue {
  value: ReadonlyArray<string>;
  toggleValue: (itemValue: string) => void;
  name?: string;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
}

export const CheckboxGroupContext =
  createContext<CheckboxGroupContextValue | null>(null);

export function useCheckboxGroupContext() {
  return useContext(CheckboxGroupContext);
}
