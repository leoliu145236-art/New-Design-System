import { createContext, useContext } from "react";
import type { CalendarDateValue, CalendarFirstDayOfWeek } from "../Calendar/Calendar";

export interface DateRangeValue {
  start: CalendarDateValue;
  end: CalendarDateValue;
}

export interface DateRangePickerContextValue {
  name?: string;
  startName?: string;
  endName?: string;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggleOpen: () => void;
  value: DateRangeValue | null;
  startDraft: CalendarDateValue | null;
  endDraft: CalendarDateValue | null;
  setStartDraft: (val: CalendarDateValue | null) => void;
  setEndDraft: (val: CalendarDateValue | null) => void;
  selectRangeFromCalendar: (range: DateRangeValue) => void;
  minValue?: CalendarDateValue;
  maxValue?: CalendarDateValue;
  isDateUnavailable?: (date: CalendarDateValue) => boolean;
  firstDayOfWeek: CalendarFirstDayOfWeek;
  locale: string;
  fullWidth: boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isRequired: boolean;
}

export const DateRangePickerContext = createContext<DateRangePickerContextValue | null>(null);

export function useDateRangePickerContext() {
  return useContext(DateRangePickerContext);
}
