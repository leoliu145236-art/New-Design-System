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
  ModalContext,
  useModalContext,
  type ModalBackdropVariant,
  type ModalIconTone,
  type ModalPlacement,
  type ModalScrollBehavior,
  type ModalSize,
} from "./ModalContext";
import "./Modal.css";

export type {
  ModalBackdropVariant,
  ModalIconTone,
  ModalPlacement,
  ModalScrollBehavior,
  ModalSize,
} from "./ModalContext";

export interface ModalProps {
  /** Controlled open state. */
  isOpen?: boolean;
  /** Default open state (uncontrolled). Defaults to `false`. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /** Whether clicking the backdrop closes the modal. Defaults to `true`. */
  isDismissable?: boolean;
  /** Whether pressing Escape is disabled for closing. Defaults to `false`. */
  isKeyboardDismissDisabled?: boolean;
  children?: ReactNode;
}

export interface ModalTriggerProps {
  children: ReactElement<{ onClick?: (e: MouseEvent) => void }>;
}

export interface ModalBackdropProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual backdrop style: `"opaque"` (default), `"blur"`, or `"transparent"`. */
  variant?: ModalBackdropVariant;
  /** Optional override for backdrop click dismissal. */
  isDismissable?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ModalContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Dialog width scale: `"xs"`, `"sm"`, `"md"` (default), `"lg"`, `"cover"`, or `"full"`. */
  size?: ModalSize;
  /** Viewport vertical placement: `"center"` (default), `"top"`, or `"bottom"`. */
  placement?: ModalPlacement;
  /** Overflow scrolling behavior: `"inside"` (default) or `"outside"`. */
  scroll?: ModalScrollBehavior;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ModalDialogProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ModalHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ModalIconProps extends HTMLAttributes<HTMLDivElement> {
  /** Semantic tone for the circular icon container. Defaults to `"accent"`. */
  tone?: ModalIconTone;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ModalHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

export interface ModalBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ModalFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ModalCloseTriggerProps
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

function ModalTrigger({ children }: ModalTriggerProps) {
  const ctx = useModalContext();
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

ModalTrigger.displayName = "NextDesign.Modal.Trigger";

function ModalBackdrop({
  variant = "opaque",
  isDismissable,
  className,
  children,
  onClick,
  ref,
  ...rest
}: ModalBackdropProps) {
  const ctx = useModalContext();
  if (!ctx?.isOpen) return null;

  const canDismiss = isDismissable ?? ctx.isDismissable;

  const content = (
    <div
      ref={ref}
      data-slot="modal-backdrop"
      data-variant={variant}
      className={cn(
        "nd-modal__backdrop",
        `nd-modal__backdrop--${variant}`,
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

ModalBackdrop.displayName = "NextDesign.Modal.Backdrop";

function ModalContainer({
  size = "md",
  placement = "center",
  scroll = "inside",
  className,
  children,
  onClick,
  ref,
  ...rest
}: ModalContainerProps) {
  const ctx = useModalContext();

  return (
    <div
      ref={ref}
      data-slot="modal-container"
      data-size={size}
      data-placement={placement}
      data-scroll={scroll}
      className={cn(
        "nd-modal__container",
        `nd-modal__container--${size}`,
        `nd-modal__container--${placement}`,
        `nd-modal__container--scroll-${scroll}`,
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

ModalContainer.displayName = "NextDesign.Modal.Container";

function ModalDialog({
  className,
  children,
  onClick,
  ref,
  ...rest
}: ModalDialogProps) {
  const ctx = useModalContext();

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ctx?.headingId}
      aria-describedby={ctx?.bodyId}
      data-slot="modal-dialog"
      className={cn("nd-modal__dialog", className)}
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

ModalDialog.displayName = "NextDesign.Modal.Dialog";

function ModalHeader({ className, children, ref, ...rest }: ModalHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="modal-header"
      className={cn("nd-modal__header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

ModalHeader.displayName = "NextDesign.Modal.Header";

function ModalIcon({
  tone = "accent",
  className,
  children,
  ref,
  ...rest
}: ModalIconProps) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-slot="modal-icon"
      data-tone={tone}
      className={cn("nd-modal__icon", `nd-modal__icon--${tone}`, className)}
      {...rest}
    >
      {children}
    </div>
  );
}

ModalIcon.displayName = "NextDesign.Modal.Icon";

function ModalHeading({ className, children, ref, ...rest }: ModalHeadingProps) {
  const ctx = useModalContext();

  return (
    <h2
      ref={ref}
      id={ctx?.headingId}
      data-slot="modal-heading"
      className={cn("nd-modal__heading", className)}
      {...rest}
    >
      {children}
    </h2>
  );
}

ModalHeading.displayName = "NextDesign.Modal.Heading";

function ModalBody({ className, children, ref, ...rest }: ModalBodyProps) {
  const ctx = useModalContext();

  return (
    <div
      ref={ref}
      id={ctx?.bodyId}
      data-slot="modal-body"
      className={cn("nd-modal__body", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

ModalBody.displayName = "NextDesign.Modal.Body";

function ModalFooter({ className, children, ref, ...rest }: ModalFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="modal-footer"
      className={cn("nd-modal__footer", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

ModalFooter.displayName = "NextDesign.Modal.Footer";

function ModalCloseTrigger({
  className,
  children,
  onClick,
  "aria-label": ariaLabel = "关闭模态框",
  ref,
  ...rest
}: ModalCloseTriggerProps) {
  const ctx = useModalContext();

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-slot="modal-close-trigger"
      className={cn("nd-modal__close-trigger", className)}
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

ModalCloseTrigger.displayName = "NextDesign.Modal.CloseTrigger";

function ModalRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  isDismissable = true,
  isKeyboardDismissDisabled = false,
  children,
}: ModalProps) {
  const autoId = useId();
  const headingId = `nd-modal-heading-${autoId}`;
  const bodyId = `nd-modal-body-${autoId}`;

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

  return <ModalContext.Provider value={contextValue}>{children}</ModalContext.Provider>;
}

ModalRoot.displayName = "NextDesign.Modal";

/**
 * Compound Modal component following HeroUI v3 anatomy
 * (Modal, Modal.Trigger, Modal.Backdrop, Modal.Container, Modal.Dialog,
 * Modal.Header, Modal.Icon, Modal.Heading, Modal.Body, Modal.Footer,
 * Modal.CloseTrigger).
 */
export const Modal = Object.assign(ModalRoot, {
  Trigger: ModalTrigger,
  Backdrop: ModalBackdrop,
  Container: ModalContainer,
  Dialog: ModalDialog,
  Header: ModalHeader,
  Icon: ModalIcon,
  Heading: ModalHeading,
  Body: ModalBody,
  Footer: ModalFooter,
  CloseTrigger: ModalCloseTrigger,
});

export {
  ModalBackdrop,
  ModalBody,
  ModalCloseTrigger,
  ModalContainer,
  ModalDialog,
  ModalFooter,
  ModalHeader,
  ModalHeading,
  ModalIcon,
  ModalTrigger,
};
