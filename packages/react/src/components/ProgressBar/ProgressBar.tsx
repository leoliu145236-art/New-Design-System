import {
  useMemo,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  ProgressBarContext,
  useProgressBarContext,
  type ProgressBarColor,
  type ProgressBarRenderProps,
  type ProgressBarSize,
} from "./ProgressBarContext";
import "./ProgressBar.css";

export type {
  ProgressBarColor,
  ProgressBarRenderProps,
  ProgressBarSize,
} from "./ProgressBarContext";

export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Current progress value within `[minValue, maxValue]`. Defaults to `0`. */
  value?: number;
  /** Minimum value. Defaults to `0`. */
  minValue?: number;
  /** Maximum value. Defaults to `100`. */
  maxValue?: number;
  /** Whether the progress state is indeterminate. Defaults to `false`. */
  isIndeterminate?: boolean;
  /** Track thickness: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: ProgressBarSize;
  /** Semantic color variant. Defaults to `"accent"`. */
  color?: ProgressBarColor;
  /** `Intl.NumberFormatOptions` for formatting the value readout. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Locale used for formatting. Defaults to `"zh-CN"`. */
  locale?: string;
  /** Custom formatted value text overriding `formatOptions`. */
  valueLabel?: ReactNode;
  children?: ReactNode | ((state: ProgressBarRenderProps) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface ProgressBarOutputProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface ProgressBarTrackProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ProgressBarFillProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

function clamp(val: number, min: number, max: number): number {
  if (max <= min) return min;
  return Math.min(Math.max(val, min), max);
}

function formatProgressValue(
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

function ProgressBarOutput({ className, children, ref, ...rest }: ProgressBarOutputProps) {
  const { valueText, isIndeterminate } = useProgressBarContext();

  if (isIndeterminate && children === undefined) {
    return null;
  }

  return (
    <span
      ref={ref}
      data-slot="progress-bar-output"
      className={cn("nd-progress-bar__output", className)}
      {...rest}
    >
      {children ?? valueText}
    </span>
  );
}

ProgressBarOutput.displayName = "NextDesign.ProgressBar.Output";

function ProgressBarFill({ className, style, ref, ...rest }: ProgressBarFillProps) {
  const { percentage, isIndeterminate } = useProgressBarContext();

  return (
    <div
      ref={ref}
      data-slot="progress-bar-fill"
      data-indeterminate={isIndeterminate ? "true" : undefined}
      className={cn(
        "nd-progress-bar__fill",
        isIndeterminate && "nd-progress-bar__fill--indeterminate",
        className,
      )}
      style={isIndeterminate ? style : { width: `${percentage}%`, ...style }}
      {...rest}
    />
  );
}

ProgressBarFill.displayName = "NextDesign.ProgressBar.Fill";

function ProgressBarTrack({ className, children, ref, ...rest }: ProgressBarTrackProps) {
  return (
    <div
      ref={ref}
      data-slot="progress-bar-track"
      className={cn("nd-progress-bar__track", className)}
      {...rest}
    >
      {children ?? <ProgressBarFill />}
    </div>
  );
}

ProgressBarTrack.displayName = "NextDesign.ProgressBar.Track";

function ProgressBarRoot({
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
}: ProgressBarProps) {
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
    return formatProgressValue(clampedValue, percentage, formatOptions, locale);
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

  const renderState: ProgressBarRenderProps = {
    value: clampedValue,
    minValue,
    maxValue,
    percentage,
    valueText: formattedText,
    isIndeterminate,
  };

  return (
    <ProgressBarContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={isIndeterminate ? undefined : clampedValue}
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
        aria-valuetext={formattedText || undefined}
        data-slot="progress-bar"
        data-size={size}
        data-color={color}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        className={cn(
          "nd-progress-bar",
          `nd-progress-bar--${size}`,
          `nd-progress-bar--${color}`,
          className,
        )}
        {...rest}
      >
        {typeof children === "function" ? children(renderState) : children}
      </div>
    </ProgressBarContext.Provider>
  );
}

ProgressBarRoot.displayName = "NextDesign.ProgressBar";

export const ProgressBar = Object.assign(ProgressBarRoot, {
  Output: ProgressBarOutput,
  Track: ProgressBarTrack,
  Fill: ProgressBarFill,
});

export { ProgressBarOutput, ProgressBarTrack, ProgressBarFill };
