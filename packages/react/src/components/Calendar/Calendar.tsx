import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import { useDatePickerContext } from "../DatePicker/DatePickerContext";
import "./Calendar.css";

/** ISO date string formatted as `YYYY-MM-DD`. */
export type CalendarDateValue = string;
export type CalendarFirstDayOfWeek = "sun" | "mon";

export interface CalendarCellDate {
  /** ISO date string (`YYYY-MM-DD`). */
  value: CalendarDateValue;
  year: number;
  month: number;
  day: number;
  /** Whether this cell belongs to the previous or next month. */
  isOutsideMonth: boolean;
  /** Whether this cell represents today. */
  isToday: boolean;
  /** Whether this cell is currently selected. */
  isSelected: boolean;
  /** Whether this date is outside [minValue, maxValue] or calendar is disabled. */
  isDisabled: boolean;
  /** Whether this date is marked unavailable via `isDateUnavailable`. */
  isUnavailable: boolean;
}

interface CalendarContextValue {
  viewYear: number;
  viewMonth: number; // 1-12
  selectedValue: CalendarDateValue | null;
  todayValue: CalendarDateValue;
  firstDayOfWeek: CalendarFirstDayOfWeek;
  locale: string;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  showYearPicker: boolean;
  setShowYearPicker: (open: boolean | ((prev: boolean) => boolean)) => void;
  weekdays: string[];
  cells: CalendarCellDate[];
  canGoPrev: boolean;
  canGoNext: boolean;
  goPrevMonth: () => void;
  goNextMonth: () => void;
  selectYear: (year: number) => void;
  selectDate: (date: CalendarDateValue) => void;
}

const CalendarContext = createContext<CalendarContextValue | null>(null);

function useCalendarContext() {
  const ctx = useContext(CalendarContext);
  if (!ctx) {
    throw new Error("Calendar compound components must be rendered inside <Calendar>.");
  }
  return ctx;
}

export function formatCalendarDate(year: number, month: number, day: number): CalendarDateValue {
  const y = String(year).padStart(4, "0");
  const m = String(month).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseCalendarDate(
  value: CalendarDateValue | undefined | null,
): { year: number; month: number; day: number } | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { year, month, day };
}

