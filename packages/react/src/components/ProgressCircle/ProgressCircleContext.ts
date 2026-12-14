import { createContext, useContext } from "react";

export type ProgressCircleSize = "sm" | "md" | "lg" | "xl";
export type ProgressCircleColor = "default" | "accent" | "success" | "warning" | "danger";

export interface ProgressCircleRenderProps {
  value: number;
  minValue: number;
  maxValue: number;
  percentage: number;
  valueText: string;
  isIndeterminate: boolean;
}

export interface ProgressCircleContextValue extends ProgressCircleRenderProps {
  size: ProgressCircleSize;
  color: ProgressCircleColor;
}

export const ProgressCircleContext = createContext<ProgressCircleContextValue | null>(null);

export function useProgressCircleContext(): ProgressCircleContextValue {
  return (
    useContext(ProgressCircleContext) ?? {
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
