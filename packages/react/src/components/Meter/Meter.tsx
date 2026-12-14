import {
  useMemo,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  MeterContext,
  useMeterContext,
  type MeterColor,
  type MeterRenderProps,
  type MeterSize,
} from "./MeterContext";
import "./Meter.css";

export type { MeterColor, MeterRenderProps, MeterSize } from "./MeterContext";

export interface MeterProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Current value within `[minValue, maxValue]`. Defaults to `0`. */
  value?: number;
  /** Minimum scale value. Defaults to `0`. */
  minValue?: number;
  /** Maximum scale value. Defaults to `100`. */
  maxValue?: number;
  /** Track thickness: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: MeterSize;
  /** Semantic color variant. Defaults to `"accent"`. */
  color?: MeterColor;
  /** `Intl.NumberFormatOptions` for formatting the value readout. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Locale used for formatting. Defaults to `"zh-CN"`. */
  locale?: string;
  /** Custom formatted value text overriding `formatOptions`. */
  valueLabel?: ReactNode;
  children?: ReactNode | ((state: MeterRenderProps) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface MeterOutputProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface MeterTrackProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface MeterFillProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

function clamp(val: number, min: number, max: number): number {
  if (max <= min) return min;
  return Math.min(Math.max(val, min), max);
}

function formatMeterValue(
  value: number,
  percentage: number,
  formatOptions?: Intl.NumberFormatOptions,
  locale = "zh-CN",
): string {
  const options: Intl.NumberFormatOptions = formatOptions ?? { style: "percent" };
  try {
    const formatter = new Intl.NumberFormat(locale, options);
    return options.style === "percent"
      ? formatter.format(percentage / 100)
      : formatter.format(value);
  } catch {
    return `${Math.round(percentage)}%`;
  }
}

function MeterOutput({ className, children, ref, ...rest }: MeterOutputProps) {
  const { valueText } = useMeterContext();

  return (
    <span
      ref={ref}
      data-slot="meter-output"
      className={cn("nd-meter__output", className)}
      {...rest}
    >
      {children ?? valueText}
    </span>
  );
}

MeterOutput.displayName = "NextDesign.Meter.Output";

function MeterFill({ className, style, ref, ...rest }: MeterFillProps) {
  const { percentage } = useMeterContext();

  return (
    <div
      ref={ref}
      data-slot="meter-fill"
      className={cn("nd-meter__fill", className)}
      style={{ width: `${percentage}%`, ...style }}
      {...rest}
    />
  );
}

MeterFill.displayName = "NextDesign.Meter.Fill";

function MeterTrack({ className, children, ref, ...rest }: MeterTrackProps) {
  return (
    <div
      ref={ref}
      data-slot="meter-track"
      className={cn("nd-meter__track", className)}
      {...rest}
    >
      {children ?? <MeterFill />}
    </div>
  );
}

MeterTrack.displayName = "NextDesign.Meter.Track";

function MeterRoot({
  value = 0,
  minValue = 0,
  maxValue = 100,
  size = "md",
  color = "accent",
  formatOptions,
  locale = "zh-CN",
  valueLabel,
  className,
  children,
  ref,
  ...rest
}: MeterProps) {
  const clampedValue = clamp(value, minValue, maxValue);
  const range = maxValue - minValue;
  const percentage = range > 0 ? ((clampedValue - minValue) / range) * 100 : 0;

  const formattedText = useMemo(() => {
    if (typeof valueLabel === "string" || typeof valueLabel === "number") {
      return String(valueLabel);
    }
    return formatMeterValue(clampedValue, percentage, formatOptions, locale);
  }, [clampedValue, formatOptions, locale, percentage, valueLabel]);

  const contextValue = useMemo(
    () => ({
      value: clampedValue,
      minValue,
      maxValue,
      percentage,
      valueText: formattedText,
      size,
      color,
    }),
    [clampedValue, minValue, maxValue, percentage, formattedText, size, color],
  );

  const renderState: MeterRenderProps = {
    value: clampedValue,
    minValue,
    maxValue,
    percentage,
    valueText: formattedText,
  };

  return (
    <MeterContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="meter"
        aria-valuenow={clampedValue}
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
        aria-valuetext={formattedText}
        data-slot="meter"
        data-size={size}
        data-color={color}
        className={cn("nd-meter", `nd-meter--${size}`, `nd-meter--${color}`, className)}
        {...rest}
      >
        {typeof children === "function" ? children(renderState) : children}
      </div>
    </MeterContext.Provider>
  );
}

MeterRoot.displayName = "NextDesign.Meter";

export const Meter = Object.assign(MeterRoot, {
  Output: MeterOutput,
  Track: MeterTrack,
  Fill: MeterFill,
});

export { MeterOutput, MeterTrack, MeterFill };
