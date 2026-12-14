import { createContext, useContext } from "react";

export type ModalBackdropVariant = "opaque" | "blur" | "transparent";
export type ModalSize = "xs" | "sm" | "md" | "lg" | "cover" | "full";
export type ModalPlacement = "center" | "top" | "bottom";
export type ModalScrollBehavior = "inside" | "outside";
export type ModalIconTone = "default" | "accent" | "success" | "warning" | "danger";

export interface ModalContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  open: () => void;
  close: () => void;
  isDismissable: boolean;
  isKeyboardDismissDisabled: boolean;
  headingId: string;
  bodyId: string;
}

export const ModalContext = createContext<ModalContextValue | null>(null);

export function useModalContext(): ModalContextValue | null {
  return useContext(ModalContext);
}
