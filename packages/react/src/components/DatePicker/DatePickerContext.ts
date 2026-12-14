import { createContext, useContext } from "react";
import type { CalendarDateValue, CalendarFirstDayOfWeek } from "../Calendar/Calendar";

export interface DatePickerContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggleOpen: () => void;
  value: CalendarDateValue | null;
  selectFromCalendar: (date: CalendarDateValue) => void;
  minValue?: CalendarDateValue;
  maxValue?: CalendarDateValue;
  isDateUnavailable?: (date: CalendarDateValue) => boolean;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  firstDayOfWeek: CalendarFirstDayOfWeek;
  locale: string;
}

export const DatePickerContext = createContext<DatePickerContextValue | null>(null);

export function useDatePickerContext() {
  return useContext(DatePickerContext);
}
