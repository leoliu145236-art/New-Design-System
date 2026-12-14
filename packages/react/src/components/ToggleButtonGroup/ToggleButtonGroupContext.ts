import { createContext, useContext } from "react";
import type { ToggleButtonSize } from "../ToggleButton/ToggleButton";

export type ToggleButtonGroupKey = string;
export type ToggleButtonGroupSelectionMode = "single" | "multiple";
export type ToggleButtonGroupOrientation = "horizontal" | "vertical";

export interface ToggleButtonGroupContextValue {
  selectedKeys: ReadonlySet<ToggleButtonGroupKey>;
  toggleKey: (key: ToggleButtonGroupKey) => void;
  size?: ToggleButtonSize;
  isDisabled?: boolean;
  orientation?: ToggleButtonGroupOrientation;
  isDetached?: boolean;
  fullWidth?: boolean;
}

export const ToggleButtonGroupContext =
  createContext<ToggleButtonGroupContextValue | null>(null);

export function useToggleButtonGroupContext() {
  return useContext(ToggleButtonGroupContext);
}
