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
  PopoverContext,
  usePopoverContext,
  type PopoverPlacement,
  type PopoverSide,
} from "./PopoverContext";
import "./Popover.css";

export type { PopoverPlacement, PopoverSide } from "./PopoverContext";

export interface PopoverProps {
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state (uncontrolled). Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  children?: ReactNode;
}

export interface PopoverTriggerProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Preferred placement relative to the trigger. Defaults to `"bottom"`. */
  placement?: PopoverPlacement;
  /** Distance in pixels between trigger and popover. Defaults to `8`. */
  offset?: number;
  /** Automatically flips to the opposite side if overflowing the viewport. Defaults to `true`. */
  shouldFlip?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface PopoverArrowProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
}

export interface PopoverDialogProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface PopoverHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

function parsePlacement(placement: PopoverPlacement): {
  side: PopoverSide;
  align: "center" | "start" | "end";
} {
  const [side, align] = placement.split("-") as [
    PopoverSide,
    "start" | "end" | undefined,
  ];
  return { side, align: align ?? "center" };
}

function PopoverTrigger({
  className,
  children,
  onClick,
  ref,
  ...rest
}: PopoverTriggerProps) {
  const ctx = usePopoverContext();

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
      data-slot="popover-trigger"
      aria-haspopup="dialog"
      aria-expanded={ctx?.isOpen ?? false}
      className={cn("nd-popover__trigger-wrap", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          ctx?.toggle();
        }
      }}
      {...rest}
    >
      {children}
    </span>
  );
}

PopoverTrigger.displayName = "NextDesign.Popover.Trigger";

function PopoverContent({
  placement = "bottom",
  offset = 8,
  shouldFlip = true,
  className,
  style,
  children,
  ref,
  ...rest
}: PopoverContentProps) {
  const ctx = usePopoverContext();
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
    let side: PopoverSide = initialSide;

    if (shouldFlip) {
      if (
        side === "bottom" &&
        triggerRect.bottom + offset + contentRect.height > vh - pad &&
        triggerRect.top - offset - contentRect.height >= pad
      ) {
        side = "top";
      } else if (
        side === "top" &&
        triggerRect.top - offset - contentRect.height < pad &&
        triggerRect.bottom + offset + contentRect.height <= vh - pad
      ) {
        side = "bottom";
      } else if (
        side === "right" &&
        triggerRect.right + offset + contentRect.width > vw - pad &&
        triggerRect.left - offset - contentRect.width >= pad
      ) {
        side = "left";
      } else if (
        side === "left" &&
        triggerRect.left - offset - contentRect.width < pad &&
        triggerRect.right + offset + contentRect.width <= vw - pad
      ) {
        side = "right";
      }
    }

    ctx.setResolvedSide(side);

    let top = 0;
    let left = 0;

    if (side === "bottom" || side === "top") {
      top =
        side === "bottom"
          ? triggerRect.bottom + offset
          : triggerRect.top - contentRect.height - offset;

      if (align === "start") {
        left = triggerRect.left;
      } else if (align === "end") {
        left = triggerRect.right - contentRect.width;
      } else {
        left = triggerRect.left + triggerRect.width / 2 - contentRect.width / 2;
      }
    } else {
      left =
        side === "right"
          ? triggerRect.right + offset
          : triggerRect.left - contentRect.width - offset;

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

  if (!ctx?.isOpen) return null;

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
      data-slot="popover-content"
      data-placement={placement}
      data-side={ctx.resolvedSide}
      className={cn("nd-popover__content", className)}
      style={{
        top: coords.top,
        left: coords.left,
        visibility: coords.ready ? "visible" : "hidden",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );

  if (typeof document === "undefined") return node;
  return createPortal(node, document.body);
}

PopoverContent.displayName = "NextDesign.Popover.Content";

function PopoverArrow({ className, ref, ...rest }: PopoverArrowProps) {
  const ctx = usePopoverContext();
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="popover-arrow"
      data-side={ctx?.resolvedSide ?? "bottom"}
      className={cn("nd-popover__arrow", className)}
      {...rest}
    />
  );
}

PopoverArrow.displayName = "NextDesign.Popover.Arrow";

function PopoverDialog({
  className,
  children,
  onClick,
  ref,
  ...rest
}: PopoverDialogProps) {
  const ctx = usePopoverContext();

  return (
    <div
      ref={ref}
      role="dialog"
      aria-labelledby={ctx?.headingId}
      data-slot="popover-dialog"
      className={cn("nd-popover__dialog", className)}
      onClick={(e) => {
        onClick?.(e);
        const target = e.target as HTMLElement | null;
        const closeTrigger = target?.closest?.('[slot="close"], [data-slot="close"]');
        if (closeTrigger && !e.defaultPrevented) {
          ctx?.close();
        }
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

PopoverDialog.displayName = "NextDesign.Popover.Dialog";

function PopoverHeading({ className, children, ref, ...rest }: PopoverHeadingProps) {
  const ctx = usePopoverContext();
  return (
    <h3
      ref={ref}
      id={ctx?.headingId}
      data-slot="popover-heading"
      className={cn("nd-popover__heading", className)}
      {...rest}
    >
      {children}
    </h3>
  );
}

PopoverHeading.displayName = "NextDesign.Popover.Heading";

function PopoverRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: PopoverProps) {
  const headingId = `nd-popover-heading-${useId()}`;
  const triggerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [resolvedSide, setResolvedSide] = useState<PopoverSide>("bottom");

  const isControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const currentOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const setIsOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const toggle = useCallback(() => setIsOpen(!currentOpen), [currentOpen, setIsOpen]);
  const close = useCallback(() => setIsOpen(false), [setIsOpen]);

  useEffect(() => {
    if (!currentOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        contentRef.current?.contains(target)
      ) {
        return;
      }
      close();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, currentOpen]);

  const contextValue = useMemo(
    () => ({
      isOpen: currentOpen,
      setIsOpen,
      toggle,
      close,
      triggerRef,
      contentRef,
      headingId,
      resolvedSide,
      setResolvedSide,
    }),
    [close, currentOpen, headingId, resolvedSide, setIsOpen, toggle],
  );

  return (
    <PopoverContext.Provider value={contextValue}>
      {children}
    </PopoverContext.Provider>
  );
}

PopoverRoot.displayName = "NextDesign.Popover";

/**
 * Compound Popover component following HeroUI v3 anatomy
 * (Popover, Popover.Trigger, Popover.Content, Popover.Arrow,
 * Popover.Dialog, Popover.Heading).
 */
export const Popover = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Arrow: PopoverArrow,
  Dialog: PopoverDialog,
  Heading: PopoverHeading,
});

export {
  PopoverArrow,
  PopoverContent,
  PopoverDialog,
  PopoverHeading,
  PopoverTrigger,
};
