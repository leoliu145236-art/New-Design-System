import {
  useCallback,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  formatCalendarDate,
  getTodayCalendarDate,
  parseCalendarDate,
  type CalendarDateValue,
  type CalendarFirstDayOfWeek,
} from "../Calendar/Calendar";
import {
  useDateRangePickerContext,
  type DateRangeValue,
} from "./DateRangePickerContext";

export interface RangeCalendarProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled selected date range. */
  value?: DateRangeValue | null;
  /** Default selected date range (uncontrolled). */
  defaultValue?: DateRangeValue;
  /** Handler called when a complete range is selected. */
  onChange?: (value: DateRangeValue) => void;
  /** Minimum selectable date (`YYYY-MM-DD`). */
  minValue?: CalendarDateValue;
  /** Maximum selectable date (`YYYY-MM-DD`). */
  maxValue?: CalendarDateValue;
  /** Callback returning true for dates that cannot be selected. */
  isDateUnavailable?: (date: CalendarDateValue) => boolean;
  /** First day of week column. */
  firstDayOfWeek?: CalendarFirstDayOfWeek;
  /** Locale for month heading formatting. */
  locale?: string;
  /** Number of visible months displayed side-by-side (`1` or `2`). Defaults to `1`. */
  visibleMonths?: 1 | 2;
  /** Validation error message displayed below the calendar when invalid. */
  errorMessage?: ReactNode;
  /** Whether the range calendar is disabled. */
  isDisabled?: boolean;
  /** Whether the range calendar is read-only. */
  isReadOnly?: boolean;
  /** Whether the range calendar is in an invalid state. */
  isInvalid?: boolean;
  ref?: Ref<HTMLDivElement>;
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function compareDates(a: CalendarDateValue, b: CalendarDateValue): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/**
 * Contiguous date-range calendar component supporting two-click range selection
 * with live hover preview. Syncs automatically when nested inside `DateRangePicker.Popover`.
 */
