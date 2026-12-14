import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";
import "./ErrorMessage.css";

export interface ErrorMessageProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Error message content. Returns null when empty or false. */
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

/**
 * General-purpose inline error message primitive for non-form components
 * and custom validation blocks. For form fields with automatic `isInvalid`
 * context binding, prefer `FieldError`.
 */
export function ErrorMessage({
  className,
  children,
  ref,
  ...rest
}: ErrorMessageProps) {
  if (children === null || children === undefined || children === false || children === "") {
    return null;
  }

  return (
    <p
      ref={ref}
      role="alert"
      data-slot="error-message"
      className={cn("nd-error-message", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

ErrorMessage.displayName = "NextDesign.ErrorMessage";
