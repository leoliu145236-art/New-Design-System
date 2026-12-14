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
import { DateField, type DateFieldVariant } from "../DateField/DateField";
import {
  DatePickerContext,
  useDatePickerContext,
  type DatePickerContextValue,
} from "./DatePickerContext";
import "./DatePicker.css";

export interface DatePickerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled ISO date string (`YYYY-MM-DD`). */
  value?: CalendarDateValue | null;
  /** Default ISO date string (uncontrolled, `YYYY-MM-DD`). */
  defaultValue?: CalendarDateValue;
  /** Handler called when the selected date changes via keyboard input or calendar selection. */
  onChange?: (value: CalendarDateValue | null) => void;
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
  /** Visual variant. */
  variant?: DateFieldVariant;
  /** Whether the picker fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether the picker is disabled. */
  isDisabled?: boolean;
  /** Whether the picker is read-only. */
  isReadOnly?: boolean;
  /** Whether the picker is in an invalid state. */
  isInvalid?: boolean;
  /** Whether a date is required for form submission. */
  isRequired?: boolean;
  /** Native form input name attribute. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DatePickerTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface DatePickerTriggerIndicatorProps
  extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DatePickerPopoverProps extends HTMLAttributes<HTMLDivElement> {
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
      <path d="M5 1.75V4M11 1.75V4M2 6.5H14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function DatePickerTrigger({
  className,
  children,
  disabled,
  onClick,
  ref,
  ...rest
}: DatePickerTriggerProps) {
  const ctx = useDatePickerContext();
  const isBtnDisabled = Boolean(disabled || ctx?.isDisabled || ctx?.isReadOnly);

  return (
    <button
      ref={ref}
      type="button"
      aria-label="打开日历选择面板"
      aria-haspopup="dialog"
      aria-expanded={ctx?.isOpen ?? false}
      disabled={isBtnDisabled}
      data-slot="date-picker-trigger"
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
      {children ?? <DatePickerTriggerIndicator />}
    </button>
  );
}

DatePickerTrigger.displayName = "NextDesign.DatePicker.Trigger";

function DatePickerTriggerIndicator({
  className,
  children,
  ref,
  ...rest
}: DatePickerTriggerIndicatorProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="date-picker-trigger-indicator"
      className={cn("nd-date-picker__trigger-indicator", className)}
      {...rest}
    >
      {children ?? <DefaultCalendarIconSvg />}
    </span>
  );
}

DatePickerTriggerIndicator.displayName = "NextDesign.DatePicker.TriggerIndicator";

function DatePickerPopover({
  className,
  children,
  ref,
  ...rest
}: DatePickerPopoverProps) {
  const ctx = useDatePickerContext();
  if (!ctx?.isOpen) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="选择日期"
      data-slot="date-picker-popover"
      className={cn("nd-date-picker__popover", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

DatePickerPopover.displayName = "NextDesign.DatePicker.Popover";

function DatePickerRoot({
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
  variant = "primary",
  fullWidth = false,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  name,
  className,
  children,
  ref,
  ...rest
}: DatePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const isValueControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<CalendarDateValue | null>(
    defaultValue ?? null,
  );
  const currentValue = isValueControlled ? (controlledValue ?? null) : uncontrolledValue;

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

  const handleFieldChange = useCallback(
    (next: CalendarDateValue | null) => {
      if (!isValueControlled) {
        setUncontrolledValue(next);
      }
      onChange?.(next);
    },
    [isValueControlled, onChange],
  );

  const selectFromCalendar = useCallback(
    (nextDate: CalendarDateValue) => {
      if (!isValueControlled) {
        setUncontrolledValue(nextDate);
      }
      onChange?.(nextDate);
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

  const contextValue = useMemo<DatePickerContextValue>(
    () => ({
      isOpen: currentOpen,
      setIsOpen,
      toggleOpen,
      value: currentValue,
      selectFromCalendar,
      minValue,
      maxValue,
      isDateUnavailable,
      isDisabled,
      isReadOnly,
      isInvalid,
      firstDayOfWeek,
      locale,
    }),
    [
      currentOpen,
      setIsOpen,
      toggleOpen,
      currentValue,
      selectFromCalendar,
      minValue,
      maxValue,
      isDateUnavailable,
      isDisabled,
      isReadOnly,
      isInvalid,
      firstDayOfWeek,
      locale,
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
    <DatePickerContext.Provider value={contextValue}>
      <div
        ref={assignRef}
        data-slot="date-picker"
        data-open={currentOpen ? "true" : undefined}
        data-full-width={fullWidth ? "true" : undefined}
        className={cn(
          "nd-date-picker",
          fullWidth && "nd-date-picker--full-width",
          className,
        )}
        {...rest}
      >
        <DateField
          name={name}
          value={currentValue}
          onChange={handleFieldChange}
          minValue={minValue}
          maxValue={maxValue}
          variant={variant}
          fullWidth={fullWidth}
          isDisabled={isDisabled}
          isReadOnly={isReadOnly}
          isInvalid={isInvalid}
          isRequired={isRequired}
        >
          {children}
        </DateField>
      </div>
    </DatePickerContext.Provider>
  );
}

DatePickerRoot.displayName = "NextDesign.DatePicker";

/**
 * Compound DatePicker component following HeroUI v3 anatomy
 * (DatePicker, DatePicker.Trigger, DatePicker.TriggerIndicator, DatePicker.Popover)
 * composing seamlessly with DateField and Calendar.
 */
export const DatePicker = Object.assign(DatePickerRoot, {
  Trigger: DatePickerTrigger,
  TriggerIndicator: DatePickerTriggerIndicator,
  Popover: DatePickerPopover,
});

export {
  DatePickerPopover,
  DatePickerTrigger,
  DatePickerTriggerIndicator,
};
