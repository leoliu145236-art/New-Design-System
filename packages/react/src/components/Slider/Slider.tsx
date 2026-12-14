import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  SliderContext,
  useSliderContext,
  type SliderOrientation,
  type SliderValue,
} from "./SliderContext";
import "./Slider.css";

export type { SliderOrientation, SliderValue } from "./SliderContext";

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

function snapToStep(val: number, min: number, max: number, step: number): number {
  const safeStep = step > 0 ? step : 1;
  const snapped = Math.round((val - min) / safeStep) * safeStep + min;
  const decimals = String(safeStep).includes(".")
    ? String(safeStep).split(".")[1].length
    : 0;
  return clamp(Number(snapped.toFixed(decimals)), min, max);
}

function toArray(val: SliderValue | undefined, fallback: number): number[] {
  if (Array.isArray(val)) return val.length > 0 ? [...val] : [fallback];
  if (typeof val === "number") return [val];
  return [fallback];
}

export interface SliderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlled single number or range `[min, max]`. */
  value?: SliderValue;
  /** Default single number or range (uncontrolled). Defaults to `50`. */
  defaultValue?: SliderValue;
  /** Callback fired continuously as the value changes. */
  onChange?: (value: SliderValue) => void;
  /** Callback fired when the user finishes dragging or keyboard stepping. */
  onChangeEnd?: (value: SliderValue) => void;
  /** Minimum value. Defaults to `0`. */
  minValue?: number;
  /** Maximum value. Defaults to `100`. */
  maxValue?: number;
  /** Step increment. Defaults to `1`. */
  step?: number;
  /** Orientation: `"horizontal"` (default) or `"vertical"`. */
  orientation?: SliderOrientation;
  /** Disables pointer and keyboard interaction. */
  isDisabled?: boolean;
  /** Optional `Intl.NumberFormatOptions` for `Slider.Output`. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Optional form field name. */
  name?: string;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SliderOutputProps
  extends Omit<HTMLAttributes<HTMLOutputElement>, "children"> {
  children?: ReactNode | ((values: number[]) => ReactNode);
  ref?: Ref<HTMLOutputElement>;
}

export interface SliderTrackProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode | ((args: { state: { values: number[] } }) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

export interface SliderFillProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

export interface SliderThumbProps extends HTMLAttributes<HTMLButtonElement> {
  /** Thumb index for range sliders. Defaults to `0`. */
  index?: number;
  ref?: Ref<HTMLButtonElement>;
}

export interface SliderMarkItem {
  value: number;
  label: ReactNode;
}

export interface SliderMarksProps extends HTMLAttributes<HTMLDivElement> {
  marks: SliderMarkItem[];
  ref?: Ref<HTMLDivElement>;
}

function SliderOutput({ className, children, ref, ...rest }: SliderOutputProps) {
  const ctx = useSliderContext();
  const values = ctx?.values ?? [0];

  const formatted = useMemo(() => {
    const formatter = new Intl.NumberFormat("zh-CN", ctx?.formatOptions);
    return values.map((v) => formatter.format(v)).join(" – ");
  }, [ctx?.formatOptions, values]);

  return (
    <output
      ref={ref}
      data-slot="slider-output"
      className={cn("nd-slider__output", className)}
      {...rest}
    >
      {typeof children === "function" ? children(values) : (children ?? formatted)}
    </output>
  );
}

SliderOutput.displayName = "NextDesign.Slider.Output";

function SliderFill({ className, style, ref, ...rest }: SliderFillProps) {
  const ctx = useSliderContext();
  const values = ctx?.values ?? [0];
  const isVertical = ctx?.orientation === "vertical";
  const thumbSpan = 28; // 24px pill + 2px inset on each side

  const startPct = values.length > 1 ? (ctx?.getPercent(values[0]) ?? 0) : 0;
  const endPct =
    values.length > 1
      ? (ctx?.getPercent(values[values.length - 1]) ?? 0)
      : (ctx?.getPercent(values[0]) ?? 0);

  const startOffsetPx = -(startPct / 100) * thumbSpan;
  const spanPct = Math.max(0, endPct - startPct);
  const spanExtraPx = thumbSpan - (spanPct / 100) * thumbSpan;

  const fillStyle = isVertical
    ? {
        bottom: `calc(${startPct}% + ${startOffsetPx}px)`,
        height: `calc(${spanPct}% + ${spanExtraPx}px)`,
      }
    : {
        left: `calc(${startPct}% + ${startOffsetPx}px)`,
        width: `calc(${spanPct}% + ${spanExtraPx}px)`,
      };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="slider-fill"
      className={cn("nd-slider__fill", className)}
      style={{ ...fillStyle, ...style }}
      {...rest}
    />
  );
}

