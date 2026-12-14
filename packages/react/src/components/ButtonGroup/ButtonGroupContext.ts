import { createContext, useContext } from "react";
import type { ButtonSize, ButtonVariant } from "../Button/Button";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupContextValue {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isDisabled?: boolean;
  fullWidth?: boolean;
  orientation?: ButtonGroupOrientation;
  hideSeparator?: boolean;
}

export const ButtonGroupContext = createContext<ButtonGroupContextValue | null>(null);

export function useButtonGroupContext() {
  return useContext(ButtonGroupContext);
}
