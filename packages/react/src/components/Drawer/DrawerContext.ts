import { createContext, useContext } from "react";

export type DrawerPlacement = "right" | "left" | "top" | "bottom";
export type DrawerBackdropVariant = "opaque" | "blur" | "transparent";
export type DrawerSize = "sm" | "md" | "lg" | "full";

export interface DrawerContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  open: () => void;
  close: () => void;
  isDismissable: boolean;
  isKeyboardDismissDisabled: boolean;
  headingId: string;
  bodyId: string;
}

export const DrawerContext = createContext<DrawerContextValue | null>(null);

export function useDrawerContext(): DrawerContextValue | null {
  return useContext(DrawerContext);
}
