import { createContext, useContext } from "react";

export type TimeFieldGranularity = "hour" | "minute" | "second";
export type TimeFieldHourCycle = 12 | 24;
export type TimeSegmentType = "hour" | "minute" | "second" | "dayPeriod" | "literal";

export interface TimeSegmentItem {
  type: TimeSegmentType;
  text: string;
  placeholder: string;
  value: number | null;
  isPlaceholder: boolean;
  isEditable: boolean;
  minValue?: number;
  maxValue?: number;
}

export interface TimeFieldContextValue {
  name?: string;
  granularity: TimeFieldGranularity;
  hourCycle: TimeFieldHourCycle;
  fullWidth: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  segments: TimeSegmentItem[];
  updateSegment: (type: Exclude<TimeSegmentType, "literal">, nextVal: number | null) => void;
  stepSegment: (type: Exclude<TimeSegmentType, "literal">, delta: 1 | -1) => void;
  focusNextSegment: (currentIndex: number) => void;
  focusPrevSegment: (currentIndex: number) => void;
  registerSegmentRef: (index: number, el: HTMLSpanElement | null) => void;
}

export const TimeFieldContext = createContext<TimeFieldContextValue | null>(null);

export function useTimeFieldContext() {
  return useContext(TimeFieldContext);
}
