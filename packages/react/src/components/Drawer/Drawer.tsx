import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";
import {
  DrawerContext,
  useDrawerContext,
  type DrawerBackdropVariant,
  type DrawerPlacement,
  type DrawerSize,
} from "./DrawerContext";
import "./Drawer.css";

export type {
  DrawerBackdropVariant,
  DrawerPlacement,
  DrawerSize,
} from "./DrawerContext";

export interface DrawerProps {
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state (uncontrolled). Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Whether clicking the backdrop closes the drawer. Defaults to `true`. */
  isDismissable?: boolean;
  /** Whether pressing Escape is disabled for closing. Defaults to `false`. */
  isKeyboardDismissDisabled?: boolean;
  children?: ReactNode;
}

export interface DrawerTriggerProps {
  children: ReactElement<{ onClick?: (e: MouseEvent) => void }>;
}

export interface DrawerBackdropProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual backdrop style: `"opaque"` (default), `"blur"`, or `"transparent"`. */
  variant?: DrawerBackdropVariant;
  /** Optional override for backdrop click dismissal. */
  isDismissable?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DrawerContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Edge from which the drawer slides out: `"right"` (default), `"left"`, `"top"`, or `"bottom"`. */
  placement?: DrawerPlacement;
  /** Panel size scale: `"sm"`, `"md"` (default), `"lg"`, or `"full"`. */
  size?: DrawerSize;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DrawerDialogProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DrawerHandleProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>;
}

export interface DrawerHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DrawerHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

export interface DrawerBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DrawerFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DrawerCloseTriggerProps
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

function DrawerTrigger({ children }: DrawerTriggerProps) {
  const ctx = useDrawerContext();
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

DrawerTrigger.displayName = "NextDesign.Drawer.Trigger";

function DrawerBackdrop({
  variant = "opaque",
  isDismissable,
  className,
  children,
  onClick,
  ref,
  ...rest
}: DrawerBackdropProps) {
  const ctx = useDrawerContext();
  if (!ctx?.isOpen) return null;

  const canDismiss = isDismissable ?? ctx.isDismissable;

  const content = (
    <div
      ref={ref}
      data-slot="drawer-backdrop"
      data-variant={variant}
      className={cn(
        "nd-drawer__backdrop",
        `nd-drawer__backdrop--${variant}`,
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

DrawerBackdrop.displayName = "NextDesign.Drawer.Backdrop";

function DrawerContent({
  placement = "right",
  size = "md",
  className,
  children,
  ref,
  ...rest
}: DrawerContentProps) {
  return (
    <div
      ref={ref}
      data-slot="drawer-content"
      data-placement={placement}
      data-size={size}
      className={cn(
        "nd-drawer__content",
        `nd-drawer__content--${placement}`,
        `nd-drawer__content--${size}`,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

DrawerContent.displayName = "NextDesign.Drawer.Content";

function DrawerDialog({
  className,
  children,
  onClick,
  ref,
  ...rest
}: DrawerDialogProps) {
  const ctx = useDrawerContext();

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ctx?.headingId}
      aria-describedby={ctx?.bodyId}
      data-slot="drawer-dialog"
      className={cn("nd-drawer__dialog", className)}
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

DrawerDialog.displayName = "NextDesign.Drawer.Dialog";

function DrawerHandle({ className, ref, ...rest }: DrawerHandleProps) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="drawer-handle"
      className={cn("nd-drawer__handle", className)}
      {...rest}
    />
  );
}

DrawerHandle.displayName = "NextDesign.Drawer.Handle";

function DrawerHeader({ className, children, ref, ...rest }: DrawerHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="drawer-header"
      className={cn("nd-drawer__header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

DrawerHeader.displayName = "NextDesign.Drawer.Header";

function DrawerHeading({ className, children, ref, ...rest }: DrawerHeadingProps) {
  const ctx = useDrawerContext();

  return (
    <h2
      ref={ref}
      id={ctx?.headingId}
      data-slot="drawer-heading"
      className={cn("nd-drawer__heading", className)}
      {...rest}
    >
      {children}
    </h2>
  );
}

DrawerHeading.displayName = "NextDesign.Drawer.Heading";

function DrawerBody({ className, children, ref, ...rest }: DrawerBodyProps) {
  const ctx = useDrawerContext();

  return (
    <div
      ref={ref}
      id={ctx?.bodyId}
      data-slot="drawer-body"
      className={cn("nd-drawer__body", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

DrawerBody.displayName = "NextDesign.Drawer.Body";

function DrawerFooter({ className, children, ref, ...rest }: DrawerFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="drawer-footer"
      className={cn("nd-drawer__footer", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

DrawerFooter.displayName = "NextDesign.Drawer.Footer";

function DrawerCloseTrigger({
  className,
  children,
  onClick,
  "aria-label": ariaLabel = "关闭抽屉",
  ref,
  ...rest
}: DrawerCloseTriggerProps) {
  const ctx = useDrawerContext();

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="drawer-close-trigger"
      className={cn("nd-drawer__close-trigger", className)}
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

DrawerCloseTrigger.displayName = "NextDesign.Drawer.CloseTrigger";

function DrawerRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isDismissable = true,
  isKeyboardDismissDisabled = false,
  children,
}: DrawerProps) {
  const autoId = useId();
  const headingId = `nd-drawer-heading-${autoId}`;
  const bodyId = `nd-drawer-body-${autoId}`;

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

  const open = useCallback(() => setIsOpen(true), [setIsOpen]);
  const close = useCallback(() => setIsOpen(false), [setIsOpen]);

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
      isDismissable,
      isKeyboardDismissDisabled,
      headingId,
      bodyId,
    }),
    [
      bodyId,
      close,
      currentOpen,
      headingId,
      isDismissable,
      isKeyboardDismissDisabled,
      open,
      setIsOpen,
    ],
  );

  return <DrawerContext.Provider value={contextValue}>{children}</DrawerContext.Provider>;
}

DrawerRoot.displayName = "NextDesign.Drawer";

/**
 * Compound Drawer component following HeroUI v3 anatomy
 * (Drawer, Drawer.Trigger, Drawer.Backdrop, Drawer.Content, Drawer.Dialog,
 * Drawer.Handle, Drawer.Header, Drawer.Heading, Drawer.Body, Drawer.Footer,
 * Drawer.CloseTrigger).
 */
export const Drawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Backdrop: DrawerBackdrop,
  Content: DrawerContent,
  Dialog: DrawerDialog,
  Handle: DrawerHandle,
  Header: DrawerHeader,
  Heading: DrawerHeading,
  Body: DrawerBody,
  Footer: DrawerFooter,
  CloseTrigger: DrawerCloseTrigger,
});

export {
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerDialog,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerHeading,
  DrawerTrigger,
};
