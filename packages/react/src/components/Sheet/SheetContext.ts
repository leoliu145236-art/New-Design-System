import { createContext, useContext } from "react";

export type SheetPlacement = "bottom" | "top" | "left" | "right";
export type SheetBackdropVariant = "opaque" | "blur" | "transparent";

export interface SheetContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  open: () => void;
  close: () => void;
  placement: SheetPlacement;
  isDismissable: boolean;
  isKeyboardDismissDisabled: boolean;
  snapPoints?: string[];
  activeSnapIndex: number;
  cycleSnapPoint: () => void;
  headingId: string;
  bodyId: string;
}

export const SheetContext = createContext<SheetContextValue | null>(null);

export function useSheetContext(): SheetContextValue | null {
  return useContext(SheetContext);
}
