import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";
import {
  TooltipContext,
  useTooltipContext,
  type TooltipPlacement,
  type TooltipSide,
  type TooltipTriggerMode,
} from "./TooltipContext";
import "./Tooltip.css";

export type {
  TooltipPlacement,
  TooltipSide,
  TooltipTriggerMode,
} from "./TooltipContext";

export interface TooltipProps {
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state (uncontrolled). Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Delay in milliseconds before showing the tooltip. Defaults to `250`. */
  delay?: number;
  /** Delay in milliseconds before hiding the tooltip. Defaults to `120`. */
  closeDelay?: number;
  /** Activation trigger mode: `"hover"` (default, hover + focus) or `"focus"` (focus only). */
  trigger?: TooltipTriggerMode;
  /** Disables the tooltip completely. */
  isDisabled?: boolean;
  children?: ReactNode;
}

export interface TooltipTriggerProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface TooltipContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Preferred placement relative to the trigger. Defaults to `"top"`. */
  placement?: TooltipPlacement;
  /** Distance in pixels between trigger and tooltip. Defaults to `8`. */
  offset?: number;
  /** Automatically flips to the opposite side if overflowing the viewport. Defaults to `true`. */
  shouldFlip?: boolean;
  /** Automatically renders a directional pointer arrow. Defaults to `false`. */
  showArrow?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TooltipArrowProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
}

function parsePlacement(placement: TooltipPlacement): {
  side: TooltipSide;
  align: "center" | "start" | "end";
} {
  const [side, align] = placement.split("-") as [
    TooltipSide,
    "start" | "end" | undefined,
  ];
  return { side, align: align ?? "center" };
}

function TooltipTrigger({
  className,
  children,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ref,
  ...rest
}: TooltipTriggerProps) {
  const ctx = useTooltipContext();

  const assignRef = (node: HTMLSpanElement | null) => {
    if (ctx) {
      (ctx.triggerRef as { current: HTMLElement | null }).current = node;
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLSpanElement | null }).current = node;
    }
  };

  return (
    <span
      ref={assignRef}
      data-slot="tooltip-trigger"
      aria-describedby={ctx?.isOpen ? ctx.tooltipId : undefined}
      className={cn("nd-tooltip__trigger-wrap", className)}
      onMouseEnter={(e) => {
        onMouseEnter?.(e);
        if (ctx && !ctx.isDisabled && ctx.triggerMode === "hover") {
          ctx.openWithDelay();
        }
      }}
      onMouseLeave={(e) => {
        onMouseLeave?.(e);
        if (ctx && ctx.triggerMode === "hover") {
          ctx.closeWithDelay();
        }
      }}
      onFocus={(e) => {
        onFocus?.(e);
        if (ctx && !ctx.isDisabled) {
          ctx.openImmediate();
        }
      }}
      onBlur={(e) => {
        onBlur?.(e);
        if (ctx) {
          ctx.closeImmediate();
        }
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

TooltipTrigger.displayName = "NextDesign.Tooltip.Trigger";

function TooltipArrow({ className, ref, ...rest }: TooltipArrowProps) {
  const ctx = useTooltipContext();
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="tooltip-arrow"
      data-side={ctx?.resolvedSide ?? "top"}
      className={cn("nd-tooltip__arrow", className)}
      {...rest}
    />
  );
}

TooltipArrow.displayName = "NextDesign.Tooltip.Arrow";

function TooltipContent({
  placement = "top",
  offset = 8,
  shouldFlip = true,
  showArrow = false,
  className,
  style,
  children,
  ref,
  ...rest
}: TooltipContentProps) {
  const ctx = useTooltipContext();
  const [coords, setCoords] = useState<{ top: number; left: number; ready: boolean }>({
    top: 0,
    left: 0,
    ready: false,
  });

  const updatePosition = useCallback(() => {
    const triggerEl = ctx?.triggerRef.current;
    const contentEl = ctx?.contentRef.current;
    if (!triggerEl || !contentEl) return;

    const triggerRect = triggerEl.getBoundingClientRect();
    const contentRect = contentEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 8;

    const { side: initialSide, align } = parsePlacement(placement);
    let side: TooltipSide = initialSide;

    if (shouldFlip) {
      if (
        side === "top" &&
        triggerRect.top - offset - contentRect.height < pad &&
        triggerRect.bottom + offset + contentRect.height <= vh - pad
      ) {
        side = "bottom";
      } else if (
        side === "bottom" &&
        triggerRect.bottom + offset + contentRect.height > vh - pad &&
        triggerRect.top - offset - contentRect.height >= pad
      ) {
        side = "top";
      } else if (
        side === "left" &&
        triggerRect.left - offset - contentRect.width < pad &&
        triggerRect.right + offset + contentRect.width <= vw - pad
      ) {
        side = "right";
      } else if (
        side === "right" &&
        triggerRect.right + offset + contentRect.width > vw - pad &&
        triggerRect.left - offset - contentRect.width >= pad
      ) {
        side = "left";
      }
    }

    ctx.setResolvedSide(side);

    let top = 0;
    let left = 0;

    if (side === "top" || side === "bottom") {
      top =
        side === "top"
          ? triggerRect.top - contentRect.height - offset
          : triggerRect.bottom + offset;

      if (align === "start") {
        left = triggerRect.left;
      } else if (align === "end") {
        left = triggerRect.right - contentRect.width;
      } else {
        left = triggerRect.left + triggerRect.width / 2 - contentRect.width / 2;
      }
    } else {
      left =
        side === "left"
          ? triggerRect.left - contentRect.width - offset
          : triggerRect.right + offset;

      if (align === "start") {
        top = triggerRect.top;
      } else if (align === "end") {
        top = triggerRect.bottom - contentRect.height;
      } else {
        top = triggerRect.top + triggerRect.height / 2 - contentRect.height / 2;
      }
    }

    left = Math.min(Math.max(left, pad), Math.max(pad, vw - contentRect.width - pad));
    top = Math.min(Math.max(top, pad), Math.max(pad, vh - contentRect.height - pad));

    setCoords({ top, left, ready: true });
  }, [ctx, offset, placement, shouldFlip]);

  useLayoutEffect(() => {
    if (!ctx?.isOpen) return;
    updatePosition();
  }, [ctx?.isOpen, updatePosition]);

  useEffect(() => {
    if (!ctx?.isOpen) return;
    const handleReposition = () => updatePosition();
    window.addEventListener("scroll", handleReposition, true);
    window.addEventListener("resize", handleReposition);
    return () => {
      window.removeEventListener("scroll", handleReposition, true);
      window.removeEventListener("resize", handleReposition);
    };
  }, [ctx?.isOpen, updatePosition]);

  if (!ctx?.isOpen || ctx.isDisabled) return null;

  const assignRef = (node: HTMLDivElement | null) => {
    (ctx.contentRef as { current: HTMLDivElement | null }).current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLDivElement | null }).current = node;
    }
  };

  const node = (
    <div
      ref={assignRef}
      id={ctx.tooltipId}
      role="tooltip"
      data-slot="tooltip-content"
      data-placement={placement}
      data-side={ctx.resolvedSide}
      className={cn("nd-tooltip__content", className)}
      style={{
        top: coords.top,
        left: coords.left,
        visibility: coords.ready ? "visible" : "hidden",
        ...style,
      }}
      {...rest}
    >
      {children}
      {showArrow && <TooltipArrow />}
    </div>
  );

  if (typeof document === "undefined") return node;
  return createPortal(node, document.body);
}

