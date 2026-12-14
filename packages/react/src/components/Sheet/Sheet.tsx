import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";
import {
  SheetContext,
  useSheetContext,
  type SheetBackdropVariant,
  type SheetPlacement,
} from "./SheetContext";
import "./Sheet.css";

export type { SheetBackdropVariant, SheetPlacement } from "./SheetContext";

export interface SheetProps {
  /** Edge from which the sheet slides out: `"bottom"` (default), `"top"`, `"left"`, or `"right"`. */
  placement?: SheetPlacement;
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state (uncontrolled). Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Whether clicking the backdrop closes the sheet. Defaults to `true`. */
  isDismissable?: boolean;
  /** Whether pressing Escape is disabled for closing. Defaults to `false`. */
  isKeyboardDismissDisabled?: boolean;
  /** Optional snap heights/widths (e.g. `["42vh", "80vh"]`) cycled by clicking `Sheet.Handle`. */
  snapPoints?: string[];
  /** Initial index into `snapPoints`. Defaults to `0`. */
  defaultSnapIndex?: number;
  children?: ReactNode;
}

export interface SheetTriggerProps {
  children: ReactElement<{ onClick?: (e: MouseEvent) => void }>;
}

export interface SheetCloseProps {
  children: ReactElement<{ onClick?: (e: MouseEvent) => void }>;
}

export interface SheetBackdropProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual backdrop style: `"opaque"` (default), `"blur"`, or `"transparent"`. */
  variant?: SheetBackdropVariant;
  /** Optional override for backdrop click dismissal. */
  isDismissable?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SheetContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SheetDialogProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SheetHandleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: Ref<HTMLButtonElement>;
}

export interface SheetHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SheetHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

export interface SheetBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SheetFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SheetCloseTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

function CloseIconSvg() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SheetTrigger({ children }: SheetTriggerProps) {
  const ctx = useSheetContext();
  if (!isValidElement(children)) return null;

  return cloneElement(children, {
    onClick: (event: MouseEvent) => {
      children.props.onClick?.(event);
      if (!event.defaultPrevented) {
        ctx?.open();
      }
    },
  });
}

SheetTrigger.displayName = "NextDesign.Sheet.Trigger";

function SheetClose({ children }: SheetCloseProps) {
  const ctx = useSheetContext();
  if (!isValidElement(children)) return null;

  return cloneElement(children, {
    onClick: (event: MouseEvent) => {
      children.props.onClick?.(event);
      if (!event.defaultPrevented) {
        ctx?.close();
      }
    },
  });
}

SheetClose.displayName = "NextDesign.Sheet.Close";

function SheetBackdrop({
  variant = "opaque",
  isDismissable,
  className,
  children,
  onClick,
  ref,
  ...rest
}: SheetBackdropProps) {
  const ctx = useSheetContext();
  if (!ctx?.isOpen) return null;

  const canDismiss = isDismissable ?? ctx.isDismissable;

  const content = (
    <div
      ref={ref}
      data-slot="sheet-backdrop"
      data-variant={variant}
      className={cn(
        "nd-sheet__backdrop",
        `nd-sheet__backdrop--${variant}`,
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (canDismiss && e.target === e.currentTarget) {
          ctx.close();
        }
      }}
      {...rest}
    >
      {children}
    </div>
  );

  if (typeof document === "undefined") return content;
  return createPortal(content, document.body);
}

SheetBackdrop.displayName = "NextDesign.Sheet.Backdrop";

