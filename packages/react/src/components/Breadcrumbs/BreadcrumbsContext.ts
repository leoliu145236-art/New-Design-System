import { createContext, useContext, type ReactNode } from "react";

export type BreadcrumbsSize = "sm" | "md" | "lg";
export type BreadcrumbsVariant = "light" | "solid" | "bordered";
export type BreadcrumbsUnderline = "none" | "hover" | "always";

export interface BreadcrumbsContextValue {
  separator: ReactNode;
  hideSeparator: boolean;
  isDisabled: boolean;
  size: BreadcrumbsSize;
  variant: BreadcrumbsVariant;
  underline: BreadcrumbsUnderline;
  onAction?: (key: string) => void;
}

export const BreadcrumbsContext = createContext<BreadcrumbsContextValue | null>(null);

export function useBreadcrumbsContext(): BreadcrumbsContextValue | null {
  return useContext(BreadcrumbsContext);
}
