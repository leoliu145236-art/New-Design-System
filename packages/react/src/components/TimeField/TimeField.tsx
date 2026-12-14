import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import { getFormFieldError, useFormContext } from "../Form/FormContext";
import "../DateField/DateField.css";
import {
  TimeFieldContext,
  useTimeFieldContext,
  type TimeFieldGranularity,
  type TimeFieldHourCycle,
  type TimeSegmentItem,
  type TimeSegmentType,
} from "./TimeFieldContext";

export type {
  TimeFieldGranularity,
  TimeFieldHourCycle,
  TimeSegmentItem,
  TimeSegmentType,
} from "./TimeFieldContext";

interface ParsedTimeParts {
  hour: number | null; // 0-23
  minute: number | null; // 0-59
  second: number | null; // 0-59
}

function parseTimeValue(value: string | null | undefined): ParsedTimeParts {
  if (!value) {
    return { hour: null, minute: null, second: null };
  }
  const match = /^(\d{2})(?::(\d{2}))?(?::(\d{2}))?$/.exec(value.trim());
  if (!match) {
    return { hour: null, minute: null, second: null };
  }
  const hour = Math.min(Math.max(Number(match[1]), 0), 23);
  const minute =
    match[2] !== undefined ? Math.min(Math.max(Number(match[2]), 0), 59) : null;
  const second =
    match[3] !== undefined ? Math.min(Math.max(Number(match[3]), 0), 59) : null;
  return { hour, minute, second };
}

