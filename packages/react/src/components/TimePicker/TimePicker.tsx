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
import { Button } from "../Button/Button";
import {
  TimeField,
  type TimeFieldHourCycle,
} from "../TimeField/TimeField";
import {
  TimePickerContext,
  useTimePickerContext,
  type TimePickerContextValue,
  type TimePickerGranularity,
} from "./TimePickerContext";
import "./TimePicker.css";

export type { TimePickerGranularity } from "./TimePickerContext";

interface ParsedTime {
  hour: number | null;
  minute: number | null;
  second: number | null;
}

function parseTime(value: string | null | undefined): ParsedTime {
  if (!value) return { hour: null, minute: null, second: null };
  const match = /^(\d{2})(?::(\d{2}))?(?::(\d{2}))?$/.exec(value.trim());
  if (!match) return { hour: null, minute: null, second: null };
  return {
    hour: Math.min(Math.max(Number(match[1]), 0), 23),
    minute: match[2] !== undefined ? Math.min(Math.max(Number(match[2]), 0), 59) : null,
    second: match[3] !== undefined ? Math.min(Math.max(Number(match[3]), 0), 59) : null,
  };
}

function toSeconds(value: string | undefined): number | null {
  if (!value) return null;
  const p = parseTime(value);
  if (p.hour === null) return null;
  return p.hour * 3600 + (p.minute ?? 0) * 60 + (p.second ?? 0);
}

function formatTime(
  hour: number,
  minute: number,
  second: number,
  granularity: TimePickerGranularity,
): string {
  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  if (granularity === "minute") return `${hh}:${mm}`;
  const ss = String(second).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export interface TimePickerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled 24-hour ISO time string (`HH:mm` or `HH:mm:ss`). */
  value?: string | null;
  /** Default 24-hour ISO time string (uncontrolled). */
  defaultValue?: string;
  /** Handler called when the selected time changes via input or panel selection. */
  onChange?: (value: string | null) => void;
  /** Controlled popover open state. */
  isOpen?: boolean;
  /** Default popover open state. */
  defaultOpen?: boolean;
  /** Handler called when popover open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Minimum selectable time (`HH:mm` or `HH:mm:ss`). */
  minValue?: string;
  /** Maximum selectable time (`HH:mm` or `HH:mm:ss`). */
  maxValue?: string;
  /** Smallest displayed unit: `"minute"` (default) or `"second"`. */
  granularity?: TimePickerGranularity;
  /** 12-hour (上午/下午) or 24-hour clock format. Defaults to `24`. */
  hourCycle?: TimeFieldHourCycle;
  /** Step interval for minute options in the popup panel. Defaults to `1`. */
  minuteStep?: number;
  /** Step interval for second options in the popup panel. Defaults to `1`. */
  secondStep?: number;
  /** Whether the picker fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether the picker is disabled. */
  isDisabled?: boolean;
  /** Whether the picker is read-only. */
  isReadOnly?: boolean;
  /** Whether the picker is in an invalid state. */
  isInvalid?: boolean;
  /** Whether a time is required for form submission. */
  isRequired?: boolean;
  /** Native form input name attribute. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TimePickerTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface TimePickerTriggerIndicatorProps
  extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface TimePickerPopoverProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TimePickerPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Show the "此刻" quick action button in the footer. Defaults to `true`. */
  showNow?: boolean;
  /** Show the "清除" quick action button in the footer. Defaults to `true`. */
  showClear?: boolean;
  /** Show the "确定" button in the footer. Defaults to `true`. */
  showConfirm?: boolean;
  ref?: Ref<HTMLDivElement>;
}

function DefaultClockIconSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 4.75V8.25L10.5 9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TimePickerTrigger({
  className,
  children,
  disabled,
  onClick,
  ref,
  ...rest
}: TimePickerTriggerProps) {
  const ctx = useTimePickerContext();
  const isBtnDisabled = Boolean(disabled || ctx?.isDisabled || ctx?.isReadOnly);

  return (
    <button
      ref={ref}
      type="button"
      aria-label="打开时间选择面板"
      aria-haspopup="dialog"
      aria-expanded={ctx?.isOpen ?? false}
      disabled={isBtnDisabled}
      data-slot="time-picker-trigger"
      data-open={ctx?.isOpen ? "true" : undefined}
      className={cn("nd-time-picker__trigger", className)}
      onClick={(e) => {
        if (!isBtnDisabled) {
          ctx?.toggleOpen();
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? <TimePickerTriggerIndicator />}
    </button>
  );
}

TimePickerTrigger.displayName = "NextDesign.TimePicker.Trigger";

function TimePickerTriggerIndicator({
  className,
  children,
  ref,
  ...rest
}: TimePickerTriggerIndicatorProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="time-picker-trigger-indicator"
      className={cn("nd-time-picker__trigger-indicator", className)}
      {...rest}
    >
      {children ?? <DefaultClockIconSvg />}
    </span>
  );
}

TimePickerTriggerIndicator.displayName = "NextDesign.TimePicker.TriggerIndicator";

function TimePickerPanel({
  showNow = true,
  showClear = false,
  showConfirm = true,
  className,
  ref,
  ...rest
}: TimePickerPanelProps) {
  const ctx = useTimePickerContext();
  const panelRef = useRef<HTMLDivElement>(null);

  const granularity = ctx?.granularity ?? "minute";
  const hourCycle = ctx?.hourCycle ?? 24;
  const minuteStep = Math.max(1, Math.min(30, ctx?.minuteStep ?? 1));
  const secondStep = Math.max(1, Math.min(30, ctx?.secondStep ?? 1));

  const parsed = useMemo(() => parseTime(ctx?.value), [ctx?.value]);
  const minSec = useMemo(() => toSeconds(ctx?.minValue), [ctx?.minValue]);
  const maxSec = useMemo(() => toSeconds(ctx?.maxValue), [ctx?.maxValue]);

  const currentPeriod: 0 | 1 = parsed.hour !== null && parsed.hour >= 12 ? 1 : 0;

  const isRangeDisabled = useCallback(
    (rangeStart: number, rangeEnd: number) => {
      if (minSec !== null && rangeEnd < minSec) return true;
      if (maxSec !== null && rangeStart > maxSec) return true;
      return false;
    },
    [maxSec, minSec],
  );

  const isPeriodDisabled = useCallback(
    (period: 0 | 1) => {
      const start = period === 0 ? 0 : 12 * 3600;
      const end = period === 0 ? 12 * 3600 - 1 : 24 * 3600 - 1;
      return isRangeDisabled(start, end);
    },
    [isRangeDisabled],
  );

  const isHourDisabled = useCallback(
    (hour24: number) => {
      const start = hour24 * 3600;
      const end = hour24 * 3600 + 3599;
      return isRangeDisabled(start, end);
    },
    [isRangeDisabled],
  );

  const isMinuteDisabled = useCallback(
    (minute: number) => {
      if (parsed.hour === null) return false;
      const start = parsed.hour * 3600 + minute * 60;
      const end = start + 59;
      return isRangeDisabled(start, end);
    },
    [isRangeDisabled, parsed.hour],
  );

  const isSecondDisabled = useCallback(
    (second: number) => {
      if (parsed.hour === null) return false;
      const m = parsed.minute ?? 0;
      const exact = parsed.hour * 3600 + m * 60 + second;
      return isRangeDisabled(exact, exact);
    },
    [isRangeDisabled, parsed.hour, parsed.minute],
  );

  const hourOptions = useMemo(() => {
    if (hourCycle === 12) {
      return [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((displayHour) => {
        const base = displayHour === 12 ? 0 : displayHour;
        const hour24 = currentPeriod === 1 ? base + 12 : base;
        return { display: pad2(displayHour), hour24 };
      });
    }
    return Array.from({ length: 24 }, (_, hour24) => ({
      display: pad2(hour24),
      hour24,
    }));
  }, [currentPeriod, hourCycle]);

  const minuteOptions = useMemo(() => {
    const items: number[] = [];
    for (let m = 0; m < 60; m += minuteStep) {
      items.push(m);
    }
    return items;
  }, [minuteStep]);

  const secondOptions = useMemo(() => {
    const items: number[] = [];
    for (let s = 0; s < 60; s += secondStep) {
      items.push(s);
    }
    return items;
  }, [secondStep]);

  // Auto-scroll selected options into view when popover opens
  useEffect(() => {
    const root = panelRef.current;
    if (!root) return;
    const selectedItems = root.querySelectorAll<HTMLElement>(
      '.nd-time-picker__option[data-selected="true"]',
    );
    selectedItems.forEach((item) => {
      const list = item.parentElement;
      if (list) {
        list.scrollTop = Math.max(0, item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2);
      }
    });
  }, [ctx?.isOpen]);

  const commitTime = useCallback(
    (nextHour: number, nextMinute: number, nextSecond: number, close = false) => {
      const candidateSec = nextHour * 3600 + nextMinute * 60 + nextSecond;
      let finalHour = nextHour;
      let finalMinute = nextMinute;
      let finalSecond = nextSecond;

      if (minSec !== null && candidateSec < minSec) {
        finalHour = Math.floor(minSec / 3600);
        finalMinute = Math.floor((minSec % 3600) / 60);
        finalSecond = minSec % 60;
      } else if (maxSec !== null && candidateSec > maxSec) {
        finalHour = Math.floor(maxSec / 3600);
        finalMinute = Math.floor((maxSec % 3600) / 60);
        finalSecond = maxSec % 60;
      }

      ctx?.selectTime(formatTime(finalHour, finalMinute, finalSecond, granularity), close);
    },
    [ctx, granularity, maxSec, minSec],
  );

  const handleSelectPeriod = (period: 0 | 1) => {
    const baseHour12 = parsed.hour !== null ? parsed.hour % 12 : 9;
    const nextHour = period === 1 ? baseHour12 + 12 : baseHour12;
    commitTime(nextHour, parsed.minute ?? 0, parsed.second ?? 0);
  };

  const handleSelectHour = (hour24: number) => {
    commitTime(hour24, parsed.minute ?? 0, parsed.second ?? 0);
  };

  const handleSelectMinute = (minute: number) => {
    const fallbackHour =
      parsed.hour ?? (minSec !== null ? Math.floor(minSec / 3600) : 9);
    commitTime(fallbackHour, minute, parsed.second ?? 0);
  };

  const handleSelectSecond = (second: number) => {
    const fallbackHour =
      parsed.hour ?? (minSec !== null ? Math.floor(minSec / 3600) : 9);
    commitTime(fallbackHour, parsed.minute ?? 0, second);
  };

  const handleSelectNow = () => {
    const now = new Date();
    commitTime(now.getHours(), now.getMinutes(), now.getSeconds(), true);
  };

  const assignRef = (node: HTMLDivElement | null) => {
    (panelRef as { current: HTMLDivElement | null }).current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const showFooter = showNow || showClear || showConfirm;

  return (
    <div
      ref={assignRef}
      data-slot="time-picker-panel"
      className={cn("nd-time-picker__panel", className)}
      {...rest}
    >
      <div className="nd-time-picker__columns">
        {hourCycle === 12 && (
          <div className="nd-time-picker__column" role="listbox" aria-label="时段">
            <div className="nd-time-picker__column-list">
              {(
                [
                  { value: 0 as const, label: "上午" },
                  { value: 1 as const, label: "下午" },
                ] as const
              ).map((item) => {
                const isSelected = parsed.hour !== null && currentPeriod === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={isPeriodDisabled(item.value)}
                    data-selected={isSelected ? "true" : undefined}
                    className="nd-time-picker__option"
                    onClick={() => handleSelectPeriod(item.value)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="nd-time-picker__column" role="listbox" aria-label="小时">
          <div className="nd-time-picker__column-list">
            {hourOptions.map((item) => {
              const isSelected = parsed.hour === item.hour24;
              return (
                <button
                  key={item.hour24}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={isHourDisabled(item.hour24)}
                  data-selected={isSelected ? "true" : undefined}
                  className="nd-time-picker__option"
                  onClick={() => handleSelectHour(item.hour24)}
                >
                  {item.display}
                </button>
              );
            })}
          </div>
        </div>

        {(granularity === "minute" || granularity === "second") && (
          <div className="nd-time-picker__column" role="listbox" aria-label="分钟">
            <div className="nd-time-picker__column-list">
              {minuteOptions.map((m) => {
                const isSelected = parsed.minute === m;
                return (
                  <button
                    key={m}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={isMinuteDisabled(m)}
                    data-selected={isSelected ? "true" : undefined}
                    className="nd-time-picker__option"
                    onClick={() => handleSelectMinute(m)}
                  >
                    {pad2(m)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {granularity === "second" && (
          <div className="nd-time-picker__column" role="listbox" aria-label="秒">
            <div className="nd-time-picker__column-list">
              {secondOptions.map((s) => {
                const isSelected = parsed.second === s;
                return (
                  <button
                    key={s}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={isSecondDisabled(s)}
                    data-selected={isSelected ? "true" : undefined}
                    className="nd-time-picker__option"
                    onClick={() => handleSelectSecond(s)}
                  >
                    {pad2(s)}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {showFooter && (
        <div className="nd-time-picker__popover-footer">
          <div className="nd-time-picker__footer-actions">
            {showClear && (
              <Button
                size="sm"
                variant="ghost"
                disabled={!ctx?.value}
                onClick={() => ctx?.selectTime(null, false)}
              >
                清除
              </Button>
            )}
            {showNow && (
              <Button
                size="sm"
                variant={showConfirm ? "ghost" : "secondary"}
                onClick={handleSelectNow}
              >
                此刻
              </Button>
            )}
          </div>
          {showConfirm && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => ctx?.setIsOpen(false)}
            >
              确定
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

TimePickerPanel.displayName = "NextDesign.TimePicker.Panel";

function TimePickerPopover({
  className,
  children,
  ref,
  ...rest
}: TimePickerPopoverProps) {
  const ctx = useTimePickerContext();
  if (!ctx?.isOpen) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label="选择时间"
      data-slot="time-picker-popover"
      className={cn("nd-time-picker__popover", className)}
      {...rest}
    >
      {children ?? <TimePickerPanel />}
    </div>
  );
}

TimePickerPopover.displayName = "NextDesign.TimePicker.Popover";

function TimePickerRoot({
  value: controlledValue,
  defaultValue,
  onChange,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  minValue,
  maxValue,
  granularity = "minute",
  hourCycle = 24,
  minuteStep = 1,
  secondStep = 1,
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
}: TimePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const isValueControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<string | null>(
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
    (next: string | null) => {
      if (!isValueControlled) {
        setUncontrolledValue(next);
      }
      onChange?.(next);
    },
    [isValueControlled, onChange],
  );

  const selectTime = useCallback(
    (next: string | null, close = false) => {
      if (!isValueControlled) {
        setUncontrolledValue(next);
      }
      onChange?.(next);
      if (close) {
        setIsOpen(false);
      }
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

  const contextValue = useMemo<TimePickerContextValue>(
    () => ({
      isOpen: currentOpen,
      setIsOpen,
      toggleOpen,
      value: currentValue,
      selectTime,
      granularity,
      hourCycle,
      minuteStep,
      secondStep,
      minValue,
      maxValue,
      isDisabled,
      isReadOnly,
      isInvalid,
    }),
    [
      currentOpen,
      setIsOpen,
      toggleOpen,
      currentValue,
      selectTime,
      granularity,
      hourCycle,
      minuteStep,
      secondStep,
      minValue,
      maxValue,
      isDisabled,
      isReadOnly,
      isInvalid,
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
    <TimePickerContext.Provider value={contextValue}>
      <div
        ref={assignRef}
        data-slot="time-picker"
        data-open={currentOpen ? "true" : undefined}
        data-full-width={fullWidth ? "true" : undefined}
        className={cn(
          "nd-time-picker",
          fullWidth && "nd-time-picker--full-width",
          className,
        )}
        {...rest}
      >
        <TimeField
          name={name}
          value={currentValue}
          onChange={handleFieldChange}
          minValue={minValue}
          maxValue={maxValue}
          granularity={granularity}
          hourCycle={hourCycle}
          fullWidth={fullWidth}
          isDisabled={isDisabled}
          isReadOnly={isReadOnly}
          isInvalid={isInvalid}
          isRequired={isRequired}
        >
          {children}
        </TimeField>
      </div>
    </TimePickerContext.Provider>
  );
}

TimePickerRoot.displayName = "NextDesign.TimePicker";

/**
 * Compound TimePicker component composing TimeField with an interactive
 * multi-column time selection popover (TimePicker, TimePicker.Trigger,
 * TimePicker.TriggerIndicator, TimePicker.Popover, TimePicker.Panel).
 */
export const TimePicker = Object.assign(TimePickerRoot, {
  Trigger: TimePickerTrigger,
  TriggerIndicator: TimePickerTriggerIndicator,
  Popover: TimePickerPopover,
  Panel: TimePickerPanel,
});

export {
  TimePickerPanel,
  TimePickerPopover,
  TimePickerTrigger,
  TimePickerTriggerIndicator,
};
