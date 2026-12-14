import { createContext, useContext } from "react";

export type NumberFieldVariant = "primary";

export interface NumberFieldContextValue {
  inputId: string;
  name?: string;
  value: number;
  inputValue: string;
  minValue?: number;
  maxValue?: number;
  step: number;
  variant: NumberFieldVariant;
  fullWidth: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  canDecrement: boolean;
  canIncrement: boolean;
  setInputValue: (text: string) => void;
  commitInputValue: () => void;
  increment: () => void;
  decrement: () => void;
  onFocusInput: () => void;
  onBlurInput: () => void;
}

export const NumberFieldContext = createContext<NumberFieldContextValue | null>(null);

export function useNumberFieldContext() {
  return useContext(NumberFieldContext);
}
