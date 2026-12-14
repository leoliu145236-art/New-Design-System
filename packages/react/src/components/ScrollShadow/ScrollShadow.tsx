import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import "./ScrollShadow.css";

export type ScrollShadowOrientation = "vertical" | "horizontal";
export type ScrollShadowVisibility =
  | "auto"
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "both"
  | "none";

export interface ScrollShadowProps extends HTMLAttributes<HTMLDivElement> {
  /** Scroll direction: `"vertical"` (default) or `"horizontal"`. */
  orientation?: ScrollShadowOrientation;
  /** Fade shadow size in pixels. Defaults to `40`. */
  size?: number;
  /** Scroll offset threshold in pixels before showing edge shadows. Defaults to `0`. */
  offset?: number;
  /** Hides native scrollbars while preserving scrolling. Defaults to `false`. */
  hideScrollBar?: boolean;
  /** Enables or disables scroll shadow masks. Defaults to `true`. */
  isEnabled?: boolean;
  /** Shadow visibility mode. Defaults to `"auto"`. */
  visibility?: ScrollShadowVisibility;
  /** Fired whenever computed shadow visibility changes. */
  onVisibilityChange?: (visibility: ScrollShadowVisibility) => void;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export function ScrollShadow({
  orientation = "vertical",
  size = 40,
  offset = 0,
  hideScrollBar = false,
  isEnabled = true,
  visibility = "auto",
  onVisibilityChange,
  className,
  style,
  children,
  onScroll,
  ref,
  ...rest
}: ScrollShadowProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [autoVisibility, setAutoVisibility] = useState<ScrollShadowVisibility>("none");
  const lastReportedRef = useRef<ScrollShadowVisibility>("none");

  const computeVisibility = useCallback(() => {
    const el = containerRef.current;
    if (!el || !isEnabled || visibility !== "auto") return;

    let next: ScrollShadowVisibility = "none";

    if (orientation === "vertical") {
      const hasOverflow = el.scrollHeight > el.clientHeight + 1;
      if (hasOverflow) {
        const showTop = el.scrollTop > offset;
        const showBottom = el.scrollTop + el.clientHeight + offset < el.scrollHeight - 1;
        if (showTop && showBottom) next = "both";
        else if (showTop) next = "top";
        else if (showBottom) next = "bottom";
      }
    } else {
      const hasOverflow = el.scrollWidth > el.clientWidth + 1;
      if (hasOverflow) {
        const showLeft = el.scrollLeft > offset;
        const showRight = el.scrollLeft + el.clientWidth + offset < el.scrollWidth - 1;
        if (showLeft && showRight) next = "both";
        else if (showLeft) next = "left";
        else if (showRight) next = "right";
      }
    }

    setAutoVisibility(next);
    if (lastReportedRef.current !== next) {
      lastReportedRef.current = next;
      onVisibilityChange?.(next);
    }
  }, [isEnabled, offset, onVisibilityChange, orientation, visibility]);

  useEffect(() => {
    computeVisibility();
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => computeVisibility());
    observer.observe(el);
    return () => observer.disconnect();
  }, [computeVisibility, children]);

  const assignRef = (node: HTMLDivElement | null) => {
    containerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const activeVisibility: ScrollShadowVisibility = !isEnabled
    ? "none"
    : visibility === "auto"
      ? autoVisibility
      : visibility;

  const isVertical = orientation === "vertical";
  const dataTop = isVertical && activeVisibility === "top" ? "true" : undefined;
  const dataBottom = isVertical && activeVisibility === "bottom" ? "true" : undefined;
  const dataTopBottom = isVertical && activeVisibility === "both" ? "true" : undefined;
  const dataLeft = !isVertical && activeVisibility === "left" ? "true" : undefined;
  const dataRight = !isVertical && activeVisibility === "right" ? "true" : undefined;
  const dataLeftRight = !isVertical && activeVisibility === "both" ? "true" : undefined;

  const mergedStyle = {
    "--nd-scroll-shadow-size": `${size}px`,
    ...style,
  } as CSSProperties;

  return (
    <div
      ref={assignRef}
      data-slot="scroll-shadow"
      data-orientation={orientation}
      data-top-scroll={dataTop}
      data-bottom-scroll={dataBottom}
      data-top-bottom-scroll={dataTopBottom}
      data-left-scroll={dataLeft}
      data-right-scroll={dataRight}
      data-left-right-scroll={dataLeftRight}
      className={cn(
        "nd-scroll-shadow",
        `nd-scroll-shadow--${orientation}`,
        hideScrollBar && "nd-scroll-shadow--hide-scrollbar",
        className,
      )}
      style={mergedStyle}
      onScroll={(e) => {
        onScroll?.(e);
        computeVisibility();
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

ScrollShadow.displayName = "NextDesign.ScrollShadow";
