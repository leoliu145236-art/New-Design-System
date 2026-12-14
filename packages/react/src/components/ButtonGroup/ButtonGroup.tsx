import { useMemo, type HTMLAttributes, type ReactNode, type Ref } from "react";
import type { ButtonSize, ButtonVariant } from "../Button/Button";
import { cn } from "../../utils/cn";
import {
  ButtonGroupContext,
  type ButtonGroupOrientation,
} from "./ButtonGroupContext";
import "./ButtonGroup.css";

export type { ButtonGroupOrientation } from "./ButtonGroupContext";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual style variant applied to all buttons in the group. */
  variant?: ButtonVariant;
  /** Size applied to all buttons in the group. */
  size?: ButtonSize;
  /** Layout orientation of the button group. */
  orientation?: ButtonGroupOrientation;
  /** Whether the button group fills the full width of its container. */
  fullWidth?: boolean;
  /** Whether all buttons in the group are disabled (can be overridden per button). */
  isDisabled?: boolean;
  /** Hides visual separators between buttons in the group. */
  hideSeparator?: boolean;
  /** Button components to group together. */
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ButtonGroupSeparatorProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
}

function ButtonGroupSeparator({
  className,
  ref,
  ...rest
}: ButtonGroupSeparatorProps) {
  return (
    <span
      ref={ref}
      role="presentation"
      aria-hidden="true"
      data-slot="button-group-separator"
      className={cn("nd-btn-group__separator", className)}
      {...rest}
    />
  );
}

ButtonGroupSeparator.displayName = "NextDesign.ButtonGroup.Separator";

function ButtonGroupRoot({
  variant,
  size,
  orientation = "horizontal",
  fullWidth = false,
  isDisabled = false,
  hideSeparator = false,
  className,
  children,
  ref,
  ...rest
}: ButtonGroupProps) {
  const contextValue = useMemo(
    () => ({
      variant,
      size,
      orientation,
      fullWidth,
      isDisabled,
      hideSeparator,
    }),
    [variant, size, orientation, fullWidth, isDisabled, hideSeparator],
  );

  return (
    <ButtonGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="group"
        data-slot="button-group"
        data-variant={variant}
        data-orientation={orientation}
        data-full-width={fullWidth ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-hide-separator={hideSeparator ? "true" : undefined}
        className={cn(
          "nd-btn-group",
          `nd-btn-group--${orientation}`,
          fullWidth && "nd-btn-group--full-width",
          hideSeparator && "nd-btn-group--hide-separator",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  );
}

ButtonGroupRoot.displayName = "NextDesign.ButtonGroup";

/**
 * Groups related Button components with unified variant, size, disabled state,
 * seamless border-radius handling, and compound ButtonGroup.Separator support.
 */
export const ButtonGroup = Object.assign(ButtonGroupRoot, {
  Separator: ButtonGroupSeparator,
});

export { ButtonGroupSeparator };
