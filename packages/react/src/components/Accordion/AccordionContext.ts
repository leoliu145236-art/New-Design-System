import { createContext, useContext } from "react";

export type AccordionKey = string | number;
export type AccordionVariant = "default" | "surface";

export interface AccordionContextValue {
  expandedKeys: Set<AccordionKey>;
  toggleItem: (id: AccordionKey) => void;
  variant: AccordionVariant;
  allowsMultipleExpanded: boolean;
  isDisabled: boolean;
  hideSeparator: boolean;
}

export interface AccordionItemContextValue {
  id: AccordionKey;
  isExpanded: boolean;
  isDisabled: boolean;
  triggerId: string;
  panelId: string;
  toggle: () => void;
}

export const AccordionContext = createContext<AccordionContextValue | null>(null);
export const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

export function useAccordionContext(): AccordionContextValue | null {
  return useContext(AccordionContext);
}

export function useAccordionItemContext(): AccordionItemContextValue | null {
  return useContext(AccordionItemContext);
}