function SheetContent({
  className,
  style,
  children,
  ref,
  ...rest
}: SheetContentProps) {
  const ctx = useSheetContext();
  const placement = ctx?.placement ?? "bottom";
  const activeSnap = ctx?.snapPoints?.[ctx.activeSnapIndex];

  const snapStyle: CSSProperties = {};
  if (activeSnap) {
    if (placement === "bottom" || placement === "top") {
      snapStyle.height = activeSnap;
      snapStyle.maxHeight = "95vh";
    } else {
      snapStyle.width = activeSnap;
      snapStyle.maxWidth = "95vw";
    }
  }

  return (
    <div
      ref={ref}
      data-slot="sheet-content"
      data-placement={placement}
      className={cn("nd-sheet__content", `nd-sheet__content--${placement}`, className)}
      style={{ ...snapStyle, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

SheetContent.displayName = "NextDesign.Sheet.Content";

function SheetDialog({
  className,
  children,
  onClick,
  ref,
  ...rest
}: SheetDialogProps) {
  const ctx = useSheetContext();

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ctx?.headingId}
      aria-describedby={ctx?.bodyId}
      data-slot="sheet-dialog"
      className={cn("nd-sheet__dialog", className)}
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

SheetDialog.displayName = "NextDesign.Sheet.Dialog";

function SheetHandle({
  className,
  onClick,
  "aria-label": ariaLabel = "切换面板高度",
  ref,
  ...rest
}: SheetHandleProps) {
  const ctx = useSheetContext();

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="sheet-handle"
      className={cn("nd-sheet__handle", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          ctx?.cycleSnapPoint();
        }
      }}
      {...rest}
    />
  );
}

SheetHandle.displayName = "NextDesign.Sheet.Handle";

function SheetHeader({ className, children, ref, ...rest }: SheetHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="sheet-header"
      className={cn("nd-sheet__header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

SheetHeader.displayName = "NextDesign.Sheet.Header";

function SheetHeading({ className, children, ref, ...rest }: SheetHeadingProps) {
  const ctx = useSheetContext();

  return (
    <h2
      ref={ref}
      id={ctx?.headingId}
      data-slot="sheet-heading"
      className={cn("nd-sheet__heading", className)}
      {...rest}
    >
      {children}
    </h2>
  );
}

SheetHeading.displayName = "NextDesign.Sheet.Heading";

function SheetBody({ className, children, ref, ...rest }: SheetBodyProps) {
  const ctx = useSheetContext();

  return (
    <div
      ref={ref}
      id={ctx?.bodyId}
      data-slot="sheet-body"
      className={cn("nd-sheet__body", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

SheetBody.displayName = "NextDesign.Sheet.Body";

function SheetFooter({ className, children, ref, ...rest }: SheetFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="sheet-footer"
      className={cn("nd-sheet__footer", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

SheetFooter.displayName = "NextDesign.Sheet.Footer";

function SheetCloseTrigger({
  className,
  children,
  onClick,
  "aria-label": ariaLabel = "关闭面板",
  ref,
  ...rest
}: SheetCloseTriggerProps) {
  const ctx = useSheetContext();

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="sheet-close-trigger"
      className={cn("nd-sheet__close-trigger", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          ctx?.close();
        }
      }}
      {...rest}
    >
      {children ?? <CloseIconSvg />}
    </button>
  );
}

SheetCloseTrigger.displayName = "NextDesign.Sheet.CloseTrigger";

function SheetRoot({
  placement = "bottom",
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isDismissable = true,
  isKeyboardDismissDisabled = false,
  snapPoints,
  defaultSnapIndex = 0,
  children,
}: SheetProps) {
  const autoId = useId();
  const headingId = `nd-sheet-heading-${autoId}`;
  const bodyId = `nd-sheet-body-${autoId}`;

  const isControlled = controlledOpen !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const currentOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const [activeSnapIndex, setActiveSnapIndex] = useState(defaultSnapIndex);

  const setIsOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      if (!next) {
        setActiveSnapIndex(defaultSnapIndex);
      }
      onOpenChange?.(next);
    },
    [defaultSnapIndex, isControlled, onOpenChange],
  );

  const open = useCallback(() => setIsOpen(true), [setIsOpen]);
  const close = useCallback(() => setIsOpen(false), [setIsOpen]);

  const cycleSnapPoint = useCallback(() => {
    if (!snapPoints || snapPoints.length < 2) return;
    setActiveSnapIndex((prev) => (prev + 1) % snapPoints.length);
  }, [snapPoints]);

  useEffect(() => {
    if (!currentOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isKeyboardDismissDisabled) {
        close();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, currentOpen, isKeyboardDismissDisabled]);

  const contextValue = useMemo(
    () => ({
      isOpen: currentOpen,
      setIsOpen,
      open,
      close,
      placement,
      isDismissable,
      isKeyboardDismissDisabled,
      snapPoints,
      activeSnapIndex,
      cycleSnapPoint,
      headingId,
      bodyId,
    }),
    [
      activeSnapIndex,
      bodyId,
      close,
      currentOpen,
      cycleSnapPoint,
      headingId,
      isDismissable,
      isKeyboardDismissDisabled,
      open,
      placement,
      setIsOpen,
      snapPoints,
    ],
  );

  return <SheetContext.Provider value={contextValue}>{children}</SheetContext.Provider>;
}

SheetRoot.displayName = "NextDesign.Sheet";

/**
 * Compound Sheet component following HeroUI v3 anatomy
 * (Sheet, Sheet.Trigger, Sheet.Backdrop, Sheet.Content, Sheet.Dialog,
 * Sheet.Handle, Sheet.Header, Sheet.Heading, Sheet.Body, Sheet.Footer,
 * Sheet.Close, Sheet.CloseTrigger).
 */
export const Sheet = Object.assign(SheetRoot, {
  Trigger: SheetTrigger,
  Backdrop: SheetBackdrop,
  Content: SheetContent,
  Dialog: SheetDialog,
  Handle: SheetHandle,
  Header: SheetHeader,
  Heading: SheetHeading,
  Body: SheetBody,
  Footer: SheetFooter,
  Close: SheetClose,
  CloseTrigger: SheetCloseTrigger,
});

export {
  SheetBackdrop,
  SheetBody,
  SheetClose,
  SheetCloseTrigger,
  SheetContent,
  SheetDialog,
  SheetFooter,
  SheetHandle,
  SheetHeader,
  SheetHeading,
  SheetTrigger,
};
