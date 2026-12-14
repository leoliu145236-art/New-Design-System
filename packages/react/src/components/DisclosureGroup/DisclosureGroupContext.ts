import { createContext, useContext } from "react";
import type { DisclosureVariant } from "../Disclosure/DisclosureContext";

export type DisclosureGroupKey = string | number;

export interface DisclosureGroupContextValue {
  expandedKeys: Set<DisclosureGroupKey>;
  toggleItem: (id: DisclosureGroupKey) => void;
  allowsMultipleExpanded: boolean;
  isDisabled: boolean;
  variant: DisclosureVariant;
}

export const DisclosureGroupContext =
  createContext<DisclosureGroupContextValue | null>(null);

export function useDisclosureGroupContext(): DisclosureGroupContextValue | null {
  return useContext(DisclosureGroupContext);
}