TooltipContent.displayName = "NextDesign.Tooltip.Content";

function TooltipRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  delay = 250,
  closeDelay = 120,
  trigger = "hover",
  isDisabled = false,
  children,
}: TooltipProps) {
  const tooltipId = `nd-tooltip-${useId()}`;
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [resolvedSide, setResolvedSide] = useState<TooltipSide>("top");

  const isControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const currentOpen = isDisabled
    ? false
    : isControlled
      ? controlledOpen
      : uncontrolledOpen;

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const setIsOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const openImmediate = useCallback(() => {
    if (isDisabled) return;
    clearPendingTimer();
    setIsOpen(true);
  }, [clearPendingTimer, isDisabled, setIsOpen]);

  const closeImmediate = useCallback(() => {
    clearPendingTimer();
    setIsOpen(false);
  }, [clearPendingTimer, setIsOpen]);

  const openWithDelay = useCallback(() => {
    if (isDisabled) return;
    clearPendingTimer();
    if (delay <= 0) {
      setIsOpen(true);
      return;
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setIsOpen(true);
    }, delay);
  }, [clearPendingTimer, delay, isDisabled, setIsOpen]);

  const closeWithDelay = useCallback(() => {
    clearPendingTimer();
    if (closeDelay <= 0) {
      setIsOpen(false);
      return;
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setIsOpen(false);
    }, closeDelay);
  }, [clearPendingTimer, closeDelay, setIsOpen]);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  useEffect(() => {
    if (!currentOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeImmediate();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeImmediate, currentOpen]);

  const contextValue = useMemo(
    () => ({
      isOpen: currentOpen,
      isDisabled,
      triggerMode: trigger,
      openWithDelay,
      closeWithDelay,
      openImmediate,
      closeImmediate,
      triggerRef,
      contentRef,
      tooltipId,
      resolvedSide,
      setResolvedSide,
    }),
    [
      closeImmediate,
      closeWithDelay,
      currentOpen,
      isDisabled,
      openImmediate,
      openWithDelay,
      resolvedSide,
      tooltipId,
      trigger,
    ],
  );

  return (
    <TooltipContext.Provider value={contextValue}>
      {children}
    </TooltipContext.Provider>
  );
}

TooltipRoot.displayName = "NextDesign.Tooltip";

/**
 * Compound Tooltip component following HeroUI v3 anatomy
 * (Tooltip, Tooltip.Trigger, Tooltip.Content, Tooltip.Arrow).
 */
export const Tooltip = Object.assign(TooltipRoot, {
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  Arrow: TooltipArrow,
});

export { TooltipArrow, TooltipContent, TooltipTrigger };
