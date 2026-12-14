import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";
import "./CloseButton.css";

export type CloseButtonVariant = "default";

export interface CloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the close button. */
  variant?: CloseButtonVariant;
  /** Whether the button is disabled and non-interactive. */
  isDisabled?: boolean;
  /** Handler called when the button is pressed. */
  onPress?: () => void;
  /** Custom icon or content; defaults to the built-in close icon. */
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

function DefaultCloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Accessible circular close button for dismissing modals, alerts, drawers, and chips.
 */
export function CloseButton({
  variant = "default",
  isDisabled = false,
  onPress,
  onClick,
  disabled,
  type = "button",
  "aria-label": ariaLabel = "Close",
  className,
  children,
  ref,
  ...rest
}: CloseButtonProps) {
  const resolvedDisabled = Boolean(isDisabled || disabled);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (resolvedDisabled) return;
    onClick?.(event);
    onPress?.();
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={resolvedDisabled}
      aria-disabled={resolvedDisabled || undefined}
      aria-label={ariaLabel}
      data-slot="close-button"
      data-variant={variant}
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn(
        "nd-close-btn",
        `nd-close-btn--${variant}`,
        className,
      )}
      onClick={handleClick}
      {...rest}
    >
      {children ?? <DefaultCloseIcon />}
    </button>
  );
}

CloseButton.displayName = "NextDesign.CloseButton";
