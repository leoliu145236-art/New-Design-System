import { createContext, useContext, type RefObject } from "react";

export type SearchFieldVariant = "primary";
export type SearchFieldSize = "sm" | "md" | "lg";

export interface SearchFieldContextValue {
  inputId: string;
  inputRef: RefObject<HTMLInputElement | null>;
  name?: string;
  value: string;
  variant: SearchFieldVariant;
  size: SearchFieldSize;
  fullWidth: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  setValue: (next: string) => void;
  submit: () => void;
  clear: () => void;
}

export const SearchFieldContext = createContext<SearchFieldContextValue | null>(null);

export function useSearchFieldContext() {
  return useContext(SearchFieldContext);
}
