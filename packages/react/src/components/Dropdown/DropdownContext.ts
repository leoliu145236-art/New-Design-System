import { createContext, useContext, type RefObject } from "react";
import type { PopoverPlacement } from "../Popover/PopoverContext";

export type DropdownKey = string | number;
export type DropdownSelectionMode = "none" | "single" | "multiple";
export type DropdownItemVariant = "default" | "danger";
export type DropdownPlacement = PopoverPlacement;

export interface DropdownContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggle: () => void;
  close: () => void;
  selectionMode: DropdownSelectionMode;
  selectedKeys: Set<DropdownKey>;
  disabledKeys: Set<DropdownKey>;
  onItemActivate: (id: DropdownKey) => void;
  triggerRef: RefObject<HTMLElement | null>;
  popoverRef: RefObject<HTMLDivElement | null>;
}

export interface DropdownItemContextValue {
  id: DropdownKey;
  isSelected: boolean;
  isDisabled: boolean;
}

export const DropdownContext = createContext<DropdownContextValue | null>(null);
export const DropdownItemContext = createContext<DropdownItemContextValue | null>(null);

export function useDropdownContext(): DropdownContextValue | null {
  return useContext(DropdownContext);
}

export function useDropdownItemContext(): DropdownItemContextValue | null {
  return useContext(DropdownItemContext);
}
