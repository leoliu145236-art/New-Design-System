import { createContext, useContext } from "react";
import type { ListBoxKey } from "../ListBox/ListBoxContext";

export type ComboBoxKey = ListBoxKey;
export type ComboBoxVariant = "primary" | "secondary";
export type ComboBoxSize = "sm" | "md" | "lg";

export interface ComboBoxContextValue {
  isOpen: boolean;
  setOpen: (open: boolean, showAll?: boolean) => void;
  inputValue: string;
  setInputValue: (val: string) => void;
  selectedKey: ComboBoxKey | null;
  placeholder: string;
  variant: ComboBoxVariant;
  size: ComboBoxSize;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  onClear: () => void;
  popoverId: string;
  hasMatches: boolean;
}

export const ComboBoxContext = createContext<ComboBoxContextValue | null>(null);

export function useComboBoxContext(): ComboBoxContextValue {
  const ctx = useContext(ComboBoxContext);
  if (!ctx) {
    throw new Error("ComboBox subcomponents must be rendered inside <ComboBox>.");
  }
  return ctx;
}
