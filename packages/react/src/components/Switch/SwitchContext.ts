import { createContext, useContext } from "react";

export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchContextValue {
  isSelected: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  size: SwitchSize;
}

export const SwitchContext = createContext<SwitchContextValue | null>(null);

export function useSwitchContext(): SwitchContextValue | null {
  return useContext(SwitchContext);
}
