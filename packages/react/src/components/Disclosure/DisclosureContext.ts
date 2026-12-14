import { createContext, useContext } from "react";

export type DisclosureVariant = "default" | "surface";

export interface DisclosureContextValue {
  isExpanded: boolean;
  isDisabled: boolean;
  variant: DisclosureVariant;
  triggerId: string;
  contentId: string;
  toggle: () => void;
}

export const DisclosureContext = createContext<DisclosureContextValue | null>(null);

export function useDisclosureContext(): DisclosureContextValue | null {
  return useContext(DisclosureContext);
}
