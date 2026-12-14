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
import {
  DateFieldContext,
  useDateFieldContext,
  type DateFieldGranularity,
  type DateFieldVariant,
  type DateSegmentItem,
  type DateSegmentType,
} from "./DateFieldContext";
import "./DateField.css";

export type {
  DateFieldGranularity,
  DateFieldVariant,
  DateSegmentItem,
  DateSegmentType,
} from "./DateFieldContext";

interface ParsedParts {
  year: number | null;
  month: number | null;
  day: number | null;
  hour: number | null;
  minute: number | null;
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function parseDateFieldValue(value: string | null | undefined): ParsedParts {
  if (!value) {
    return { year: null, month: null, day: null, hour: null, minute: null };
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?$/.exec(value.trim());
  if (!match) {
    return { year: null, month: null, day: null, hour: null, minute: null };
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: match[4] !== undefined ? Number(match[4]) : null,
    minute: match[5] !== undefined ? Number(match[5]) : null,
  };
}

function serializeDateFieldParts(
  parts: ParsedParts,
  granularity: DateFieldGranularity,
): string | null {
  if (parts.year === null || parts.month === null || parts.day === null) {
    return null;
  }
  const maxDay = getDaysInMonth(parts.year, parts.month);
  const safeDay = Math.min(Math.max(parts.day, 1), maxDay);
  const dateStr = `${String(parts.year).padStart(4, "0")}-${String(parts.month).padStart(2, "0")}-${String(safeDay).padStart(2, "0")}`;
  if (granularity === "minute") {
    if (parts.hour === null || parts.minute === null) {
      return null;
    }
    return `${dateStr}T${String(parts.hour).padStart(2, "0")}:${String(parts.minute).padStart(2, "0")}`;
  }
  return dateStr;
}

export interface DateFieldProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled ISO date string (`YYYY-MM-DD` or `YYYY-MM-DDTHH:mm`). */
  value?: string | null;
  /** Default ISO date string (uncontrolled). */
  defaultValue?: string;
  /** Handler called whenever a complete date value is formed or cleared. */
  onChange?: (value: string | null) => void;
  /** Minimum allowed ISO date string for validation. */
  minValue?: string;
  /** Maximum allowed ISO date string for validation. */
  maxValue?: string;
  /** Precision of editable segments: `"day"` (YYYY/MM/DD) or `"minute"` (YYYY/MM/DD HH:mm). */
  granularity?: DateFieldGranularity;
  /** Visual variant. */
  variant?: DateFieldVariant;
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

export interface DateFieldGroupProps extends HTMLAttributes<HTMLDivElement> {
  variant?: DateFieldVariant;
  fullWidth?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DateFieldPrefixProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DateFieldSuffixProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface DateFieldInputProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode | ((segment: DateSegmentItem) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface DateFieldSegmentProps extends HTMLAttributes<HTMLSpanElement> {
  segment: DateSegmentItem;
  ref?: Ref<HTMLSpanElement>;
}

function DateFieldPrefix({ className, children, ref, ...rest }: DateFieldPrefixProps) {
  return (
    <span
      ref={ref}
      data-slot="date-field-prefix"
      className={cn("nd-date-field__prefix", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

DateFieldPrefix.displayName = "NextDesign.DateField.Prefix";

function DateFieldSuffix({ className, children, ref, ...rest }: DateFieldSuffixProps) {
  return (
    <span
      ref={ref}
      data-slot="date-field-suffix"
      className={cn("nd-date-field__suffix", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

DateFieldSuffix.displayName = "NextDesign.DateField.Suffix";

function DateFieldGroup({
  variant,
  fullWidth,
  className,
  children,
  ref,
  ...rest
}: DateFieldGroupProps) {
  const ctx = useDateFieldContext();
  const resolvedVariant = variant ?? ctx?.variant ?? "primary";
  const resolvedFullWidth = Boolean(fullWidth ?? ctx?.fullWidth ?? false);

  return (
    <div
      ref={ref}
      role="group"
      data-slot="date-field-group"
      data-variant={resolvedVariant}
      data-full-width={resolvedFullWidth ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-readonly={ctx?.isReadOnly ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      className={cn(
        "nd-date-field__group",
        `nd-date-field__group--${resolvedVariant}`,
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

DateFieldGroup.displayName = "NextDesign.DateField.Group";

function DateFieldSegment({ segment, className, onKeyDown, ref, ...rest }: DateFieldSegmentProps) {
  const ctx = useDateFieldContext();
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
        data-slot="date-field-segment"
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

    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault();
      const maxLen = editableType === "year" ? 4 : 2;
      const minVal = segment.minValue ?? 0;
      const maxVal = segment.maxValue ?? 9999;

      const candidateStr = (bufferRef.current + event.key).slice(-maxLen);
      const candidateNum = Number(candidateStr);

      if (editableType === "year") {
        bufferRef.current = candidateStr;
        if (candidateStr.length === 4) {
          const clamped = Math.min(Math.max(candidateNum, minVal), maxVal);
          ctx.updateSegment("year", clamped);
          bufferRef.current = "";
          ctx.focusNextSegment(segmentIndex);
        } else {
          ctx.updateSegment("year", candidateNum);
        }
        return;
      }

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
        editableType === "year"
          ? "年份"
          : editableType === "month"
            ? "月份"
            : editableType === "day"
              ? "日期"
              : editableType === "hour"
                ? "小时"
                : "分钟"
      }
      aria-valuemin={segment.minValue}
      aria-valuemax={segment.maxValue}
      aria-valuenow={segment.value ?? undefined}
      aria-valuetext={segment.isPlaceholder ? "空" : segment.text}
      aria-disabled={ctx?.isDisabled || undefined}
      aria-readonly={ctx?.isReadOnly || undefined}
      data-slot="date-field-segment"
      data-type={editableType}
      data-editable="true"
      data-placeholder={segment.isPlaceholder ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      data-readonly={ctx?.isReadOnly ? "true" : undefined}
      className={cn("nd-date-field__segment", className)}
      onKeyDown={handleKeyDown}
      onBlur={() => {
        bufferRef.current = "";
      }}
      {...rest}
    >
      {segment.text}
    </span>
  );
}

DateFieldSegment.displayName = "NextDesign.DateField.Segment";

function DateFieldInput({ className, children, ref, ...rest }: DateFieldInputProps) {
  const ctx = useDateFieldContext();
  const segments = ctx?.segments ?? [];

  return (
    <div
      ref={ref}
      data-slot="date-field-input"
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
            <DateFieldSegment key={`${seg.type}-${idx}`} segment={seg} />
          )))}
    </div>
  );
}

DateFieldInput.displayName = "NextDesign.DateField.Input";

function DateFieldRoot({
  value: controlledValue,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  granularity = "day",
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
}: DateFieldProps) {
  const form = useFormContext();
  const isControlled = controlledValue !== undefined;

  const [internalParts, setInternalParts] = useState<ParsedParts>(() =>
    parseDateFieldValue(isControlled ? controlledValue : defaultValue),
  );
  const [lastControlled, setLastControlled] = useState<string | null | undefined>(controlledValue);

  if (isControlled && controlledValue !== lastControlled) {
    setLastControlled(controlledValue);
    setInternalParts(parseDateFieldValue(controlledValue));
  }

  const segmentRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const registerSegmentRef = useCallback((index: number, el: HTMLSpanElement | null) => {
    segmentRefs.current[index] = el;
  }, []);

  const currentSerialized = useMemo(
    () => serializeDateFieldParts(internalParts, granularity),
    [granularity, internalParts],
  );

  const outOfRange = useMemo(() => {
    if (!currentSerialized) return false;
    const comparePart = currentSerialized.slice(0, 10);
    if (minValue && comparePart < minValue.slice(0, 10)) return true;
    if (maxValue && comparePart > maxValue.slice(0, 10)) return true;
    return false;
  }, [currentSerialized, maxValue, minValue]);

  const formError = getFormFieldError(form?.validationErrors, name);
  const resolvedInvalid = Boolean(isInvalid || outOfRange || formError);

  const commitParts = useCallback(
    (next: ParsedParts) => {
      setInternalParts(next);
      const serialized = serializeDateFieldParts(next, granularity);
      onChange?.(serialized);
    },
    [granularity, onChange],
  );

  const updateSegment = useCallback(
    (type: Exclude<DateSegmentType, "literal">, nextVal: number | null) => {
      const next: ParsedParts = { ...internalParts, [type]: nextVal };
      if (next.year !== null && next.month !== null && next.day !== null) {
        const maxDay = getDaysInMonth(next.year, next.month);
        if (next.day > maxDay) {
          next.day = maxDay;
        }
      }
      commitParts(next);
    },
    [commitParts, internalParts],
  );

  const stepSegment = useCallback(
    (type: Exclude<DateSegmentType, "literal">, delta: 1 | -1) => {
      const now = new Date();
      const next: ParsedParts = { ...internalParts };
      if (type === "year") {
        const base = next.year ?? now.getFullYear();
        next.year = Math.min(Math.max(base + delta, 1900), 2100);
      } else if (type === "month") {
        const base = next.month ?? now.getMonth() + 1;
        const candidate = base + delta;
        next.month = candidate > 12 ? 1 : candidate < 1 ? 12 : candidate;
      } else if (type === "day") {
        const refYear = next.year ?? now.getFullYear();
        const refMonth = next.month ?? now.getMonth() + 1;
        const maxDay = getDaysInMonth(refYear, refMonth);
        const base = next.day ?? now.getDate();
        const candidate = base + delta;
        next.day = candidate > maxDay ? 1 : candidate < 1 ? maxDay : candidate;
      } else if (type === "hour") {
        const base = next.hour ?? 9;
        const candidate = base + delta;
        next.hour = candidate > 23 ? 0 : candidate < 0 ? 23 : candidate;
      } else if (type === "minute") {
        const base = next.minute ?? 0;
        const candidate = base + delta;
        next.minute = candidate > 59 ? 0 : candidate < 0 ? 59 : candidate;
      }
      if (next.year !== null && next.month !== null && next.day !== null) {
        const maxDay = getDaysInMonth(next.year, next.month);
        if (next.day > maxDay) next.day = maxDay;
      }
      commitParts(next);
    },
    [commitParts, internalParts],
  );

  const segments = useMemo<DateSegmentItem[]>(() => {
    const maxDay =
      internalParts.year && internalParts.month
        ? getDaysInMonth(internalParts.year, internalParts.month)
        : 31;

    const list: DateSegmentItem[] = [
      {
        type: "year",
        value: internalParts.year,
        placeholder: "年",
        text:
          internalParts.year !== null ? String(internalParts.year).padStart(4, "0") : "年",
        isPlaceholder: internalParts.year === null,
        isEditable: true,
        minValue: 1900,
        maxValue: 2100,
      },
      {
        type: "literal",
        value: null,
        placeholder: "/",
        text: "/",
        isPlaceholder: false,
        isEditable: false,
      },
      {
        type: "month",
        value: internalParts.month,
        placeholder: "月",
        text:
          internalParts.month !== null ? String(internalParts.month).padStart(2, "0") : "月",
        isPlaceholder: internalParts.month === null,
        isEditable: true,
        minValue: 1,
        maxValue: 12,
      },
      {
        type: "literal",
        value: null,
        placeholder: "/",
        text: "/",
        isPlaceholder: false,
        isEditable: false,
      },
      {
        type: "day",
        value: internalParts.day,
        placeholder: "日",
        text: internalParts.day !== null ? String(internalParts.day).padStart(2, "0") : "日",
        isPlaceholder: internalParts.day === null,
        isEditable: true,
        minValue: 1,
        maxValue: maxDay,
      },
    ];

    if (granularity === "minute") {
      list.push(
        {
          type: "literal",
          value: null,
          placeholder: " ",
          text: " ",
          isPlaceholder: false,
          isEditable: false,
        },
        {
          type: "hour",
          value: internalParts.hour,
          placeholder: "时",
          text:
            internalParts.hour !== null ? String(internalParts.hour).padStart(2, "0") : "时",
          isPlaceholder: internalParts.hour === null,
          isEditable: true,
          minValue: 0,
          maxValue: 23,
        },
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

    return list;
  }, [granularity, internalParts]);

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
      variant,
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
      variant,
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
    <DateFieldContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="date-field"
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
    </DateFieldContext.Provider>
  );
}

DateFieldRoot.displayName = "NextDesign.DateField";

/**
 * Compound DateField component following HeroUI v3 anatomy
 * (DateField.Group / DateInputGroup, DateField.Prefix, DateField.Input,
 * DateField.Segment, DateField.Suffix).
 */
export const DateField = Object.assign(DateFieldRoot, {
  Group: DateFieldGroup,
  Prefix: DateFieldPrefix,
  Suffix: DateFieldSuffix,
  Input: DateFieldInput,
  Segment: DateFieldSegment,
});

export const DateInputGroup = Object.assign(DateFieldGroup, {
  Prefix: DateFieldPrefix,
  Suffix: DateFieldSuffix,
  Input: DateFieldInput,
  Segment: DateFieldSegment,
});

export {
  DateFieldGroup,
  DateFieldInput,
  DateFieldPrefix,
  DateFieldSegment,
  DateFieldSuffix,
};