SliderFill.displayName = "NextDesign.Slider.Fill";

function SliderThumb({
  index = 0,
  className,
  style,
  onKeyDown,
  onPointerDown,
  ref,
  ...rest
}: SliderThumbProps) {
  const ctx = useSliderContext();
  const value = ctx?.values[index] ?? ctx?.minValue ?? 0;
  const pct = ctx?.getPercent(value) ?? 0;
  const isVertical = ctx?.orientation === "vertical";

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(event);
    if (!ctx || ctx.isDisabled) return;
    event.stopPropagation();
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);
    target.focus();

    const onMove = (moveEvent: globalThis.PointerEvent) => {
      const nextVal = ctx.valueFromPointer(moveEvent.clientX, moveEvent.clientY);
      ctx.setValueAt(index, nextVal);
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      ctx.commitChangeEnd();
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (!ctx || ctx.isDisabled) return;
    const step = ctx.step;
    const bigStep = step * 10;
    let next: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      next = value + step;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      next = value - step;
    } else if (event.key === "PageUp") {
      next = value + bigStep;
    } else if (event.key === "PageDown") {
      next = value - bigStep;
    } else if (event.key === "Home") {
      next = ctx.minValue;
    } else if (event.key === "End") {
      next = ctx.maxValue;
    }

    if (next !== null) {
      event.preventDefault();
      ctx.setValueAt(index, next);
      ctx.commitChangeEnd();
    }
  };

  const thumbHalfSpan = 14; // half of 28px (24px pill + 2px*2 inset)
  const thumbShiftPx = thumbHalfSpan - (pct / 100) * (thumbHalfSpan * 2);
  const posStyle = isVertical
    ? { bottom: `calc(${pct}% + ${thumbShiftPx}px)` }
    : { left: `calc(${pct}% + ${thumbShiftPx}px)` };

  return (
    <button
      ref={ref}
      type="button"
      role="slider"
      aria-valuemin={ctx?.minValue}
      aria-valuemax={ctx?.maxValue}
      aria-valuenow={value}
      aria-orientation={ctx?.orientation}
      disabled={ctx?.isDisabled}
      data-slot="slider-thumb"
      className={cn("nd-slider__thumb", className)}
      style={{ ...posStyle, ...style }}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      {...rest}
    />
  );
}

SliderThumb.displayName = "NextDesign.Slider.Thumb";

function SliderTrack({
  className,
  children,
  onPointerDown,
  ref,
  ...rest
}: SliderTrackProps) {
  const ctx = useSliderContext();

  const assignRef = (node: HTMLDivElement | null) => {
    if (ctx) {
      (ctx.trackRef as { current: HTMLDivElement | null }).current = node;
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event);
    if (!ctx || ctx.isDisabled) return;

    const clickedVal = ctx.valueFromPointer(event.clientX, event.clientY);
    // Find nearest thumb index
    let nearestIdx = 0;
    let minDist = Infinity;
    ctx.values.forEach((v, idx) => {
      const dist = Math.abs(v - clickedVal);
      if (dist < minDist) {
        minDist = dist;
        nearestIdx = idx;
      }
    });

    ctx.setValueAt(nearestIdx, clickedVal);

    const onMove = (moveEvent: globalThis.PointerEvent) => {
      const nextVal = ctx.valueFromPointer(moveEvent.clientX, moveEvent.clientY);
      ctx.setValueAt(nearestIdx, nextVal);
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      ctx.commitChangeEnd();
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <div
      ref={assignRef}
      data-slot="slider-track"
      className={cn("nd-slider__track", className)}
      onPointerDown={handlePointerDown}
      {...rest}
    >
      {typeof children === "function"
        ? children({ state: { values: ctx?.values ?? [0] } })
        : children}
    </div>
  );
}

SliderTrack.displayName = "NextDesign.Slider.Track";

function SliderMarks({ marks, className, ref, ...rest }: SliderMarksProps) {
  const ctx = useSliderContext();
  if (!ctx || ctx.orientation === "vertical") return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="slider-marks"
      className={cn("nd-slider__marks", className)}
      {...rest}
    >
      {marks.map((mark) => (
        <span
          key={mark.value}
          className="nd-slider__mark"
          style={{ left: `${ctx.getPercent(mark.value)}%` }}
        >
          {mark.label}
        </span>
      ))}
    </div>
  );
}

