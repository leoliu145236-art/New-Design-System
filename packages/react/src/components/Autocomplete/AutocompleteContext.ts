import { createContext, useContext } from "react";
import type { ListBoxKey } from "../ListBox/ListBoxContext";

export type AutocompleteKey = ListBoxKey;
export type AutocompleteSelectionMode = "single" | "multiple";
export type AutocompleteVariant = "primary" | "secondary";
export type AutocompleteSize = "sm" | "md" | "lg";

export interface AutocompleteValueRenderProps {
  selectedKeys: Set<AutocompleteKey>;
  selectedLabels: string[];
  selectedText: string;
  isPlaceholder: boolean;
}

export interface AutocompleteContextValue {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  selectionMode: AutocompleteSelectionMode;
  selectedKeys: Set<AutocompleteKey>;
  itemLabels: Map<AutocompleteKey, string>;
  filterText: string;
  setFilterText: (text: string) => void;
  placeholder: string;
  variant: AutocompleteVariant;
  size: AutocompleteSize;
  isDisabled: boolean;
  isInvalid: boolean;
  onSelectKeys: (keys: Set<AutocompleteKey>) => void;
  onClear: () => void;
  popoverId: string;
  hasMatches: boolean;
}

export const AutocompleteContext = createContext<AutocompleteContextValue | null>(null);

export function useAutocompleteContext(): AutocompleteContextValue {
  const ctx = useContext(AutocompleteContext);
  if (!ctx) {
    throw new Error(
      "Autocomplete subcomponents must be rendered inside <Autocomplete>.",
    );
  }
  return ctx;
}
