import {
  useMemo,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
  type SVGAttributes,
} from "react";
import { cn } from "../../utils/cn";
import {
  ProgressCircleContext,
  useProgressCircleContext,
  type ProgressCircleColor,
  type ProgressCircleRenderProps,
  type ProgressCircleSize,
} from "./ProgressCircleContext";
import "./ProgressCircle.css";

export type {
  ProgressCircleColor,
  ProgressCircleRenderProps,
  ProgressCircleSize,
} from "./ProgressCircleContext";

export interface ProgressCircleProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Current progress value within `[minValue, maxValue]`. Defaults to `0`. */
  value?: number;
  /** Minimum value. Defaults to `0`. */
  minValue?: number;
  /** Maximum value. Defaults to `100`. */
  maxValue?: number;
  /** Whether progress is indeterminate (spinning arc). Defaults to `false`. */
  isIndeterminate?: boolean;
  /** Diameter size: `"sm"`, `"md"` (default), `"lg"`, or `"xl"`. */
  size?: ProgressCircleSize;
  /** Semantic color variant. Defaults to `"accent"`. */
  color?: ProgressCircleColor;
  /** `Intl.NumberFormatOptions` for formatting the value readout. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Locale used for formatting. Defaults to `"zh-CN"`. */
  locale?: string;
  /** Custom formatted value text overriding `formatOptions`. */
  valueLabel?: ReactNode;
  children?: ReactNode | ((state: ProgressCircleRenderProps) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface ProgressCircleTrackProps extends SVGAttributes<SVGSVGElement> {
  children?: ReactNode;
  ref?: Ref<SVGSVGElement>;
}

export interface ProgressCircleTrackCircleProps extends SVGAttributes<SVGCircleElement> {
  ref?: Ref<SVGCircleElement>;
}

export interface ProgressCircleFillCircleProps extends SVGAttributes<SVGCircleElement> {
  ref?: Ref<SVGCircleElement>;
}

const DEFAULT_CENTER = 16;
const DEFAULT_RADIUS = 13;
const DEFAULT_STROKE_WIDTH = 3;

function clamp(val: number, min: number, max: number): number {
  if (max <= min) return min;
  return Math.min(Math.max(val, min), max);
}

function formatCircleValue(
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

function ProgressCircleTrackCircle({
  cx = DEFAULT_CENTER,
  cy = DEFAULT_CENTER,
  r = DEFAULT_RADIUS,
  strokeWidth = DEFAULT_STROKE_WIDTH,
  fill = "none",
  className,
  ref,
  ...rest
}: ProgressCircleTrackCircleProps) {
  return (
    <circle
      ref={ref}
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      strokeWidth={strokeWidth}
      data-slot="progress-circle-track-circle"
      className={cn("nd-progress-circle__track-circle", className)}
      {...rest}
    />
  );
}

ProgressCircleTrackCircle.displayName = "NextDesign.ProgressCircle.TrackCircle";

function ProgressCircleFillCircle({
  cx = DEFAULT_CENTER,
  cy = DEFAULT_CENTER,
  r = DEFAULT_RADIUS,
  strokeWidth = DEFAULT_STROKE_WIDTH,
  fill = "none",
  strokeLinecap = "round",
  className,
  style,
  ref,
  ...rest
}: ProgressCircleFillCircleProps) {
  const { percentage, isIndeterminate } = useProgressCircleContext();
  const numericRadius = typeof r === "number" ? r : Number(r) || DEFAULT_RADIUS;
  const circumference = 2 * Math.PI * numericRadius;
  const effectivePercent = isIndeterminate ? 28 : percentage;
  const dashOffset = circumference * (1 - effectivePercent / 100);

  return (
    <circle
      ref={ref}
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeDasharray={circumference}
      strokeDashoffset={dashOffset}
      data-slot="progress-circle-fill-circle"
      className={cn("nd-progress-circle__fill-circle", className)}
      style={style}
      {...rest}
    />
  );
}

ProgressCircleFillCircle.displayName = "NextDesign.ProgressCircle.FillCircle";

function ProgressCircleTrack({
  viewBox = "0 0 32 32",
  fill = "none",
  className,
  children,
  ref,
  ...rest
}: ProgressCircleTrackProps) {
  const { isIndeterminate } = useProgressCircleContext();

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      fill={fill}
      aria-hidden="true"
      data-slot="progress-circle-track"
      data-indeterminate={isIndeterminate ? "true" : undefined}
      className={cn(
        "nd-progress-circle__track",
        isIndeterminate && "nd-progress-circle__track--indeterminate",
        className,
      )}
      {...rest}
    >
      {children ?? (
        <>
          <ProgressCircleTrackCircle />
          <ProgressCircleFillCircle />
        </>
      )}
    </svg>
  );
}

ProgressCircleTrack.displayName = "NextDesign.ProgressCircle.Track";

function ProgressCircleRoot({
  value = 0,
  minValue = 0,
  maxValue = 100,
  isIndeterminate = false,
  size = "md",
  color = "accent",
  formatOptions,
  locale = "zh-CN",
  valueLabel,
  className,
  children,
  ref,
  ...rest
}: ProgressCircleProps) {
  const clampedValue = clamp(value, minValue, maxValue);
  const range = maxValue - minValue;
  const percentage = range > 0 ? ((clampedValue - minValue) / range) * 100 : 0;

  const formattedText = useMemo(() => {
    if (isIndeterminate) {
      return typeof valueLabel === "string" || typeof valueLabel === "number"
        ? String(valueLabel)
        : "";
    }
    if (typeof valueLabel === "string" || typeof valueLabel === "number") {
      return String(valueLabel);
    }
    return formatCircleValue(clampedValue, percentage, formatOptions, locale);
  }, [clampedValue, formatOptions, isIndeterminate, locale, percentage, valueLabel]);

  const contextValue = useMemo(
    () => ({
      value: clampedValue,
      minValue,
      maxValue,
      percentage,
      valueText: formattedText,
      isIndeterminate,
      size,
      color,
    }),
    [clampedValue, minValue, maxValue, percentage, formattedText, isIndeterminate, size, color],
  );

  const renderState: ProgressCircleRenderProps = {
    value: clampedValue,
    minValue,
    maxValue,
    percentage,
    valueText: formattedText,
    isIndeterminate,
  };

  return (
    <ProgressCircleContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={isIndeterminate ? undefined : clampedValue}
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
        aria-valuetext={formattedText || undefined}
        data-slot="progress-circle"
        data-size={size}
        data-color={color}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        className={cn(
          "nd-progress-circle",
          `nd-progress-circle--${size}`,
          `nd-progress-circle--${color}`,
          className,
        )}
        {...rest}
      >
        {children === undefined ? (
          <ProgressCircleTrack />
        ) : typeof children === "function" ? (
          children(renderState)
        ) : (
          children
        )}
      </div>
    </ProgressCircleContext.Provider>
  );
}

ProgressCircleRoot.displayName = "NextDesign.ProgressCircle";

export const ProgressCircle = Object.assign(ProgressCircleRoot, {
  Track: ProgressCircleTrack,
  TrackCircle: ProgressCircleTrackCircle,
  FillCircle: ProgressCircleFillCircle,
});

export {
  ProgressCircleTrack,
  ProgressCircleTrackCircle,
  ProgressCircleFillCircle,
};
