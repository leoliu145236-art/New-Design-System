import { createContext, useContext } from "react";

export type AlertDialogStatus = "default" | "accent" | "success" | "warning" | "danger";
export type AlertDialogBackdropVariant = "opaque" | "blur" | "transparent";
export type AlertDialogSize = "xs" | "sm" | "md" | "lg";
export type AlertDialogPlacement = "center" | "top" | "bottom";

export interface AlertDialogContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  open: () => void;
  close: () => void;
  isDismissable: boolean;
  isKeyboardDismissDisabled: boolean;
  headingId: string;
  bodyId: string;
}

export const AlertDialogContext = createContext<AlertDialogContextValue | null>(null);

export function useAlertDialogContext(): AlertDialogContextValue | null {
  return useContext(AlertDialogContext);
}
