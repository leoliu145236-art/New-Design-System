import { createContext, useContext, type RefObject } from "react";

export type TooltipPlacement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export type TooltipSide = "top" | "bottom" | "left" | "right";
export type TooltipTriggerMode = "hover" | "focus";

export interface TooltipContextValue {
  isOpen: boolean;
  isDisabled: boolean;
  triggerMode: TooltipTriggerMode;
  openWithDelay: () => void;
  closeWithDelay: () => void;
  openImmediate: () => void;
  closeImmediate: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLDivElement | null>;
  tooltipId: string;
  resolvedSide: TooltipSide;
  setResolvedSide: (side: TooltipSide) => void;
}

export const TooltipContext = createContext<TooltipContextValue | null>(null);

export function useTooltipContext(): TooltipContextValue | null {
  return useContext(TooltipContext);
}