function serializeTimeParts(
  parts: ParsedTimeParts,
  granularity: TimeFieldGranularity,
): string | null {
  if (parts.hour === null) return null;
  const hh = String(parts.hour).padStart(2, "0");
  if (granularity === "hour") {
    return `${hh}:00`;
  }
  if (parts.minute === null) return null;
  const mm = String(parts.minute).padStart(2, "0");
  if (granularity === "minute") {
    return `${hh}:${mm}`;
  }
  if (parts.second === null) return null;
  const ss = String(parts.second).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function timeToSeconds(value: string): number | null {
  const p = parseTimeValue(value);
  if (p.hour === null) return null;
  return p.hour * 3600 + (p.minute ?? 0) * 60 + (p.second ?? 0);
}

export interface TimeFieldProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled 24-hour ISO time string (`HH:mm` or `HH:mm:ss`). */
  value?: string | null;
  /** Default 24-hour ISO time string (uncontrolled). */
  defaultValue?: string;
  /** Handler called when a complete time value is formed or cleared. */
  onChange?: (value: string | null) => void;
  /** Minimum allowed time (`HH:mm` or `HH:mm:ss`). */
  minValue?: string;
  /** Maximum allowed time (`HH:mm` or `HH:mm:ss`). */
  maxValue?: string;
  /** Smallest displayed unit: `"hour"`, `"minute"` (default), or `"second"`. */
  granularity?: TimeFieldGranularity;
  /** 12-hour (上午/下午) or 24-hour clock format. Defaults to `24`. */
  hourCycle?: TimeFieldHourCycle;
  /** Whether the field fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether the field is disabled. */
  isDisabled?: boolean;
  /** Whether the field is read-only. */
  isReadOnly?: boolean;
  /** Whether the field is in an invalid state. */
  isInvalid?: boolean;
  /** Whether the field is required for form submission. */
  isRequired?: boolean;
  /** Native form input name attribute. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TimeFieldGroupProps extends HTMLAttributes<HTMLDivElement> {
  fullWidth?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TimeFieldPrefixProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface TimeFieldSuffixProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface TimeFieldInputProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode | ((segment: TimeSegmentItem) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface TimeFieldSegmentProps extends HTMLAttributes<HTMLSpanElement> {
  segment: TimeSegmentItem;
  ref?: Ref<HTMLSpanElement>;
}

function TimeFieldPrefix({ className, children, ref, ...rest }: TimeFieldPrefixProps) {
  return (
    <span
      ref={ref}
      data-slot="time-field-prefix"
      className={cn("nd-date-field__prefix", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

TimeFieldPrefix.displayName = "NextDesign.TimeField.Prefix";

function TimeFieldSuffix({ className, children, ref, ...rest }: TimeFieldSuffixProps) {
  return (
    <span
      ref={ref}
      data-slot="time-field-suffix"
      className={cn("nd-date-field__suffix", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

TimeFieldSuffix.displayName = "NextDesign.TimeField.Suffix";

function TimeFieldGroup({
  fullWidth,
  className,
  children,
  ref,
  ...rest
}: TimeFieldGroupProps) {
  const ctx = useTimeFieldContext();
  const resolvedFullWidth = Boolean(fullWidth ?? ctx?.fullWidth ?? false);

  return (
    <div
      ref={ref}
      role="group"
      data-slot="time-field-group"
      data-full-width={resolvedFullWidth ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-readonly={ctx?.isReadOnly ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      className={cn(
        "nd-date-field__group",
        resolvedFullWidth && "nd-date-field__group--full-width",
        ctx?.isDisabled && "nd-date-field__group--disabled",
        ctx?.isReadOnly && "nd-date-field__group--readonly",
        ctx?.isInvalid && "nd-date-field__group--invalid",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

TimeFieldGroup.displayName = "NextDesign.TimeField.Group";

function TimeFieldSegment({
  segment,
  className,
  onKeyDown,
  ref,
  ...rest
}: TimeFieldSegmentProps) {
  const ctx = useTimeFieldContext();
  const bufferRef = useRef<string>("");
  const segmentIndex = ctx ? ctx.segments.indexOf(segment) : -1;

  const assignRef = (node: HTMLSpanElement | null) => {
    if (ctx && segmentIndex >= 0) {
      ctx.registerSegmentRef(segmentIndex, node);
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLSpanElement | null }).current = node;
    }
  };

  if (!segment.isEditable || segment.type === "literal") {
    return (
      <span
        ref={assignRef}
        aria-hidden="true"
        data-slot="time-field-segment"
        data-type="literal"
        className={cn("nd-date-field__segment", className)}
        {...rest}
      >
        {segment.text}
      </span>
    );
  }

  const editableType = segment.type;

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    onKeyDown?.(event);
    if (!ctx || ctx.isDisabled) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      bufferRef.current = "";
      ctx.focusPrevSegment(segmentIndex);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      bufferRef.current = "";
      ctx.focusNextSegment(segmentIndex);
      return;
    }

    if (ctx.isReadOnly) return;

    if (event.key === "ArrowUp") {
      event.preventDefault();
      bufferRef.current = "";
      ctx.stepSegment(editableType, 1);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      bufferRef.current = "";
      ctx.stepSegment(editableType, -1);
      return;
    }
    if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
      bufferRef.current = "";
      ctx.updateSegment(editableType, null);
      return;
    }

    if (editableType === "dayPeriod") {
      if (event.key === " " || event.key.toLowerCase() === "a" || event.key.toLowerCase() === "p") {
        event.preventDefault();
        if (event.key.toLowerCase() === "a") {
          ctx.updateSegment("dayPeriod", 0);
        } else if (event.key.toLowerCase() === "p") {
          ctx.updateSegment("dayPeriod", 1);
        } else {
          ctx.stepSegment("dayPeriod", 1);
        }
      }
      return;
    }

    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault();
      const minVal = segment.minValue ?? 0;
      const maxVal = segment.maxValue ?? 59;
      const candidateStr = (bufferRef.current + event.key).slice(-2);
      const candidateNum = Number(candidateStr);

      if (candidateStr.length === 1) {
        if (candidateNum * 10 > maxVal) {
          const clamped = Math.min(Math.max(candidateNum, minVal), maxVal);
          ctx.updateSegment(editableType, clamped);
          bufferRef.current = "";
          ctx.focusNextSegment(segmentIndex);
        } else {
          bufferRef.current = candidateStr;
          ctx.updateSegment(editableType, Math.max(candidateNum, minVal));
        }
      } else {
        const clamped = Math.min(Math.max(candidateNum, minVal), maxVal);
        ctx.updateSegment(editableType, clamped);
        bufferRef.current = "";
        ctx.focusNextSegment(segmentIndex);
      }
    }
  };

  return (
    <span
      ref={assignRef}
      role="spinbutton"
      tabIndex={ctx?.isDisabled ? -1 : 0}
      aria-label={
        editableType === "hour"
          ? "小时"
          : editableType === "minute"
            ? "分钟"
            : editableType === "second"
              ? "秒"
              : "时段"
      }
      aria-valuemin={segment.minValue}
      aria-valuemax={segment.maxValue}
      aria-valuenow={segment.value ?? undefined}
      aria-valuetext={segment.isPlaceholder ? "空" : segment.text}
      aria-disabled={ctx?.isDisabled || undefined}
      aria-readonly={ctx?.isReadOnly || undefined}
      data-slot="time-field-segment"
      data-type={editableType}
      data-editable="true"
      data-placeholder={segment.isPlaceholder ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-readonly={ctx?.isReadOnly ? "true" : undefined}
      className={cn("nd-date-field__segment", className)}
      onKeyDown={handleKeyDown}
      onClick={() => {
        if (editableType === "dayPeriod" && ctx && !ctx.isDisabled && !ctx.isReadOnly) {
          ctx.stepSegment("dayPeriod", 1);
        }
      }}
      onBlur={() => {
        bufferRef.current = "";
      }}
      {...rest}
    >
      {segment.text}
    </span>
  );
}

TimeFieldSegment.displayName = "NextDesign.TimeField.Segment";

function TimeFieldInput({ className, children, ref, ...rest }: TimeFieldInputProps) {
  const ctx = useTimeFieldContext();
  const segments = ctx?.segments ?? [];

  return (
    <div
      ref={ref}
      data-slot="time-field-input"
      className={cn("nd-date-field__input", className)}
      {...rest}
    >
      {typeof children === "function"
        ? segments.map((seg, idx) => (
            <span key={`${seg.type}-${idx}`} style={{ display: "contents" }}>
              {children(seg)}
            </span>
          ))
        : (children ??
          segments.map((seg, idx) => (
            <TimeFieldSegment key={`${seg.type}-${idx}`} segment={seg} />
          )))}
    </div>
  );
}

TimeFieldInput.displayName = "NextDesign.TimeField.Input";

function TimeFieldRoot({
  value: controlledValue,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  granularity = "minute",
  hourCycle = 24,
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
}: TimeFieldProps) {
  const form = useFormContext();
  const isControlled = controlledValue !== undefined;

  const [internalParts, setInternalParts] = useState<ParsedTimeParts>(() =>
    parseTimeValue(isControlled ? controlledValue : defaultValue),
  );
  const [lastControlled, setLastControlled] = useState<string | null | undefined>(controlledValue);

  if (isControlled && controlledValue !== lastControlled) {
    setLastControlled(controlledValue);
    setInternalParts(parseTimeValue(controlledValue));
  }

  const segmentRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const registerSegmentRef = useCallback((index: number, el: HTMLSpanElement | null) => {
    segmentRefs.current[index] = el;
  }, []);

  const currentSerialized = useMemo(
    () => serializeTimeParts(internalParts, granularity),
    [granularity, internalParts],
  );

  const outOfRange = useMemo(() => {
    if (!currentSerialized) return false;
    const currSec = timeToSeconds(currentSerialized);
    if (currSec === null) return false;
    if (minValue) {
      const minSec = timeToSeconds(minValue);
      if (minSec !== null && currSec < minSec) return true;
    }
    if (maxValue) {
      const maxSec = timeToSeconds(maxValue);
      if (maxSec !== null && currSec > maxSec) return true;
    }
    return false;
  }, [currentSerialized, maxValue, minValue]);

  const formError = getFormFieldError(form?.validationErrors, name);
  const resolvedInvalid = Boolean(isInvalid || outOfRange || formError);

  const commitParts = useCallback(
    (next: ParsedTimeParts) => {
      setInternalParts(next);
      onChange?.(serializeTimeParts(next, granularity));
    },
    [granularity, onChange],
  );

  const updateSegment = useCallback(
    (type: Exclude<TimeSegmentType, "literal">, nextVal: number | null) => {
      const next: ParsedTimeParts = { ...internalParts };
      if (type === "dayPeriod") {
        if (nextVal === null) return;
        const currHour = next.hour ?? 9;
        const hour12 = currHour % 12;
        next.hour = nextVal === 1 ? hour12 + 12 : hour12;
      } else if (type === "hour") {
        if (nextVal === null) {
          next.hour = null;
        } else if (hourCycle === 12) {
          const isPm = (next.hour ?? 9) >= 12;
          const normalized = nextVal === 12 ? 0 : nextVal % 12;
          next.hour = isPm ? normalized + 12 : normalized;
        } else {
          next.hour = Math.min(Math.max(nextVal, 0), 23);
        }
      } else if (type === "minute") {
        next.minute = nextVal === null ? null : Math.min(Math.max(nextVal, 0), 59);
      } else if (type === "second") {
        next.second = nextVal === null ? null : Math.min(Math.max(nextVal, 0), 59);
      }
      commitParts(next);
    },
    [commitParts, hourCycle, internalParts],
  );

  const stepSegment = useCallback(
    (type: Exclude<TimeSegmentType, "literal">, delta: 1 | -1) => {
      const next: ParsedTimeParts = { ...internalParts };
      if (type === "dayPeriod") {
        const curr = next.hour ?? 9;
        next.hour = curr >= 12 ? curr - 12 : curr + 12;
      } else if (type === "hour") {
        const base = next.hour ?? 9;
        const candidate = base + delta;
        next.hour = candidate > 23 ? 0 : candidate < 0 ? 23 : candidate;
      } else if (type === "minute") {
        const base = next.minute ?? 0;
        const candidate = base + delta;
        next.minute = candidate > 59 ? 0 : candidate < 0 ? 59 : candidate;
      } else if (type === "second") {
        const base = next.second ?? 0;
        const candidate = base + delta;
        next.second = candidate > 59 ? 0 : candidate < 0 ? 59 : candidate;
      }
      commitParts(next);
    },
    [commitParts, internalParts],
  );

  const segments = useMemo<TimeSegmentItem[]>(() => {
    const isPm = (internalParts.hour ?? 0) >= 12;
    const displayHour =
      internalParts.hour === null
        ? null
        : hourCycle === 12
          ? internalParts.hour % 12 || 12
          : internalParts.hour;

    const list: TimeSegmentItem[] = [];

    if (hourCycle === 12) {
      list.push(
        {
          type: "dayPeriod",
          value: internalParts.hour === null ? null : isPm ? 1 : 0,
          placeholder: "上午",
          text: internalParts.hour === null ? "时段" : isPm ? "下午" : "上午",
          isPlaceholder: internalParts.hour === null,
          isEditable: true,
          minValue: 0,
          maxValue: 1,
        },
        {
          type: "literal",
          value: null,
          placeholder: " ",
          text: " ",
          isPlaceholder: false,
          isEditable: false,
        },
      );
    }

    list.push({
      type: "hour",
      value: displayHour,
      placeholder: "时",
      text: displayHour !== null ? String(displayHour).padStart(2, "0") : "时",
      isPlaceholder: displayHour === null,
      isEditable: true,
      minValue: hourCycle === 12 ? 1 : 0,
      maxValue: hourCycle === 12 ? 12 : 23,
    });

    if (granularity === "minute" || granularity === "second") {
      list.push(
        {
          type: "literal",
          value: null,
          placeholder: ":",
          text: ":",
          isPlaceholder: false,
          isEditable: false,
        },
        {
          type: "minute",
          value: internalParts.minute,
          placeholder: "分",
          text:
            internalParts.minute !== null
              ? String(internalParts.minute).padStart(2, "0")
              : "分",
          isPlaceholder: internalParts.minute === null,
          isEditable: true,
          minValue: 0,
          maxValue: 59,
        },
      );
    }

    if (granularity === "second") {
      list.push(
        {
          type: "literal",
          value: null,
          placeholder: ":",
          text: ":",
          isPlaceholder: false,
          isEditable: false,
        },
        {
          type: "second",
          value: internalParts.second,
          placeholder: "秒",
          text:
            internalParts.second !== null
              ? String(internalParts.second).padStart(2, "0")
              : "秒",
          isPlaceholder: internalParts.second === null,
          isEditable: true,
          minValue: 0,
          maxValue: 59,
        },
      );
    }

    return list;
  }, [granularity, hourCycle, internalParts]);

  const focusNextSegment = useCallback(
    (currentIndex: number) => {
      for (let i = currentIndex + 1; i < segments.length; i += 1) {
        if (segments[i].isEditable) {
          segmentRefs.current[i]?.focus();
          return;
        }
      }
    },
    [segments],
  );

  const focusPrevSegment = useCallback(
    (currentIndex: number) => {
      for (let i = currentIndex - 1; i >= 0; i -= 1) {
        if (segments[i].isEditable) {
          segmentRefs.current[i]?.focus();
          return;
        }
      }
    },
    [segments],
  );

  const contextValue = useMemo(
    () => ({
      name,
      granularity,
      hourCycle,
      fullWidth,
      isDisabled,
      isReadOnly,
      isInvalid: resolvedInvalid,
      isRequired,
      segments,
      updateSegment,
      stepSegment,
      focusNextSegment,
      focusPrevSegment,
      registerSegmentRef,
    }),
    [
      name,
      granularity,
      hourCycle,
      fullWidth,
      isDisabled,
      isReadOnly,
      resolvedInvalid,
      isRequired,
      segments,
      updateSegment,
      stepSegment,
      focusNextSegment,
      focusPrevSegment,
      registerSegmentRef,
    ],
  );

  return (
    <TimeFieldContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="time-field"
        data-full-width={fullWidth ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        data-invalid={resolvedInvalid ? "true" : undefined}
        data-required={isRequired ? "true" : undefined}
        className={cn(
          "nd-date-field",
          fullWidth && "nd-date-field--full-width",
          isDisabled && "nd-date-field--disabled",
          className,
        )}
        {...rest}
      >
        {name && <input type="hidden" name={name} value={currentSerialized ?? ""} />}
        {children}
      </div>
    </TimeFieldContext.Provider>
  );
}

TimeFieldRoot.displayName = "NextDesign.TimeField";

/**
 * Compound TimeField component following HeroUI v3 anatomy
 * (TimeField.Group, TimeField.Prefix, TimeField.Input, TimeField.Segment, TimeField.Suffix).
 */
export const TimeField = Object.assign(TimeFieldRoot, {
  Group: TimeFieldGroup,
  Prefix: TimeFieldPrefix,
  Suffix: TimeFieldSuffix,
  Input: TimeFieldInput,
  Segment: TimeFieldSegment,
});

export {
  TimeFieldGroup,
  TimeFieldInput,
  TimeFieldPrefix,
  TimeFieldSegment,
  TimeFieldSuffix,
};
