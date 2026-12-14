import {
  useState,
  type ButtonHTMLAttributes,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { useToggleButtonGroupContext } from "../ToggleButtonGroup/ToggleButtonGroupContext";
import { cn } from "../../utils/cn";
import "./ToggleButton.css";

export type ToggleButtonVariant = "default" | "ghost";
export type ToggleButtonSize = "sm" | "md" | "lg";

export interface ToggleButtonRenderProps {
  /** Whether the button is currently selected. */
  isSelected: boolean;
  /** Whether the button is currently pressed. */
  isPressed: boolean;
  /** Whether the button is currently hovered. */
  isHovered: boolean;
  /** Whether the button is currently focused. */
  isFocused: boolean;
  /** Whether the button should show a focus indicator. */
  isFocusVisible: boolean;
  /** Whether the button is disabled. */
  isDisabled: boolean;
}

export interface ToggleButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> {
  /** Visual style variant of the toggle button. */
  variant?: ToggleButtonVariant;
  /** Size of the toggle button. */
  size?: ToggleButtonSize;
  /** Whether the button contains only an icon. */
  isIconOnly?: boolean;
  /** Whether the button takes the full width of its container. */
  fullWidth?: boolean;
  /** Controlled selected state. */
  isSelected?: boolean;
  /** Default selected state (uncontrolled). */
  defaultSelected?: boolean;
  /** Whether the toggle button is disabled. */
  isDisabled?: boolean;
  /** Handler called when selection state changes. */
  onChange?: (isSelected: boolean) => void;
  /** Handler called when the button is pressed. */
  onPress?: () => void;
  /** Button content or render prop function receiving live state. */
  children?: ReactNode | ((values: ToggleButtonRenderProps) => ReactNode);
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Accessible two-state toggle button following HeroUI API and Next Design System tokens.
 */
export function ToggleButton({
  id,
  variant = "default",
  size,
  isIconOnly = false,
  fullWidth = false,
  isSelected: controlledSelected,
  defaultSelected = false,
  isDisabled,
  onChange,
  onPress,
  onClick,
  onPointerDown,
  onPointerUp,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  disabled,
  type = "button",
  className,
  children,
  ref,
  ...rest
}: ToggleButtonProps) {
  const group = useToggleButtonGroupContext();
  const [uncontrolledSelected, setUncontrolledSelected] = useState(defaultSelected);
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFocusVisible, setIsFocusVisible] = useState(false);

  const isInGroup = Boolean(group && id !== undefined);
  const isControlled = controlledSelected !== undefined;
  const selected = isControlled
    ? controlledSelected
    : isInGroup
      ? group!.selectedKeys.has(id!)
      : uncontrolledSelected;
  const resolvedSize = size ?? group?.size ?? "md";
  const resolvedDisabled = Boolean(isDisabled ?? disabled ?? group?.isDisabled ?? false);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (resolvedDisabled) return;
    const nextSelected = !selected;
    if (isInGroup && !isControlled) {
      group!.toggleKey(id!);
    } else if (!isControlled) {
      setUncontrolledSelected(nextSelected);
    }
    onClick?.(event);
    onPress?.();
    onChange?.(nextSelected);
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!resolvedDisabled) {
      setIsPressed(true);
    }
    onPointerDown?.(event);
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    setIsPressed(false);
    onPointerUp?.(event);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (!resolvedDisabled) {
      setIsHovered(true);
    }
    onPointerEnter?.(event);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    setIsHovered(false);
    setIsPressed(false);
    onPointerLeave?.(event);
  };

  const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
    setIsFocused(true);
    setIsFocusVisible(event.currentTarget.matches(":focus-visible"));
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLButtonElement>) => {
    setIsFocused(false);
    setIsFocusVisible(false);
    onBlur?.(event);
  };

  const renderProps: ToggleButtonRenderProps = {
    isSelected: selected,
    isPressed,
    isHovered,
    isFocused,
    isFocusVisible,
    isDisabled: resolvedDisabled,
  };

  return (
    <button
      ref={ref}
      id={id}
      type={type}
      disabled={resolvedDisabled}
      aria-disabled={resolvedDisabled || undefined}
      aria-pressed={selected}
      data-slot="toggle-button"
      data-variant={variant}
      data-selected={selected ? "true" : undefined}
      data-pressed={isPressed ? "true" : undefined}
      data-hovered={isHovered ? "true" : undefined}
      data-focused={isFocused ? "true" : undefined}
      data-focus-visible={isFocusVisible ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn(
        "nd-toggle-btn",
        `nd-toggle-btn--${variant}`,
        `nd-toggle-btn--${resolvedSize}`,
        isIconOnly && "nd-toggle-btn--icon-only",
        fullWidth && "nd-toggle-btn--full-width",
        className,
      )}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...rest}
    >
      {typeof children === "function" ? children(renderProps) : children}
    </button>
  );
}

ToggleButton.displayName = "NextDesign.ToggleButton";