export function RangeCalendar({
  value: controlledValue,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  isDateUnavailable,
  firstDayOfWeek,
  locale,
  visibleMonths = 1,
  errorMessage,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  className,
  ref,
  ...rest
}: RangeCalendarProps) {
  const picker = useDateRangePickerContext();
  const todayValue = useMemo(() => getTodayCalendarDate(), []);

  const [uncontrolledValue, setUncontrolledValue] = useState<DateRangeValue | null>(
    defaultValue ?? null,
  );
  const [anchorDate, setAnchorDate] = useState<CalendarDateValue | null>(null);
  const [hoveredDate, setHoveredDate] = useState<CalendarDateValue | null>(null);
  const [showYearPicker, setShowYearPicker] = useState(false);

  const selectedRange =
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
    parseCalendarDate(selectedRange?.start) ?? parseCalendarDate(todayValue)!;

  const [view, setView] = useState<{ year: number; month: number }>({
    year: initialFocus.year,
    month: initialFocus.month,
  });

  const activeRange = useMemo<DateRangeValue | null>(() => {
    if (anchorDate) {
      const target = hoveredDate ?? anchorDate;
      return compareDates(anchorDate, target) <= 0
        ? { start: anchorDate, end: target }
        : { start: target, end: anchorDate };
    }
    return selectedRange;
  }, [anchorDate, hoveredDate, selectedRange]);

  const canGoPrev = useMemo(() => {
    if (!resolvedMinValue) return true;
    const prevYear = view.month === 1 ? view.year - 1 : view.year;
    const prevMonth = view.month === 1 ? 12 : view.month - 1;
    const lastDayOfPrev = formatCalendarDate(
      prevYear,
      prevMonth,
      getDaysInMonth(prevYear, prevMonth),
    );
    return compareDates(lastDayOfPrev, resolvedMinValue) >= 0;
  }, [resolvedMinValue, view.month, view.year]);

  const canGoNext = useMemo(() => {
    if (!resolvedMaxValue) return true;
    const nextYear = view.month === 12 ? view.year + 1 : view.year;
    const nextMonth = view.month === 12 ? 1 : view.month + 1;
    const firstDayOfNext = formatCalendarDate(nextYear, nextMonth, 1);
    return compareDates(firstDayOfNext, resolvedMaxValue) <= 0;
  }, [resolvedMaxValue, view.month, view.year]);

  const goPrevMonth = useCallback(() => {
    if (!canGoPrev) return;
    setView((prev) =>
      prev.month === 1
        ? { year: prev.year - 1, month: 12 }
        : { year: prev.year, month: prev.month - 1 },
    );
  }, [canGoPrev]);

  const goNextMonth = useCallback(() => {
    if (!canGoNext) return;
    setView((prev) =>
      prev.month === 12
        ? { year: prev.year + 1, month: 1 }
        : { year: prev.year, month: prev.month + 1 },
    );
  }, [canGoNext]);

  const handleCellClick = (iso: CalendarDateValue) => {
    if (resolvedDisabled || resolvedReadOnly) return;

    if (!anchorDate) {
      setAnchorDate(iso);
      setHoveredDate(iso);
      return;
    }

    const nextRange: DateRangeValue =
      compareDates(anchorDate, iso) <= 0
        ? { start: anchorDate, end: iso }
        : { start: iso, end: anchorDate };

    setAnchorDate(null);
    setHoveredDate(null);

    if (controlledValue === undefined && !picker) {
      setUncontrolledValue(nextRange);
    }
    if (picker && controlledValue === undefined) {
      picker.selectRangeFromCalendar(nextRange);
    }
    onChange?.(nextRange);
  };

  const nextMonthView = useMemo(
    () =>
      view.month === 12
        ? { year: view.year + 1, month: 1 }
        : { year: view.year, month: view.month + 1 },
    [view.month, view.year],
  );

  const formatMonthTitle = useCallback(
    (y: number, m: number) => {
      try {
        return new Intl.DateTimeFormat(resolvedLocale, {
          year: "numeric",
          month: "long",
        }).format(new Date(y, m - 1, 1));
      } catch {
        return `${y}年${m}月`;
      }
    },
    [resolvedLocale],
  );

  const headingText = useMemo(
    () =>
      visibleMonths === 2
        ? `${formatMonthTitle(view.year, view.month)} – ${formatMonthTitle(nextMonthView.year, nextMonthView.month)}`
        : formatMonthTitle(view.year, view.month),
    [formatMonthTitle, nextMonthView.month, nextMonthView.year, view.month, view.year, visibleMonths],
  );

  const weekdays = useMemo(() => {
    const zhSun = ["日", "一", "二", "三", "四", "五", "六"];
    const enSun = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const base = resolvedLocale.toLowerCase().startsWith("zh") ? zhSun : enSun;
    return resolvedFirstDay === "mon" ? [...base.slice(1), base[0]] : base;
  }, [resolvedFirstDay, resolvedLocale]);

  const buildMonthCells = useCallback(
    (targetYear: number, targetMonth: number) => {
      const firstDow = new Date(targetYear, targetMonth - 1, 1).getDay();
      const leadingCount = resolvedFirstDay === "mon" ? (firstDow + 6) % 7 : firstDow;
      const daysInCurr = getDaysInMonth(targetYear, targetMonth);

      const prevYear = targetMonth === 1 ? targetYear - 1 : targetYear;
      const prevMonth = targetMonth === 1 ? 12 : targetMonth - 1;
      const daysInPrev = getDaysInMonth(prevYear, prevMonth);

      const nextYear = targetMonth === 12 ? targetYear + 1 : targetYear;
      const nextMonth = targetMonth === 12 ? 1 : targetMonth + 1;

      const totalCells = leadingCount + daysInCurr <= 35 ? 35 : 42;
      const list = [];

      for (let i = 0; i < totalCells; i += 1) {
        let y = targetYear;
        let m = targetMonth;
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

        const isStart = Boolean(activeRange && iso === activeRange.start);
        const isEnd = Boolean(activeRange && iso === activeRange.end);
        const inRange = Boolean(
          activeRange &&
            compareDates(iso, activeRange.start) >= 0 &&
            compareDates(iso, activeRange.end) <= 0,
        );

        list.push({
          value: iso,
          day: d,
          isOutsideMonth,
          isToday: iso === todayValue,
          isDisabled: resolvedDisabled || outOfRange,
          isUnavailable: unavailable,
          isStart,
          isEnd,
          inRange,
        });
      }

      return list;
    },
    [
      activeRange,
      resolvedDisabled,
      resolvedFirstDay,
      resolvedMaxValue,
      resolvedMinValue,
      resolvedUnavailable,
      todayValue,
    ],
  );

  const monthPanes = useMemo(
    () =>
      visibleMonths === 2
        ? [
            {
              key: `${view.year}-${view.month}`,
              label: formatMonthTitle(view.year, view.month),
              cells: buildMonthCells(view.year, view.month),
            },
            {
              key: `${nextMonthView.year}-${nextMonthView.month}`,
              label: formatMonthTitle(nextMonthView.year, nextMonthView.month),
              cells: buildMonthCells(nextMonthView.year, nextMonthView.month),
            },
          ]
        : [
            {
              key: `${view.year}-${view.month}`,
              label: formatMonthTitle(view.year, view.month),
              cells: buildMonthCells(view.year, view.month),
            },
          ],
    [
      buildMonthCells,
      formatMonthTitle,
      nextMonthView.month,
      nextMonthView.year,
      view.month,
      view.year,
      visibleMonths,
    ],
  );

  return (
    <div
      ref={ref}
      role="application"
      data-slot="range-calendar"
      data-disabled={resolvedDisabled ? "true" : undefined}
      data-readonly={resolvedReadOnly ? "true" : undefined}
      data-invalid={resolvedInvalid ? "true" : undefined}
      className={cn(
        "nd-range-calendar",
        visibleMonths === 2 && "nd-range-calendar--multi",
        resolvedDisabled && "nd-range-calendar--disabled",
        className,
      )}
      {...rest}
    >
      <div className="nd-calendar__header">
        <button
          type="button"
          className="nd-calendar__heading"
          disabled={resolvedDisabled}
          data-open={showYearPicker ? "true" : undefined}
          onClick={() => setShowYearPicker((prev) => !prev)}
        >
          <span>{headingText}</span>
          <span className="nd-calendar__heading-chevron">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        <div className="nd-calendar__nav-group">
          <button
            type="button"
            className="nd-calendar__nav-btn"
            aria-label="上个月"
            disabled={resolvedDisabled || !canGoPrev}
            onClick={goPrevMonth}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="nd-calendar__nav-btn"
            aria-label="下个月"
            disabled={resolvedDisabled || !canGoNext}
            onClick={goNextMonth}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {showYearPicker ? (
        <div className="nd-calendar__year-grid" role="grid" aria-label="选择年份">
          {Array.from({ length: 12 }, (_, idx) => view.year - 5 + idx).map((year) => (
            <button
              key={year}
              type="button"
              data-selected={year === view.year ? "true" : undefined}
              className="nd-calendar__year-btn"
              onClick={() => {
                setView((prev) => ({ ...prev, year }));
                setShowYearPicker(false);
              }}
            >
              {year}
            </button>
          ))}
        </div>
      ) : (
        <div className={visibleMonths === 2 ? "nd-range-calendar__months" : undefined}>
          {monthPanes.map((pane) => (
            <div
              key={pane.key}
              className={visibleMonths === 2 ? "nd-range-calendar__month-pane" : "nd-calendar__grid"}
              role="grid"
            >
              {visibleMonths === 2 && (
                <div className="nd-range-calendar__month-label">{pane.label}</div>
              )}
              <div className="nd-calendar__grid-header" role="row">
                {weekdays.map((day, idx) => (
                  <div key={`${day}-${idx}`} role="columnheader" className="nd-calendar__header-cell">
                    {day}
                  </div>
                ))}
              </div>

              <div
                className="nd-range-calendar__grid-body"
                role="rowgroup"
                onMouseLeave={() => {
                  if (anchorDate) setHoveredDate(anchorDate);
                }}
              >
                {pane.cells.map((cell) => {
                  const isBlocked = cell.isDisabled || cell.isUnavailable;
                  const isEdge = cell.isStart || cell.isEnd;
                  return (
                    <div
                      key={cell.value}
                      className="nd-range-calendar__cell-wrap"
                      data-in-range={cell.inRange ? "true" : undefined}
                      data-range-start={cell.isStart ? "true" : undefined}
                      data-range-end={cell.isEnd ? "true" : undefined}
                      data-invalid={resolvedInvalid ? "true" : undefined}
                    >
                      <button
                        type="button"
                        role="gridcell"
                        aria-label={cell.value}
                        aria-selected={cell.inRange}
                        aria-disabled={isBlocked || undefined}
                        disabled={isBlocked}
                        data-outside-month={cell.isOutsideMonth ? "true" : undefined}
                        data-today={cell.isToday ? "true" : undefined}
                        data-in-range={cell.inRange ? "true" : undefined}
                        data-range-edge={isEdge ? "true" : undefined}
                        data-disabled={cell.isDisabled ? "true" : undefined}
                        data-unavailable={cell.isUnavailable ? "true" : undefined}
                        data-readonly={resolvedReadOnly ? "true" : undefined}
                        data-invalid={resolvedInvalid ? "true" : undefined}
                        className="nd-range-calendar__cell"
                        onMouseEnter={() => {
                          if (anchorDate && !isBlocked) {
                            setHoveredDate(cell.value);
                          }
                        }}
                        onClick={() => handleCellClick(cell.value)}
                      >
                        {cell.day}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {anchorDate && (
        <p className="nd-range-calendar__hint">
          已选起始：{anchorDate}，请继续点选结束日期
        </p>
      )}
      {resolvedInvalid && errorMessage && (
        <p role="alert" className="nd-calendar__error">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

RangeCalendar.displayName = "NextDesign.RangeCalendar";
