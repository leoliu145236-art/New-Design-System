import { createContext, useContext } from "react";

export type TabsKey = string | number;
export type TabsOrientation = "horizontal" | "vertical";
export type TabsVariant = "primary" | "secondary";

export interface TabsContextValue {
  selectedKey: TabsKey | null;
  selectTab: (id: TabsKey) => void;
  orientation: TabsOrientation;
  variant: TabsVariant;
  isDisabled: boolean;
  disabledKeys: Set<TabsKey>;
  baseId: string;
  registerTab: (id: TabsKey, el: HTMLButtonElement | null) => void;
  focusTabByOffset: (currentId: TabsKey, offset: number) => void;
  focusEdgeTab: (edge: "first" | "last") => void;
}

export interface TabItemContextValue {
  id: TabsKey;
  isSelected: boolean;
  isDisabled: boolean;
}

export const TabsContext = createContext<TabsContextValue | null>(null);
export const TabItemContext = createContext<TabItemContextValue | null>(null);

export function useTabsContext(): TabsContextValue | null {
  return useContext(TabsContext);
}

export function useTabItemContext(): TabItemContextValue | null {
  return useContext(TabItemContext);
}
