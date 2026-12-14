import { createContext, useContext } from "react";

export type MeterSize = "sm" | "md" | "lg";
export type MeterColor = "default" | "accent" | "success" | "warning" | "danger";

export interface MeterRenderProps {
  value: number;
  minValue: number;
  maxValue: number;
  percentage: number;
  valueText: string;
}

export interface MeterContextValue extends MeterRenderProps {
  size: MeterSize;
  color: MeterColor;
}

export const MeterContext = createContext<MeterContextValue | null>(null);

export function useMeterContext(): MeterContextValue {
  return (
    useContext(MeterContext) ?? {
      value: 0,
      minValue: 0,
      maxValue: 100,
      percentage: 0,
      valueText: "0%",
      size: "md",
      color: "accent",
    }
  );
}