SliderMarks.displayName = "NextDesign.Slider.Marks";

function SliderRoot({
  value: controlledValue,
  defaultValue = 50,
  onChange,
  onChangeEnd,
  minValue = 0,
  maxValue = 100,
  step = 1,
  orientation = "horizontal",
  isDisabled = false,
  formatOptions,
  name,
  className,
  children,
  ref,
  ...rest
}: SliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isControlled = controlledValue !== undefined;
  const isRange = Array.isArray(isControlled ? controlledValue : defaultValue);

  const [uncontrolledValues, setUncontrolledValues] = useState<number[]>(() =>
    toArray(defaultValue, minValue),
  );

  const currentValues = useMemo(
    () =>
      (isControlled ? toArray(controlledValue, minValue) : uncontrolledValues).map((v) =>
        clamp(v, minValue, maxValue),
      ),
    [controlledValue, isControlled, maxValue, minValue, uncontrolledValues],
  );

  const latestRef = useRef<number[]>(currentValues);
  latestRef.current = currentValues;

  const getPercent = useCallback(
    (val: number) => {
      if (maxValue <= minValue) return 0;
      return ((clamp(val, minValue, maxValue) - minValue) / (maxValue - minValue)) * 100;
    },
    [maxValue, minValue],
  );

  const valueFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const track = trackRef.current;
      if (!track) return minValue;
      const rect = track.getBoundingClientRect();
      const ratio =
        orientation === "vertical"
          ? 1 - (clientY - rect.top) / Math.max(1, rect.height)
          : (clientX - rect.left) / Math.max(1, rect.width);
      const raw = minValue + clamp(ratio, 0, 1) * (maxValue - minValue);
      return snapToStep(raw, minValue, maxValue, step);
    },
    [maxValue, minValue, orientation, step],
  );

  const setValueAt = useCallback(
    (index: number, nextRaw: number) => {
      if (isDisabled) return;
      const snapped = snapToStep(nextRaw, minValue, maxValue, step);
      const next = [...latestRef.current];
      next[index] = snapped;

      // Prevent crossing for range sliders
      if (next.length > 1) {
        if (index > 0 && next[index] < next[index - 1]) {
          next[index] = next[index - 1];
        }
        if (index < next.length - 1 && next[index] > next[index + 1]) {
          next[index] = next[index + 1];
        }
      }

      latestRef.current = next;
      if (!isControlled) {
        setUncontrolledValues(next);
      }
      onChange?.(isRange ? next : next[0]);
    },
    [isControlled, isDisabled, isRange, maxValue, minValue, onChange, step],
  );

  const commitChangeEnd = useCallback(() => {
    const vals = latestRef.current;
    onChangeEnd?.(isRange ? vals : vals[0]);
  }, [isRange, onChangeEnd]);

  const contextValue = useMemo(
    () => ({
      values: currentValues,
      isRange,
      minValue,
      maxValue,
      step,
      orientation,
      isDisabled,
      formatOptions,
      trackRef,
      setValueAt,
      commitChangeEnd,
      getPercent,
      valueFromPointer,
    }),
    [
      commitChangeEnd,
      currentValues,
      formatOptions,
      getPercent,
      isDisabled,
      isRange,
      maxValue,
      minValue,
      orientation,
      setValueAt,
      step,
      valueFromPointer,
    ],
  );

  return (
    <SliderContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="slider"
        data-orientation={orientation}
        data-disabled={isDisabled ? "true" : undefined}
        className={cn(
          "nd-slider",
          orientation === "vertical" && "nd-slider--vertical",
          className,
        )}
        {...rest}
      >
        {name &&
          currentValues.map((v, idx) => (
            <input key={idx} type="hidden" name={name} value={String(v)} />
          ))}
        {children}
      </div>
    </SliderContext.Provider>
  );
}

SliderRoot.displayName = "NextDesign.Slider";

/**
 * Compound Slider component following HeroUI v3 anatomy
 * (Slider, Slider.Output, Slider.Track, Slider.Fill, Slider.Thumb, Slider.Marks).
 */
export const Slider = Object.assign(SliderRoot, {
  Output: SliderOutput,
  Track: SliderTrack,
  Fill: SliderFill,
  Thumb: SliderThumb,
  Marks: SliderMarks,
});

export { SliderFill, SliderMarks, SliderOutput, SliderThumb, SliderTrack };
