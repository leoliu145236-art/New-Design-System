import { createContext, useContext } from "react";

export type ProgressBarSize = "sm" | "md" | "lg";
export type ProgressBarColor = "default" | "accent" | "success" | "warning" | "danger";

export interface ProgressBarRenderProps {
  value: number;
  minValue: number;
  maxValue: number;
  percentage: number;
  valueText: string;
  isIndeterminate: boolean;
}

export interface ProgressBarContextValue extends ProgressBarRenderProps {
  size: ProgressBarSize;
  color: ProgressBarColor;
}

export const ProgressBarContext = createContext<ProgressBarContextValue | null>(null);

export function useProgressBarContext(): ProgressBarContextValue {
  return (
    useContext(ProgressBarContext) ?? {
      value: 0,
      minValue: 0,
      maxValue: 100,
      percentage: 0,
      valueText: "0%",
      isIndeterminate: false,
      size: "md",
      color: "accent",
    }
  );
}
