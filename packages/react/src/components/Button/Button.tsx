import type { ButtonHTMLAttributes, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Button.css";

export type ButtonVariant = "default" | "primary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Primary interactive button following Next Design System tokens.
 */
export function Button({
  variant = "default",
  size = "md",
  type = "button",
  className,
  ref,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn("nd-btn", `nd-btn--${variant}`, `nd-btn--${size}`, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
