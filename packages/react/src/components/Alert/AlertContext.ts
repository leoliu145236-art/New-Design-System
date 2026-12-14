import { createContext, useContext } from "react";

export type AlertStatus = "default" | "accent" | "success" | "warning" | "danger";

export interface AlertContextValue {
  status: AlertStatus;
}

export const AlertContext = createContext<AlertContextValue | null>(null);

export function useAlertContext(): AlertContextValue {
  return useContext(AlertContext) ?? { status: "default" };
}