export function getTodayCalendarDate(): CalendarDateValue {
  const now = new Date();
  return formatCalendarDate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function isWeekendCalendarDate(value: CalendarDateValue): boolean {
  const parsed = parseCalendarDate(value);
  if (!parsed) return false;
  const dow = new Date(parsed.year, parsed.month - 1, parsed.day).getDay();
  return dow === 0 || dow === 6;
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function compareDates(a: CalendarDateValue, b: CalendarDateValue): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export interface CalendarProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled selected date (`YYYY-MM-DD`). */
  value?: CalendarDateValue | null;
  /** Default selected date (uncontrolled, `YYYY-MM-DD`). */
  defaultValue?: CalendarDateValue;
  /** Controlled visible month reference (`YYYY-MM-DD`). */
  focusedValue?: CalendarDateValue;
  /** Default visible month reference (`YYYY-MM-DD`). */
  defaultFocusedValue?: CalendarDateValue;
  /** Handler called when a date is selected. */
  onChange?: (value: CalendarDateValue) => void;
  /** Handler called when the visible month/year changes. */
  onFocusChange?: (value: CalendarDateValue) => void;
  /** Minimum selectable date (`YYYY-MM-DD`). */
  minValue?: CalendarDateValue;
  /** Maximum selectable date (`YYYY-MM-DD`). */
  maxValue?: CalendarDateValue;
  /** Callback returning true for dates that cannot be selected. */
  isDateUnavailable?: (date: CalendarDateValue) => boolean;
  /** Whether the entire calendar is disabled. */
  isDisabled?: boolean;
  /** Whether the selected date is read-only. */
  isReadOnly?: boolean;
  /** Whether the calendar is in an invalid state. */
  isInvalid?: boolean;
  /** Validation error message displayed below the calendar when invalid. */
  errorMessage?: ReactNode;
  /** First day of the week column. Defaults to `"sun"`. */
  firstDayOfWeek?: CalendarFirstDayOfWeek;
  /** Locale for month heading formatting. Defaults to `"zh-CN"`. */
  locale?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface CalendarHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface CalendarHeadingProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface CalendarNavButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Direction of month navigation. */
  slot: "previous" | "next";
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface CalendarGridProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface CalendarGridHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode | ((day: string) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface CalendarHeaderCellProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface CalendarGridBodyProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode | ((date: CalendarCellDate) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface CalendarCellProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  date: CalendarCellDate;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface CalendarCellIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
}

function ChevronLeftSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 3.5L5.5 8L10 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3.5L10.5 8L6 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarHeader({ className, children, ref, ...rest }: CalendarHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="calendar-header"
      className={cn("nd-calendar__header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

CalendarHeader.displayName = "NextDesign.Calendar.Header";

function CalendarHeading({ className, children, onClick, ref, ...rest }: CalendarHeadingProps) {
  const ctx = useCalendarContext();
  const formatted = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(ctx.locale, {
        year: "numeric",
        month: "long",
      }).format(new Date(ctx.viewYear, ctx.viewMonth - 1, 1));
    } catch {
      return `${ctx.viewYear}年${ctx.viewMonth}月`;
    }
  }, [ctx.locale, ctx.viewYear, ctx.viewMonth]);

  return (
    <button
      ref={ref}
      type="button"
      data-slot="calendar-heading"
      data-open={ctx.showYearPicker ? "true" : undefined}
      disabled={ctx.isDisabled}
      aria-expanded={ctx.showYearPicker}
      className={cn("nd-calendar__heading", className)}
      onClick={(e) => {
        ctx.setShowYearPicker((prev) => !prev);
        onClick?.(e);
      }}
      {...rest}
    >
      <span>{children ?? formatted}</span>
      <span className="nd-calendar__heading-chevron">
        <ChevronDownSvg />
      </span>
    </button>
  );
}

CalendarHeading.displayName = "NextDesign.Calendar.Heading";

function CalendarNavButton({
  slot,
  className,
  children,
  disabled,
  onClick,
  ref,
  ...rest
}: CalendarNavButtonProps) {
  const ctx = useCalendarContext();
  const isPrev = slot === "previous";
  const isBtnDisabled = Boolean(
    disabled || ctx.isDisabled || (isPrev ? !ctx.canGoPrev : !ctx.canGoNext),
  );

  return (
    <button
      ref={ref}
      type="button"
      data-slot={`calendar-nav-${slot}`}
      disabled={isBtnDisabled}
      aria-label={isPrev ? "上个月" : "下个月"}
      className={cn("nd-calendar__nav-btn", className)}
      onClick={(e) => {
        if (isPrev) {
          ctx.goPrevMonth();
        } else {
          ctx.goNextMonth();
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? (isPrev ? <ChevronLeftSvg /> : <ChevronRightSvg />)}
    </button>
  );
}

CalendarNavButton.displayName = "NextDesign.Calendar.NavButton";

function CalendarGrid({ className, children, ref, ...rest }: CalendarGridProps) {
  const ctx = useCalendarContext();

  if (ctx.showYearPicker) {
    const startYear = ctx.viewYear - 5;
    const years = Array.from({ length: 12 }, (_, idx) => startYear + idx);
    return (
      <div
        ref={ref}
        role="grid"
        aria-label="选择年份"
        data-slot="calendar-year-grid"
        className={cn("nd-calendar__year-grid", className)}
        {...rest}
      >
        {years.map((year) => (
          <button
            key={year}
            type="button"
            data-selected={year === ctx.viewYear ? "true" : undefined}
            className="nd-calendar__year-btn"
            onClick={() => ctx.selectYear(year)}
          >
            {year}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role="grid"
      data-slot="calendar-grid"
      className={cn("nd-calendar__grid", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

CalendarGrid.displayName = "NextDesign.Calendar.Grid";

function CalendarGridHeader({ className, children, ref, ...rest }: CalendarGridHeaderProps) {
  const ctx = useCalendarContext();

  return (
    <div
      ref={ref}
      role="row"
      data-slot="calendar-grid-header"
      className={cn("nd-calendar__grid-header", className)}
      {...rest}
    >
      {typeof children === "function"
        ? ctx.weekdays.map((day, index) => (
            <span key={`${day}-${index}`} style={{ display: "contents" }}>
              {children(day)}
            </span>
          ))
        : (children ??
          ctx.weekdays.map((day, index) => (
            <CalendarHeaderCell key={`${day}-${index}`}>{day}</CalendarHeaderCell>
          )))}
    </div>
  );
}

CalendarGridHeader.displayName = "NextDesign.Calendar.GridHeader";

function CalendarHeaderCell({ className, children, ref, ...rest }: CalendarHeaderCellProps) {
  return (
    <div
      ref={ref}
      role="columnheader"
      data-slot="calendar-header-cell"
      className={cn("nd-calendar__header-cell", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

CalendarHeaderCell.displayName = "NextDesign.Calendar.HeaderCell";

function CalendarGridBody({ className, children, ref, ...rest }: CalendarGridBodyProps) {
  const ctx = useCalendarContext();

  return (
    <div
      ref={ref}
      role="rowgroup"
      data-slot="calendar-grid-body"
      className={cn("nd-calendar__grid-body", className)}
      {...rest}
    >
      {typeof children === "function"
        ? ctx.cells.map((cell) => (
            <span key={cell.value} style={{ display: "contents" }}>
              {children(cell)}
            </span>
          ))
        : (children ?? ctx.cells.map((cell) => <CalendarCell key={cell.value} date={cell} />))}
    </div>
  );
}

CalendarGridBody.displayName = "NextDesign.Calendar.GridBody";

function CalendarCell({ date, className, children, onClick, ref, ...rest }: CalendarCellProps) {
  const ctx = useCalendarContext();
  const isBlocked = date.isDisabled || date.isUnavailable;

  return (
    <button
      ref={ref}
      type="button"
      role="gridcell"
      aria-label={date.value}
      aria-selected={date.isSelected}
      aria-disabled={isBlocked || undefined}
      aria-current={date.isToday ? "date" : undefined}
      disabled={isBlocked}
      data-slot="calendar-cell"
      data-selected={date.isSelected ? "true" : undefined}
      data-today={date.isToday ? "true" : undefined}
      data-outside-month={date.isOutsideMonth ? "true" : undefined}
      data-disabled={date.isDisabled ? "true" : undefined}
      data-unavailable={date.isUnavailable ? "true" : undefined}
      data-readonly={ctx.isReadOnly ? "true" : undefined}
      data-invalid={ctx.isInvalid ? "true" : undefined}
      className={cn("nd-calendar__cell", className)}
      onClick={(e) => {
        if (!isBlocked && !ctx.isReadOnly) {
          ctx.selectDate(date.value);
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? date.day}
    </button>
  );
}

CalendarCell.displayName = "NextDesign.Calendar.Cell";

function CalendarCellIndicator({ className, ref, ...rest }: CalendarCellIndicatorProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="calendar-cell-indicator"
      className={cn("nd-calendar__cell-indicator", className)}
      {...rest}
    />
  );
}

CalendarCellIndicator.displayName = "NextDesign.Calendar.CellIndicator";

function CalendarRoot({
  value: controlledValue,
  defaultValue,
  focusedValue: controlledFocusedValue,
  defaultFocusedValue,
  onChange,
  onFocusChange,
  minValue,
  maxValue,
  isDateUnavailable,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  errorMessage,
  firstDayOfWeek,
  locale,
  className,
  children,
  ref,
  ...rest
}: CalendarProps) {
  const picker = useDatePickerContext();
  const todayValue = useMemo(() => getTodayCalendarDate(), []);
  const [uncontrolledValue, setUncontrolledValue] = useState<CalendarDateValue | null>(
    defaultValue ?? null,
  );
  const [showYearPicker, setShowYearPicker] = useState(false);

  const isControlled = controlledValue !== undefined || Boolean(picker);
  const selectedValue =
    controlledValue !== undefined
      ? (controlledValue ?? null)
      : picker
        ? picker.value
        : uncontrolledValue;

  const resolvedMinValue = minValue ?? picker?.minValue;
  const resolvedMaxValue = maxValue ?? picker?.maxValue;
  const resolvedUnavailable = isDateUnavailable ?? picker?.isDateUnavailable;
  const resolvedDisabled = Boolean(isDisabled || picker?.isDisabled);
  const resolvedReadOnly = Boolean(isReadOnly || picker?.isReadOnly);
  const resolvedInvalid = Boolean(isInvalid || picker?.isInvalid);
  const resolvedFirstDay = firstDayOfWeek ?? picker?.firstDayOfWeek ?? "sun";
  const resolvedLocale = locale ?? picker?.locale ?? "zh-CN";

  const initialFocus =
    parseCalendarDate(controlledFocusedValue) ??
    parseCalendarDate(defaultFocusedValue) ??
    parseCalendarDate(selectedValue) ??
    parseCalendarDate(todayValue)!;

  const [internalFocus, setInternalFocus] = useState<{ year: number; month: number }>({
    year: initialFocus.year,
    month: initialFocus.month,
  });

  const parsedControlledFocus = parseCalendarDate(controlledFocusedValue);
  const viewYear = parsedControlledFocus ? parsedControlledFocus.year : internalFocus.year;
  const viewMonth = parsedControlledFocus ? parsedControlledFocus.month : internalFocus.month;

  const updateView = useCallback(
    (nextYear: number, nextMonth: number) => {
      if (!parsedControlledFocus) {
        setInternalFocus({ year: nextYear, month: nextMonth });
      }
      onFocusChange?.(formatCalendarDate(nextYear, nextMonth, 1));
    },
    [onFocusChange, parsedControlledFocus],
  );

  const canGoPrev = useMemo(() => {
    if (!resolvedMinValue) return true;
    const prevYear = viewMonth === 1 ? viewYear - 1 : viewYear;
    const prevMonth = viewMonth === 1 ? 12 : viewMonth - 1;
    const lastDayOfPrev = formatCalendarDate(
      prevYear,
      prevMonth,
      getDaysInMonth(prevYear, prevMonth),
    );
    return compareDates(lastDayOfPrev, resolvedMinValue) >= 0;
  }, [resolvedMinValue, viewMonth, viewYear]);

  const canGoNext = useMemo(() => {
    if (!resolvedMaxValue) return true;
    const nextYear = viewMonth === 12 ? viewYear + 1 : viewYear;
    const nextMonth = viewMonth === 12 ? 1 : viewMonth + 1;
    const firstDayOfNext = formatCalendarDate(nextYear, nextMonth, 1);
    return compareDates(firstDayOfNext, resolvedMaxValue) <= 0;
  }, [resolvedMaxValue, viewMonth, viewYear]);

  const goPrevMonth = useCallback(() => {
    if (!canGoPrev) return;
    if (viewMonth === 1) {
      updateView(viewYear - 1, 12);
    } else {
      updateView(viewYear, viewMonth - 1);
    }
  }, [canGoPrev, updateView, viewMonth, viewYear]);

  const goNextMonth = useCallback(() => {
    if (!canGoNext) return;
    if (viewMonth === 12) {
      updateView(viewYear + 1, 1);
    } else {
      updateView(viewYear, viewMonth + 1);
    }
  }, [canGoNext, updateView, viewMonth, viewYear]);

  const selectYear = useCallback(
    (year: number) => {
      updateView(year, viewMonth);
      setShowYearPicker(false);
    },
    [updateView, viewMonth],
  );

  const selectDate = useCallback(
    (nextValue: CalendarDateValue) => {
      if (resolvedDisabled || resolvedReadOnly) return;
      if (!isControlled) {
        setUncontrolledValue(nextValue);
      }
      const parsed = parseCalendarDate(nextValue);
      if (parsed && (parsed.year !== viewYear || parsed.month !== viewMonth)) {
        updateView(parsed.year, parsed.month);
      }
      if (picker && controlledValue === undefined) {
        picker.selectFromCalendar(nextValue);
      }
      onChange?.(nextValue);
    },
    [
      controlledValue,
      isControlled,
      onChange,
      picker,
      resolvedDisabled,
      resolvedReadOnly,
      updateView,
      viewMonth,
      viewYear,
    ],
  );

  const weekdays = useMemo(() => {
    const zhSun = ["日", "一", "二", "三", "四", "五", "六"];
    const enSun = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const base = resolvedLocale.toLowerCase().startsWith("zh") ? zhSun : enSun;
    return resolvedFirstDay === "mon" ? [...base.slice(1), base[0]] : base;
  }, [resolvedFirstDay, resolvedLocale]);

  const cells = useMemo<CalendarCellDate[]>(() => {
    const firstDow = new Date(viewYear, viewMonth - 1, 1).getDay(); // 0=Sun..6=Sat
    const leadingCount = resolvedFirstDay === "mon" ? (firstDow + 6) % 7 : firstDow;
    const daysInCurr = getDaysInMonth(viewYear, viewMonth);

    const prevYear = viewMonth === 1 ? viewYear - 1 : viewYear;
    const prevMonth = viewMonth === 1 ? 12 : viewMonth - 1;
    const daysInPrev = getDaysInMonth(prevYear, prevMonth);

    const nextYear = viewMonth === 12 ? viewYear + 1 : viewYear;
    const nextMonth = viewMonth === 12 ? 1 : viewMonth + 1;

    const totalCells = leadingCount + daysInCurr <= 35 ? 35 : 42;
    const result: CalendarCellDate[] = [];

    for (let i = 0; i < totalCells; i += 1) {
      let y = viewYear;
      let m = viewMonth;
      let d = 1;
      let isOutsideMonth = false;

      if (i < leadingCount) {
        y = prevYear;
        m = prevMonth;
        d = daysInPrev - leadingCount + i + 1;
        isOutsideMonth = true;
      } else if (i < leadingCount + daysInCurr) {
        d = i - leadingCount + 1;
      } else {
        y = nextYear;
        m = nextMonth;
        d = i - leadingCount - daysInCurr + 1;
        isOutsideMonth = true;
      }

      const iso = formatCalendarDate(y, m, d);
      const outOfRange =
        (resolvedMinValue !== undefined && compareDates(iso, resolvedMinValue) < 0) ||
        (resolvedMaxValue !== undefined && compareDates(iso, resolvedMaxValue) > 0);
      const unavailable = Boolean(resolvedUnavailable?.(iso));

      result.push({
        value: iso,
        year: y,
        month: m,
        day: d,
        isOutsideMonth,
        isToday: iso === todayValue,
        isSelected: selectedValue === iso,
        isDisabled: resolvedDisabled || outOfRange,
        isUnavailable: unavailable,
      });
    }

    return result;
  }, [
    resolvedDisabled,
    resolvedFirstDay,
    resolvedMaxValue,
    resolvedMinValue,
    resolvedUnavailable,
    selectedValue,
    todayValue,
    viewMonth,
    viewYear,
  ]);

  const contextValue = useMemo<CalendarContextValue>(
    () => ({
      viewYear,
      viewMonth,
      selectedValue,
      todayValue,
      firstDayOfWeek: resolvedFirstDay,
      locale: resolvedLocale,
      isDisabled: resolvedDisabled,
      isReadOnly: resolvedReadOnly,
      isInvalid: resolvedInvalid,
      showYearPicker,
      setShowYearPicker,
      weekdays,
      cells,
      canGoPrev,
      canGoNext,
      goPrevMonth,
      goNextMonth,
      selectYear,
      selectDate,
    }),
    [
      viewYear,
      viewMonth,
      selectedValue,
      todayValue,
      resolvedFirstDay,
      resolvedLocale,
      resolvedDisabled,
      resolvedReadOnly,
      resolvedInvalid,
      showYearPicker,
      weekdays,
      cells,
      canGoPrev,
      canGoNext,
      goPrevMonth,
      goNextMonth,
      selectYear,
      selectDate,
    ],
  );

  const defaultContent = (
    <>
      <CalendarHeader>
        <CalendarHeading />
        <div className="nd-calendar__nav-group">
          <CalendarNavButton slot="previous" />
          <CalendarNavButton slot="next" />
        </div>
      </CalendarHeader>
      <CalendarGrid>
        <CalendarGridHeader />
        <CalendarGridBody />
      </CalendarGrid>
    </>
  );

  return (
    <CalendarContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="application"
        data-slot="calendar"
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={isInvalid ? "true" : undefined}
        className={cn(
          "nd-calendar",
          isDisabled && "nd-calendar--disabled",
          isInvalid && "nd-calendar--invalid",
          className,
        )}
        {...rest}
      >
        {children ?? defaultContent}
        {isInvalid && errorMessage && (
          <p role="alert" className="nd-calendar__error">
            {errorMessage}
          </p>
        )}
      </div>
    </CalendarContext.Provider>
  );
}

CalendarRoot.displayName = "NextDesign.Calendar";

/**
 * Accessible compound Calendar component following HeroUI v3 anatomy
 * (Calendar.Header, Calendar.Heading, Calendar.NavButton, Calendar.Grid,
 * Calendar.GridHeader, Calendar.HeaderCell, Calendar.GridBody, Calendar.Cell,
 * Calendar.CellIndicator).
 */
export const Calendar = Object.assign(CalendarRoot, {
  Header: CalendarHeader,
  Heading: CalendarHeading,
  NavButton: CalendarNavButton,
  Grid: CalendarGrid,
  GridHeader: CalendarGridHeader,
  HeaderCell: CalendarHeaderCell,
  GridBody: CalendarGridBody,
  Cell: CalendarCell,
  CellIndicator: CalendarCellIndicator,
});

export {
  CalendarCell,
  CalendarCellIndicator,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeader,
  CalendarHeaderCell,
  CalendarHeading,
  CalendarNavButton,
};
