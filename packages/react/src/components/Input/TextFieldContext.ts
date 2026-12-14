import { createContext, useContext } from "react";

export interface TextFieldContextValue {
  inputId: string;
  name?: string;
  type?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  fullWidth: boolean;
}

export const TextFieldContext = createContext<TextFieldContextValue | null>(null);

export function useTextFieldContext() {
  return useContext(TextFieldContext);
}
