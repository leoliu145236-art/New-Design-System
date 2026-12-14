import { createContext, useContext } from "react";
import type { ListBoxKey } from "../ListBox/ListBoxContext";

export type SelectKey = ListBoxKey;
export type SelectSelectionMode = "single" | "multiple";
export type SelectVariant = "primary" | "secondary";
export type SelectSize = "sm" | "md" | "lg";

export interface SelectValueRenderProps {
  selectedKeys: Set<SelectKey>;
  selectedLabels: string[];
  selectedText: string;
  isPlaceholder: boolean;
}

export interface SelectContextValue {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  selectionMode: SelectSelectionMode;
  selectedKeys: Set<SelectKey>;
  itemLabels: Map<SelectKey, string>;
  placeholder: string;
  variant: SelectVariant;
  size: SelectSize;
  isDisabled: boolean;
  isInvalid: boolean;
  onSelectKeys: (keys: Set<SelectKey>) => void;
  onClear: () => void;
  popoverId: string;
}

export const SelectContext = createContext<SelectContextValue | null>(null);

export function useSelectContext(): SelectContextValue {
  const ctx = useContext(SelectContext);
  if (!ctx) {
    throw new Error("Select subcomponents must be rendered inside <Select>.");
  }
  return ctx;
}
