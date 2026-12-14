import {
  useMemo,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  AlertContext,
  useAlertContext,
  type AlertStatus,
} from "./AlertContext";
import "./Alert.css";

export type { AlertStatus } from "./AlertContext";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual semantic status. Defaults to `"default"`. */
  status?: AlertStatus;
  /** Controlled visibility. Defaults to `true`. */
  isVisible?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertIndicatorProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface AlertTitleProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

export interface AlertDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

function DefaultAlertIcon({ status }: { status: AlertStatus }) {
  switch (status) {
    case "success":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="nd-alert__icon-svg">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M6.75 10.25L9 12.5L13.5 7.75"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "warning":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="nd-alert__icon-svg">
          <path
            d="M9.134 3.5a1 1 0 0 1 1.732 0l6.495 11.25A1 1 0 0 1 16.495 16.25H3.505a1 1 0 0 1-.866-1.5L9.134 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M10 7.75V11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="10" cy="13.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case "danger":
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="nd-alert__icon-svg">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M7.5 7.5L12.5 12.5M12.5 7.5L7.5 12.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "accent":
    case "default":
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="nd-alert__icon-svg">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10 9.25V13.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="10" cy="6.6" r="0.9" fill="currentColor" />
        </svg>
      );
  }
}

function AlertIndicator({ className, children, ref, ...rest }: AlertIndicatorProps) {
  const { status } = useAlertContext();

  return (
    <div
      ref={ref}
      data-slot="alert-indicator"
      className={cn("nd-alert__indicator", className)}
      {...rest}
    >
      {children ?? <DefaultAlertIcon status={status} />}
    </div>
  );
}

AlertIndicator.displayName = "NextDesign.Alert.Indicator";

function AlertContent({ className, children, ref, ...rest }: AlertContentProps) {
  return (
    <div
      ref={ref}
      data-slot="alert-content"
      className={cn("nd-alert__content", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

AlertContent.displayName = "NextDesign.Alert.Content";

function AlertTitle({ className, children, ref, ...rest }: AlertTitleProps) {
  return (
    <p
      ref={ref}
      data-slot="alert-title"
      className={cn("nd-alert__title", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

AlertTitle.displayName = "NextDesign.Alert.Title";

function AlertDescription({ className, children, ref, ...rest }: AlertDescriptionProps) {
  return (
    <p
      ref={ref}
      data-slot="alert-description"
      className={cn("nd-alert__description", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

AlertDescription.displayName = "NextDesign.Alert.Description";

function AlertRoot({
  status = "default",
  isVisible = true,
  role,
  className,
  children,
  ref,
  ...rest
}: AlertProps) {
  const contextValue = useMemo(() => ({ status }), [status]);

  if (!isVisible) {
    return null;
  }

  const resolvedRole =
    role ?? (status === "danger" || status === "warning" ? "alert" : "status");

  return (
    <AlertContext.Provider value={contextValue}>
      <div
        ref={ref}
        role={resolvedRole}
        data-slot="alert"
        data-status={status}
        className={cn("nd-alert", `nd-alert--${status}`, className)}
        {...rest}
      >
        {children}
      </div>
    </AlertContext.Provider>
  );
}

AlertRoot.displayName = "NextDesign.Alert";

export const Alert = Object.assign(AlertRoot, {
  Indicator: AlertIndicator,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
});

export { AlertIndicator, AlertContent, AlertTitle, AlertDescription };
