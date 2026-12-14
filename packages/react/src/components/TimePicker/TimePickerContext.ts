import { createContext, useContext } from "react";
import type { TimeFieldHourCycle } from "../TimeField/TimeFieldContext";

export type TimePickerGranularity = "minute" | "second";

export interface TimePickerContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggleOpen: () => void;
  value: string | null;
  selectTime: (value: string | null, close?: boolean) => void;
  granularity: TimePickerGranularity;
  hourCycle: TimeFieldHourCycle;
  minuteStep: number;
  secondStep: number;
  minValue?: string;
  maxValue?: string;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
}

export const TimePickerContext = createContext<TimePickerContextValue | null>(null);

export function useTimePickerContext(): TimePickerContextValue | null {
  return useContext(TimePickerContext);
}
