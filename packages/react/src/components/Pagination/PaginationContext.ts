import { createContext, useContext } from "react";

export type PaginationSize = "sm" | "md" | "lg";
export type PaginationVariant = "default" | "bordered" | "light";

export interface PaginationContextValue {
  size: PaginationSize;
  variant: PaginationVariant;
  isDisabled: boolean;
}

export const PaginationContext = createContext<PaginationContextValue | null>(null);

export function usePaginationContext(): PaginationContextValue | null {
  return useContext(PaginationContext);
}
