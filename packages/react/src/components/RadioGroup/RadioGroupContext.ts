import { createContext, useContext } from "react";

export type RadioGroupOrientation = "vertical" | "horizontal";
export type RadioGroupVariant = "primary";

export interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  selectValue: (val: string) => void;
  variant: RadioGroupVariant;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export function useRadioGroupContext() {
  return useContext(RadioGroupContext);
}
