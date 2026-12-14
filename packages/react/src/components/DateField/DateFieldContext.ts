import { createContext, useContext } from "react";

export type DateFieldGranularity = "day" | "minute";
export type DateFieldVariant = "primary";

export type DateSegmentType = "year" | "month" | "day" | "hour" | "minute" | "literal";

export interface DateSegmentItem {
  type: DateSegmentType;
  text: string;
  placeholder: string;
  value: number | null;
  isPlaceholder: boolean;
  isEditable: boolean;
  minValue?: number;
  maxValue?: number;
}

export interface DateFieldContextValue {
  name?: string;
  granularity: DateFieldGranularity;
  variant: DateFieldVariant;
  fullWidth: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
  segments: DateSegmentItem[];
  updateSegment: (type: Exclude<DateSegmentType, "literal">, nextVal: number | null) => void;
  stepSegment: (type: Exclude<DateSegmentType, "literal">, delta: 1 | -1) => void;
  focusNextSegment: (currentIndex: number) => void;
  focusPrevSegment: (currentIndex: number) => void;
  registerSegmentRef: (index: number, el: HTMLSpanElement | null) => void;
}

export const DateFieldContext = createContext<DateFieldContextValue | null>(null);

export function useDateFieldContext() {
  return useContext(DateFieldContext);
}
