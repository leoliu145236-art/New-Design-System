import { createContext, useContext } from "react";

export type ListBoxKey = string | number;
export type ListBoxSelectionMode = "none" | "single" | "multiple";
export type ListBoxItemVariant = "default" | "danger";

export interface ListBoxContextValue {
  selectionMode: ListBoxSelectionMode;
  selectedKeys: Set<ListBoxKey>;
  disabledKeys: Set<ListBoxKey>;
  isDisabled: boolean;
  onItemActivate: (id: ListBoxKey) => void;
  filterText?: string;
}

export interface ListBoxPickerBridgeValue {
  selectionMode?: ListBoxSelectionMode;
  selectedKeys?: Set<ListBoxKey>;
  disabledKeys?: Set<ListBoxKey>;
  isDisabled?: boolean;
  onSelectionChange?: (keys: Set<ListBoxKey>) => void;
  onAction?: (id: ListBoxKey) => void;
  filterText?: string;
}

export interface ListBoxItemContextValue {
  id: ListBoxKey;
  isSelected: boolean;
  isDisabled: boolean;
}

export const ListBoxContext = createContext<ListBoxContextValue | null>(null);
export const ListBoxItemContext = createContext<ListBoxItemContextValue | null>(null);
export const ListBoxPickerBridgeContext =
  createContext<ListBoxPickerBridgeValue | null>(null);

export function useListBoxContext(): ListBoxContextValue | null {
  return useContext(ListBoxContext);
}

export function useListBoxItemContext(): ListBoxItemContextValue | null {
  return useContext(ListBoxItemContext);
}

export function useListBoxPickerBridge(): ListBoxPickerBridgeValue | null {
  return useContext(ListBoxPickerBridgeContext);
}
