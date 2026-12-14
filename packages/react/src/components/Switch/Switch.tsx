import {
  useCallback,
  useMemo,
  useState,
  type HTMLAttributes,
  type LabelHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  SwitchContext,
  useSwitchContext,
  type SwitchSize,
} from "./SwitchContext";
import "./Switch.css";

export type { SwitchSize } from "./SwitchContext";

export interface SwitchProps
  extends Omit<LabelHTMLAttributes<HTMLLabelElement>, "onChange"> {
  /** Controlled selected state. */
  isSelected?: boolean;
  /** Default selected state (uncontrolled). Defaults to `false`. */
  defaultSelected?: boolean;
  /** Callback fired when selected state changes. */
  onChange?: (isSelected: boolean) => void;
  /** Alias for `onChange` matching HeroUI naming. */
  onValueChange?: (isSelected: boolean) => void;
  /** Size scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: SwitchSize;
  /** Disables interaction. */
  isDisabled?: boolean;
  /** Marks the switch as read-only. */
  isReadOnly?: boolean;
  /** Native form input name. */
  name?: string;
  /** Native form input value when checked. */
  value?: string;
  children?: ReactNode;
  ref?: Ref<HTMLLabelElement>;
}

export interface SwitchControlProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface SwitchThumbProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface SwitchIconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  children?: ReactNode | ((state: { isSelected: boolean }) => ReactNode);
  ref?: Ref<HTMLSpanElement>;
}

export interface SwitchContentProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function SwitchControl({ className, children, ref, ...rest }: SwitchControlProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="switch-control"
      className={cn("nd-switch__control", className)}
      {...rest}
    >
      {children ?? <SwitchThumb />}
    </span>
  );
}

SwitchControl.displayName = "NextDesign.Switch.Control";

function SwitchThumb({ className, children, ref, ...rest }: SwitchThumbProps) {
  return (
    <span
      ref={ref}
      data-slot="switch-thumb"
      className={cn("nd-switch__thumb", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

SwitchThumb.displayName = "NextDesign.Switch.Thumb";

function SwitchIcon({ className, children, ref, ...rest }: SwitchIconProps) {
  const ctx = useSwitchContext();
  const isSelected = ctx?.isSelected ?? false;

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="switch-icon"
      className={cn("nd-switch__icon", className)}
      {...rest}
    >
      {typeof children === "function" ? children({ isSelected }) : children}
    </span>
  );
}

SwitchIcon.displayName = "NextDesign.Switch.Icon";

function SwitchContent({ className, children, ref, ...rest }: SwitchContentProps) {
  return (
    <span
      ref={ref}
      data-slot="switch-content"
      className={cn("nd-switch__content", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

SwitchContent.displayName = "NextDesign.Switch.Content";

function SwitchRoot({
  isSelected: controlledSelected,
  defaultSelected = false,
  onChange,
  onValueChange,
  size = "md",
  isDisabled = false,
  isReadOnly = false,
  name,
  value,
  className,
  children,
  ref,
  ...rest
}: SwitchProps) {
  const isControlled = controlledSelected !== undefined;
  const [uncontrolledSelected, setUncontrolledSelected] = useState(defaultSelected);
  const currentSelected = isControlled ? controlledSelected : uncontrolledSelected;

  const handleToggle = useCallback(() => {
    if (isDisabled || isReadOnly) return;
    const next = !currentSelected;
    if (!isControlled) {
      setUncontrolledSelected(next);
    }
    onChange?.(next);
    onValueChange?.(next);
  }, [currentSelected, isControlled, isDisabled, isReadOnly, onChange, onValueChange]);

  const contextValue = useMemo(
    () => ({
      isSelected: currentSelected,
      isDisabled,
      isReadOnly,
      size,
    }),
    [currentSelected, isDisabled, isReadOnly, size],
  );

  return (
    <SwitchContext.Provider value={contextValue}>
      <label
        ref={ref}
        data-slot="switch"
        data-size={size}
        data-selected={currentSelected ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-readonly={isReadOnly ? "true" : undefined}
        className={cn("nd-switch", `nd-switch--${size}`, className)}
        {...rest}
      >
        <input
          type="checkbox"
          role="switch"
          className="nd-switch__input"
          name={name}
          value={value}
          checked={currentSelected}
          disabled={isDisabled}
          readOnly={isReadOnly}
          aria-checked={currentSelected}
          aria-readonly={isReadOnly || undefined}
          onChange={handleToggle}
        />
        {children ?? <SwitchControl />}
      </label>
    </SwitchContext.Provider>
  );
}

SwitchRoot.displayName = "NextDesign.Switch";

/**
 * Compound Switch component following HeroUI v3 anatomy
 * (Switch, Switch.Control, Switch.Thumb, Switch.Icon, Switch.Content).
 */
export const Switch = Object.assign(SwitchRoot, {
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Icon: SwitchIcon,
  Content: SwitchContent,
});

export { SwitchContent, SwitchControl, SwitchIcon, SwitchThumb };
