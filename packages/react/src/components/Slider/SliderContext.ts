import { createContext, useContext, type RefObject } from "react";

export type SliderOrientation = "horizontal" | "vertical";
export type SliderValue = number | number[];

export interface SliderContextValue {
  values: number[];
  isRange: boolean;
  minValue: number;
  maxValue: number;
  step: number;
  orientation: SliderOrientation;
  isDisabled: boolean;
  formatOptions?: Intl.NumberFormatOptions;
  trackRef: RefObject<HTMLDivElement | null>;
  setValueAt: (index: number, nextValue: number) => void;
  commitChangeEnd: () => void;
  getPercent: (val: number) => number;
  valueFromPointer: (clientX: number, clientY: number) => number;
}

export const SliderContext = createContext<SliderContextValue | null>(null);

export function useSliderContext(): SliderContextValue | null {
  return useContext(SliderContext);
}
