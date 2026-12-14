import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import type { CalendarDateValue, CalendarFirstDayOfWeek } from "../Calendar/Calendar";
import { DateField } from "../DateField/DateField";
import { getFormFieldError, useFormContext } from "../Form/FormContext";
import {
  DateRangePickerContext,
  useDateRangePickerContext,
  type DateRangePickerContextValue,
  type DateRangeValue,
} from "./DateRangePickerContext";
import "./DateRangePicker.css";

export type { DateRangeValue } from "./DateRangePickerContext";

export interface DateRangePickerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled selected date range (`{ start, end }`). */
  value?: DateRangeValue | null;
  /** Default selected date range (uncontrolled). */
  defaultValue?: DateRangeValue;
  /** Handler called when a valid date range is selected or cleared. */
  onChange?: (value: DateRangeValue | null) => void;
  /** Controlled popover open state. */
  isOpen?: boolean;
  /** Default popover open state. */
  defaultOpen?: boolean;
  /** Handler called when popover open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Minimum selectable date (`YYYY-MM-DD`). */
  minValue?: CalendarDateValue;
  /** Maximum selectable date (`YYYY-MM-DD`). */
  maxValue?: CalendarDateValue;
  /** Callback returning true for dates that cannot be selected. */
  isDateUnavailable?: (date: CalendarDateValue) => boolean;
  /** First day of week in the popup calendar. Defaults to `"sun"`. */
  firstDayOfWeek?: CalendarFirstDayOfWeek;
  /** Locale for calendar heading formatting. Defaults to `"zh-CN"`. */
  locale?: string;
  /** Whether the picker fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether the picker is disabled. */
  isDisabled?: boolean;
  /** Whether the picker is read-only. */
  isReadOnly?: boolean;
  /** Whether the picker is in an invalid state. */
  isInvalid?: boolean;
  /** Whether a range selection is required for form submission. */
  isRequired?: boolean;
  /** Field name used for Form validationErrors lookup. */
  name?: string;
  /** Native hidden input name for start date. Defaults to `${name}Start` when `name` is set. */
  startName?: string;
  /** Native hidden input name for end date. Defaults to `${name}End` when `name` is set. */
  endName?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DateRangePickerGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DateRangePickerInputProps extends HTMLAttributes<HTMLDivElement> {
  /** Which boundary of the range this segmented input edits. */
  slot: "start" | "end";
  ref?: Ref<HTMLDivElement>;
}

export interface DateRangePickerSeparatorProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DateRangePickerTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface DateRangePickerTriggerIndicatorProps
  extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DateRangePickerPopoverProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function DefaultCalendarIconSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="3"
        width="12"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5 1.75V4M11 1.75V4M2 6.5H14"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DateRangePickerGroup({
  className,
  children,
  ref,
  ...rest
}: DateRangePickerGroupProps) {
  const ctx = useDateRangePickerContext();

  return (
    <div
      ref={ref}
      role="group"
      data-slot="date-range-picker-group"
      data-full-width={ctx?.fullWidth ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-readonly={ctx?.isReadOnly ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      className={cn(
        "nd-date-range-picker__group",
        ctx?.fullWidth && "nd-date-range-picker__group--full-width",
        ctx?.isDisabled && "nd-date-range-picker__group--disabled",
        ctx?.isReadOnly && "nd-date-range-picker__group--readonly",
        ctx?.isInvalid && "nd-date-range-picker__group--invalid",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

DateRangePickerGroup.displayName = "NextDesign.DateRangePicker.Group";

function DateRangePickerInput({ slot, className, ref, ...rest }: DateRangePickerInputProps) {
  const ctx = useDateRangePickerContext();
  const isStart = slot === "start";
  const slotValue = isStart ? ctx?.startDraft ?? null : ctx?.endDraft ?? null;

  return (
    <div ref={ref} data-slot={`date-range-input-${slot}`} className={className} {...rest}>
      <DateField
        value={slotValue}
        onChange={(next) => {
          if (isStart) {
            ctx?.setStartDraft(next);
          } else {
            ctx?.setEndDraft(next);
          }
        }}
        isDisabled={ctx?.isDisabled}
        isReadOnly={ctx?.isReadOnly}
        isInvalid={ctx?.isInvalid}
      >
        <DateField.Input>
          {(segment) => <DateField.Segment segment={segment} />}
        </DateField.Input>
      </DateField>
    </div>
  );
}

DateRangePickerInput.displayName = "NextDesign.DateRangePicker.Input";

function DateRangePickerRangeSeparator({
  className,
  children,
  ref,
  ...rest
}: DateRangePickerSeparatorProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="date-range-picker-separator"
      className={cn("nd-date-range-picker__separator", className)}
      {...rest}
    >
      {children ?? "–"}
    </span>
  );
}

DateRangePickerRangeSeparator.displayName = "NextDesign.DateRangePicker.RangeSeparator";

function DateRangePickerTrigger({
  className,
  children,
  disabled,
  onClick,
  ref,
  ...rest
}: DateRangePickerTriggerProps) {
  const ctx = useDateRangePickerContext();
  const isBtnDisabled = Boolean(disabled || ctx?.isDisabled || ctx?.isReadOnly);

  return (
    <button
      ref={ref}
      type="button"
      aria-label="打开日期范围选择面板"
      aria-haspopup="dialog"
      aria-expanded={ctx?.isOpen ?? false}
      disabled={isBtnDisabled}
      data-slot="date-range-picker-trigger"
      data-open={ctx?.isOpen ? "true" : undefined}
      className={cn("nd-date-picker__trigger", className)}
      onClick={(e) => {
        if (!isBtnDisabled) {
          ctx?.toggleOpen();
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? <DateRangePickerTriggerIndicator />}
    </button>
  );
}

DateRangePickerTrigger.displayName = "NextDesign.DateRangePicker.Trigger";

function DateRangePickerTriggerIndicator({
  className,
  children,
  ref,
  ...rest
}: DateRangePickerTriggerIndicatorProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="date-range-picker-trigger-indicator"
      className={cn("nd-date-picker__trigger-indicator", className)}
      {...rest}
    >
      {children ?? <DefaultCalendarIconSvg />}
    </span>
  );
}

DateRangePickerTriggerIndicator.displayName =
  "NextDesign.DateRangePicker.TriggerIndicator";

function DateRangePickerPopover({
  className,
  children,
  ref,
  ...rest
}: DateRangePickerPopoverProps) {
  const ctx = useDateRangePickerContext();
  if (!ctx?.isOpen) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="选择日期范围"
      data-slot="date-range-picker-popover"
      className={cn("nd-date-range-picker__popover", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

DateRangePickerPopover.displayName = "NextDesign.DateRangePicker.Popover";

function DateRangePickerRoot({
  value: controlledValue,
  defaultValue,
  onChange,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  minValue,
  maxValue,
  isDateUnavailable,
  firstDayOfWeek = "sun",
  locale = "zh-CN",
  fullWidth = false,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  name,
  startName,
  endName,
  className,
  children,
  ref,
  ...rest
}: DateRangePickerProps) {
  const form = useFormContext();
  const containerRef = useRef<HTMLDivElement>(null);

  const isValueControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<DateRangeValue | null>(
    defaultValue ?? null,
  );
  const currentValue = isValueControlled ? (controlledValue ?? null) : uncontrolledValue;

  const [startDraft, setStartDraftState] = useState<CalendarDateValue | null>(
    currentValue?.start ?? null,
  );
  const [endDraft, setEndDraftState] = useState<CalendarDateValue | null>(
    currentValue?.end ?? null,
  );
  const [lastSynced, setLastSynced] = useState<DateRangeValue | null>(currentValue);

  if (
    currentValue?.start !== lastSynced?.start ||
    currentValue?.end !== lastSynced?.end
  ) {
    setLastSynced(currentValue);
    setStartDraftState(currentValue?.start ?? null);
    setEndDraftState(currentValue?.end ?? null);
  }

  const isOpenControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const currentOpen = isOpenControlled ? controlledOpen : uncontrolledOpen;

  const setIsOpen = useCallback(
    (next: boolean) => {
      if (!isOpenControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isOpenControlled, onOpenChange],
  );

  const toggleOpen = useCallback(() => {
    setIsOpen(!currentOpen);
  }, [currentOpen, setIsOpen]);

  const commitDrafts = useCallback(
    (nextStart: CalendarDateValue | null, nextEnd: CalendarDateValue | null) => {
      if (nextStart && nextEnd) {
        const ordered: DateRangeValue =
          nextStart <= nextEnd
            ? { start: nextStart, end: nextEnd }
            : { start: nextEnd, end: nextStart };
        if (!isValueControlled) {
          setUncontrolledValue(ordered);
        }
        onChange?.(ordered);
      } else if (!nextStart && !nextEnd) {
        if (!isValueControlled) {
          setUncontrolledValue(null);
        }
        onChange?.(null);
      }
    },
    [isValueControlled, onChange],
  );

  const setStartDraft = useCallback(
    (nextStart: CalendarDateValue | null) => {
      setStartDraftState(nextStart);
      commitDrafts(nextStart, endDraft);
    },
    [commitDrafts, endDraft],
  );

  const setEndDraft = useCallback(
    (nextEnd: CalendarDateValue | null) => {
      setEndDraftState(nextEnd);
      commitDrafts(startDraft, nextEnd);
    },
    [commitDrafts, startDraft],
  );

  const selectRangeFromCalendar = useCallback(
    (range: DateRangeValue) => {
      setStartDraftState(range.start);
      setEndDraftState(range.end);
      if (!isValueControlled) {
        setUncontrolledValue(range);
      }
      onChange?.(range);
      setIsOpen(false);
    },
    [isValueControlled, onChange, setIsOpen],
  );

  useEffect(() => {
    if (!currentOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const root = containerRef.current;
      if (root && !root.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentOpen, setIsOpen]);

  const outOfRange = useMemo(() => {
    if (!currentValue) return false;
    if (minValue && currentValue.start < minValue) return true;
    if (maxValue && currentValue.end > maxValue) return true;
    return false;
  }, [currentValue, maxValue, minValue]);

  const formError = getFormFieldError(form?.validationErrors, name);
  const resolvedInvalid = Boolean(isInvalid || outOfRange || formError);

  const resolvedStartName = startName ?? (name ? `${name}Start` : undefined);
  const resolvedEndName = endName ?? (name ? `${name}End` : undefined);

  const contextValue = useMemo<DateRangePickerContextValue>(
    () => ({
      name,
      startName: resolvedStartName,
      endName: resolvedEndName,
      isOpen: currentOpen,
      setIsOpen,
      toggleOpen,
      value: currentValue,
      startDraft,
      endDraft,
      setStartDraft,
      setEndDraft,
      selectRangeFromCalendar,
      minValue,
      maxValue,
      isDateUnavailable,
      firstDayOfWeek,
      locale,
      fullWidth,
      isDisabled,
      isReadOnly,
      isInvalid: resolvedInvalid,
      isRequired,
    }),
    [
      name,
      resolvedStartName,
      resolvedEndName,
      currentOpen,
      setIsOpen,
      toggleOpen,
      currentValue,
      startDraft,
      endDraft,
      setStartDraft,
      setEndDraft,
      selectRangeFromCalendar,
      minValue,
      maxValue,
      isDateUnavailable,
      firstDayOfWeek,
      locale,
      fullWidth,
      isDisabled,
      isReadOnly,
      resolvedInvalid,
      isRequired,
    ],
  );

  const assignRef = (node: HTMLDivElement | null) => {
    (containerRef as { current: HTMLDivElement | null }).current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  return (
    <DateRangePickerContext.Provider value={contextValue}>
      <div
        ref={assignRef}
        data-slot="date-range-picker"
        data-open={currentOpen ? "true" : undefined}
        data-full-width={fullWidth ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-invalid={resolvedInvalid ? "true" : undefined}
        className={cn(
          "nd-date-range-picker",
          fullWidth && "nd-date-range-picker--full-width",
          isDisabled && "nd-date-range-picker--disabled",
          className,
        )}
        {...rest}
      >
        {resolvedStartName && (
          <input type="hidden" name={resolvedStartName} value={currentValue?.start ?? ""} />
        )}
        {resolvedEndName && (
          <input type="hidden" name={resolvedEndName} value={currentValue?.end ?? ""} />
        )}
        {children}
      </div>
    </DateRangePickerContext.Provider>
  );
}

DateRangePickerRoot.displayName = "NextDesign.DateRangePicker";

/**
 * Compound DateRangePicker component following HeroUI v3 anatomy
 * (DateRangePicker, Group, Input, RangeSeparator, Trigger, TriggerIndicator, Popover)
 * paired seamlessly with RangeCalendar.
 */
export const DateRangePicker = Object.assign(DateRangePickerRoot, {
  Group: DateRangePickerGroup,
  Input: DateRangePickerInput,
  RangeSeparator: DateRangePickerRangeSeparator,
  Trigger: DateRangePickerTrigger,
  TriggerIndicator: DateRangePickerTriggerIndicator,
  Popover: DateRangePickerPopover,
});

export {
  DateRangePickerGroup,
  DateRangePickerInput,
  DateRangePickerPopover,
  DateRangePickerRangeSeparator,
  DateRangePickerTrigger,
  DateRangePickerTriggerIndicator,
};
