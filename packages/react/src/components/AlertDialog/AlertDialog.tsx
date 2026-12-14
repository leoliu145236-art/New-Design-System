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
  AlertDialogContext,
  useAlertDialogContext,
  type AlertDialogBackdropVariant,
  type AlertDialogPlacement,
  type AlertDialogSize,
  type AlertDialogStatus,
} from "./AlertDialogContext";
import "./AlertDialog.css";

export type {
  AlertDialogBackdropVariant,
  AlertDialogPlacement,
  AlertDialogSize,
  AlertDialogStatus,
} from "./AlertDialogContext";

export interface AlertDialogProps {
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state (uncontrolled). Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Whether clicking the backdrop closes the alert dialog. Defaults to `false`. */
  isDismissable?: boolean;
  /** Whether pressing Escape is disabled for closing. Defaults to `true` for safety. */
  isKeyboardDismissDisabled?: boolean;
  children?: ReactNode;
}

export interface AlertDialogTriggerProps {
  children: ReactElement<{ onClick?: (e: MouseEvent) => void }>;
}

export interface AlertDialogBackdropProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual backdrop style: `"opaque"` (default), `"blur"`, or `"transparent"`. */
  variant?: AlertDialogBackdropVariant;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertDialogContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Dialog max-width size: `"xs"`, `"sm"` (default), `"md"`, or `"lg"`. */
  size?: AlertDialogSize;
  /** Viewport vertical placement: `"center"` (default), `"top"`, or `"bottom"`. */
  placement?: AlertDialogPlacement;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertDialogDialogProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertDialogHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertDialogIconProps extends HTMLAttributes<HTMLDivElement> {
  /** Semantic status tone dictating color and default icon. Defaults to `"danger"`. */
  status?: AlertDialogStatus;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertDialogHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

export interface AlertDialogBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertDialogFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertDialogCloseTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

function StatusIconSvg({ status }: { status: AlertDialogStatus }) {
  if (status === "success") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M16.25 5.625L8.125 13.75L4.375 10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (status === "warning" || status === "danger") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M10 6.5V10.5M10 13.75H10.01M8.68 3.22L2.43 14.04C1.84 15.06 2.58 16.33 3.75 16.33H16.25C17.42 16.33 18.16 15.06 17.57 14.04L11.32 3.22C10.74 2.2 9.26 2.2 8.68 3.22Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10 9.25V13.25M10 6.75H10.01"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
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

function AlertDialogTrigger({ children }: AlertDialogTriggerProps) {
  const ctx = useAlertDialogContext();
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

AlertDialogTrigger.displayName = "NextDesign.AlertDialog.Trigger";

function AlertDialogBackdrop({
  variant = "opaque",
  className,
  children,
  onClick,
  ref,
  ...rest
}: AlertDialogBackdropProps) {
  const ctx = useAlertDialogContext();
  if (!ctx?.isOpen) return null;

  const content = (
    <div
      ref={ref}
      data-slot="alert-dialog-backdrop"
      data-variant={variant}
      className={cn(
        "nd-alert-dialog__backdrop",
        `nd-alert-dialog__backdrop--${variant}`,
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (ctx.isDismissable && e.target === e.currentTarget) {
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

AlertDialogBackdrop.displayName = "NextDesign.AlertDialog.Backdrop";

function AlertDialogContainer({
  size = "sm",
  placement = "center",
  className,
  children,
  onClick,
  ref,
  ...rest
}: AlertDialogContainerProps) {
  const ctx = useAlertDialogContext();

  return (
    <div
      ref={ref}
      data-slot="alert-dialog-container"
      data-size={size}
      data-placement={placement}
      className={cn(
        "nd-alert-dialog__container",
        `nd-alert-dialog__container--${size}`,
        `nd-alert-dialog__container--${placement}`,
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (ctx?.isDismissable && e.target === e.currentTarget) {
          ctx.close();
        }
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

AlertDialogContainer.displayName = "NextDesign.AlertDialog.Container";

function AlertDialogDialog({
  className,
  children,
  onClick,
  ref,
  ...rest
}: AlertDialogDialogProps) {
  const ctx = useAlertDialogContext();

  return (
    <div
      ref={ref}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={ctx?.headingId}
      aria-describedby={ctx?.bodyId}
      data-slot="alert-dialog"
      className={cn("nd-alert-dialog__dialog", className)}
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

AlertDialogDialog.displayName = "NextDesign.AlertDialog.Dialog";

function AlertDialogHeader({ className, children, ref, ...rest }: AlertDialogHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="alert-dialog-header"
      className={cn("nd-alert-dialog__header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

AlertDialogHeader.displayName = "NextDesign.AlertDialog.Header";

function AlertDialogIcon({
  status = "danger",
  className,
  children,
  ref,
  ...rest
}: AlertDialogIconProps) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="alert-dialog-icon"
      data-status={status}
      className={cn(
        "nd-alert-dialog__icon",
        `nd-alert-dialog__icon--${status}`,
        className,
      )}
      {...rest}
    >
      {children ?? <StatusIconSvg status={status} />}
    </div>
  );
}

AlertDialogIcon.displayName = "NextDesign.AlertDialog.Icon";

function AlertDialogHeading({
  className,
  children,
  ref,
  ...rest
}: AlertDialogHeadingProps) {
  const ctx = useAlertDialogContext();

  return (
    <h2
      ref={ref}
      id={ctx?.headingId}
      data-slot="alert-dialog-heading"
      className={cn("nd-alert-dialog__heading", className)}
      {...rest}
    >
      {children}
    </h2>
  );
}

AlertDialogHeading.displayName = "NextDesign.AlertDialog.Heading";

function AlertDialogBody({ className, children, ref, ...rest }: AlertDialogBodyProps) {
  const ctx = useAlertDialogContext();

  return (
    <div
      ref={ref}
      id={ctx?.bodyId}
      data-slot="alert-dialog-body"
      className={cn("nd-alert-dialog__body", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

AlertDialogBody.displayName = "NextDesign.AlertDialog.Body";

function AlertDialogFooter({ className, children, ref, ...rest }: AlertDialogFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="alert-dialog-footer"
      className={cn("nd-alert-dialog__footer", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

AlertDialogFooter.displayName = "NextDesign.AlertDialog.Footer";

function AlertDialogCloseTrigger({
  className,
  children,
  onClick,
  "aria-label": ariaLabel = "关闭提示框",
  ref,
  ...rest
}: AlertDialogCloseTriggerProps) {
  const ctx = useAlertDialogContext();

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="alert-dialog-close-trigger"
      className={cn("nd-alert-dialog__close-trigger", className)}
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

AlertDialogCloseTrigger.displayName = "NextDesign.AlertDialog.CloseTrigger";

function AlertDialogRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isDismissable = false,
  isKeyboardDismissDisabled = true,
  children,
}: AlertDialogProps) {
  const autoId = useId();
  const headingId = `nd-alert-dialog-heading-${autoId}`;
  const bodyId = `nd-alert-dialog-body-${autoId}`;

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

  return (
    <AlertDialogContext.Provider value={contextValue}>
      {children}
    </AlertDialogContext.Provider>
  );
}

AlertDialogRoot.displayName = "NextDesign.AlertDialog";

/**
 * Compound AlertDialog component following HeroUI v3 anatomy
 * (AlertDialog, AlertDialog.Trigger, AlertDialog.Backdrop,
 * AlertDialog.Container, AlertDialog.Dialog, AlertDialog.Header,
 * AlertDialog.Icon, AlertDialog.Heading, AlertDialog.Body,
 * AlertDialog.Footer, AlertDialog.CloseTrigger).
 */
export const AlertDialog = Object.assign(AlertDialogRoot, {
  Trigger: AlertDialogTrigger,
  Backdrop: AlertDialogBackdrop,
  Container: AlertDialogContainer,
  Dialog: AlertDialogDialog,
  Header: AlertDialogHeader,
  Icon: AlertDialogIcon,
  Heading: AlertDialogHeading,
  Body: AlertDialogBody,
  Footer: AlertDialogFooter,
  CloseTrigger: AlertDialogCloseTrigger,
});

export {
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogCloseTrigger,
  AlertDialogContainer,
  AlertDialogDialog,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogHeading,
  AlertDialogIcon,
  AlertDialogTrigger,
};
