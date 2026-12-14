import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { useButtonGroupContext } from "../ButtonGroup/ButtonGroupContext";
import { cn } from "../../utils/cn";
import "./Button.css";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "ghost"
  | "danger"
  | "danger-light"
  | "default";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the button. */
  variant?: ButtonVariant;
  /** Size preset mapped to Next Design System spacing and typography tokens. */
  size?: ButtonSize;
  /** Shows a loading spinner and prevents user interaction. */
  loading?: boolean;
  /** Stretches the button to fill its container width. */
  fullWidth?: boolean;
  /** Renders a square button sized for a single icon. */
  iconOnly?: boolean;
  /** Optional icon rendered before the button label. */
  startIcon?: ReactNode;
  /** Optional icon rendered after the button label. */
  endIcon?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

function ButtonSpinner() {
  return (
    <svg
      className="nd-btn__spinner"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="nd-btn__spinner-track"
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        className="nd-btn__spinner-arc"
        d="M14 8a6 6 0 0 0-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Primary interactive button following Next Design System tokens.
 */
export function Button({
  variant,
  size,
  type = "button",
  loading = false,
  fullWidth = false,
  iconOnly = false,
  startIcon,
  endIcon,
  disabled,
  className,
  ref,
  children,
  ...rest
}: ButtonProps) {
  const group = useButtonGroupContext();
  const resolvedVariant = variant ?? group?.variant ?? "default";
  const resolvedSize = size ?? group?.size ?? "md";
  const resolvedDisabled = disabled ?? group?.isDisabled ?? false;
  const isDisabled = Boolean(resolvedDisabled || loading);

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      data-slot="button"
      data-loading={loading ? "true" : undefined}
      className={cn(
        "nd-btn",
        `nd-btn--${resolvedVariant}`,
        `nd-btn--${resolvedSize}`,
        fullWidth && "nd-btn--full-width",
        iconOnly && "nd-btn--icon-only",
        loading && "nd-btn--loading",
        className,
      )}
      {...rest}
    >
      {loading ? (
        <ButtonSpinner />
      ) : (
        startIcon && (
          <span className="nd-btn__icon" aria-hidden="true">
            {startIcon}
          </span>
        )
      )}
      {!(iconOnly && loading) && children}
      {!loading && endIcon && (
        <span className="nd-btn__icon" aria-hidden="true">
          {endIcon}
        </span>
      )}
    </button>
  );
}

Button.displayName = "NextDesign.Button";
