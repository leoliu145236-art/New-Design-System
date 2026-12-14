import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { useCheckboxGroupContext } from "../CheckboxGroup/CheckboxGroupContext";
import { cn } from "../../utils/cn";
import "./Checkbox.css";

export type CheckboxVariant = "primary";

export interface CheckboxIndicatorRenderProps {
  /** Whether the checkbox is selected. */
  isSelected: boolean;
  /** Whether the checkbox is in an indeterminate state. */
  isIndeterminate: boolean;
}

interface CheckboxContextValue {
  variant: CheckboxVariant;
  isSelected: boolean;
  isIndeterminate: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  isReadOnly: boolean;
}

const CheckboxContext = createContext<CheckboxContextValue | null>(null);

function useCheckboxContext() {
  return useContext(CheckboxContext);
}

export interface CheckboxProps
  extends Omit<HTMLAttributes<HTMLLabelElement>, "onChange"> {
  /** Visual emphasis variant of the checkbox. */
  variant?: CheckboxVariant;
  /** Controlled selected state. */
  isSelected?: boolean;
  /** Default selected state (uncontrolled). */
  defaultSelected?: boolean;
  /** Whether the checkbox is in an indeterminate (partial) state. */
  isIndeterminate?: boolean;
  /** Whether the checkbox is disabled. */
  isDisabled?: boolean;
  /** Whether the checkbox is in an invalid state. */
  isInvalid?: boolean;
  /** Whether the checkbox is read-only. */
  isReadOnly?: boolean;
  /** Whether the checkbox is required for form submission. */
  isRequired?: boolean;
  /** Native form input name attribute. */
  name?: string;
  /** Native form input value attribute. */
  value?: string;
  /** Handler called when selection state changes. */
  onChange?: (isSelected: boolean) => void;
  children?: ReactNode;
  ref?: Ref<HTMLLabelElement>;
}

export interface CheckboxControlProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

export interface CheckboxIndicatorProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  children?: ReactNode | ((values: CheckboxIndicatorRenderProps) => ReactNode);
  ref?: Ref<HTMLSpanElement>;
}

export interface CheckboxContentProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function DefaultCheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.25 6.25L4.75 8.75L9.75 3.25"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DefaultIndeterminateIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 6H9.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckboxControl({
  className,
  children,
  ref,
  ...rest
}: CheckboxControlProps) {
  const ctx = useCheckboxContext();

  return (
    <span
      ref={ref}
      data-slot="checkbox-control"
      data-selected={ctx?.isSelected ? "true" : undefined}
      data-indeterminate={ctx?.isIndeterminate ? "true" : undefined}
      data-invalid={ctx?.isInvalid ? "true" : undefined}
      data-disabled={ctx?.isDisabled ? "true" : undefined}
      className={cn("nd-checkbox__control", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

CheckboxControl.displayName = "NextDesign.Checkbox.Control";

function CheckboxIndicator({
  className,
  children,
  ref,
  ...rest
}: CheckboxIndicatorProps) {
  const ctx = useCheckboxContext();
  const isSelected = Boolean(ctx?.isSelected);
  const isIndeterminate = Boolean(ctx?.isIndeterminate);

  let content: ReactNode = null;
  if (typeof children === "function") {
    content = children({ isSelected, isIndeterminate });
  } else if (children !== undefined) {
    content = isSelected || isIndeterminate ? children : null;
  } else if (isIndeterminate) {
    content = <DefaultIndeterminateIcon />;
  } else if (isSelected) {
    content = <DefaultCheckIcon />;
  }

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="checkbox-indicator"
      data-selected={isSelected ? "true" : undefined}
      data-indeterminate={isIndeterminate ? "true" : undefined}
      className={cn("nd-checkbox__indicator", className)}
      {...rest}
    >
      {content}
    </span>
  );
}

CheckboxIndicator.displayName = "NextDesign.Checkbox.Indicator";

function CheckboxContent({
  className,
  children,
  ref,
  ...rest
}: CheckboxContentProps) {
  return (
    <span
      ref={ref}
      data-slot="checkbox-content"
      className={cn("nd-checkbox__content", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

CheckboxContent.displayName = "NextDesign.Checkbox.Content";

function CheckboxRoot({
  variant = "primary",
  isSelected: controlledSelected,
  defaultSelected = false,
  isIndeterminate = false,
  isDisabled,
  isInvalid,
  isReadOnly,
  isRequired,
  name,
  value,
  onChange,
  id,
  className,
  children,
  ref,
  ...rest
}: CheckboxProps) {
  const group = useCheckboxGroupContext();
  const [uncontrolledSelected, setUncontrolledSelected] = useState(defaultSelected);
  const inputRef = useRef<HTMLInputElement>(null);

  const isInGroup = Boolean(group && value !== undefined);
  const isControlled = controlledSelected !== undefined;
  const selected = isControlled
    ? controlledSelected
    : isInGroup
      ? group!.value.includes(value!)
      : uncontrolledSelected;

  const resolvedName = name ?? group?.name;
  const resolvedDisabled = Boolean(isDisabled ?? group?.isDisabled ?? false);
  const resolvedInvalid = Boolean(isInvalid ?? group?.isInvalid ?? false);
  const resolvedReadOnly = Boolean(isReadOnly ?? group?.isReadOnly ?? false);
  const resolvedRequired = Boolean(isRequired ?? group?.isRequired ?? false);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (resolvedDisabled || resolvedReadOnly) {
      event.preventDefault();
      return;
    }
    const nextSelected = event.target.checked;
    if (isInGroup && !isControlled) {
      group!.toggleValue(value!);
    } else if (!isControlled) {
      setUncontrolledSelected(nextSelected);
    }
    onChange?.(nextSelected);
  };

  const contextValue = useMemo<CheckboxContextValue>(
    () => ({
      variant,
      isSelected: selected,
      isIndeterminate,
      isDisabled: resolvedDisabled,
      isInvalid: resolvedInvalid,
      isReadOnly: resolvedReadOnly,
    }),
    [
      variant,
      selected,
      isIndeterminate,
      resolvedDisabled,
      resolvedInvalid,
      resolvedReadOnly,
    ],
  );

  return (
    <CheckboxContext.Provider value={contextValue}>
      <label
        ref={ref}
        data-slot="checkbox"
        data-variant={variant}
        data-selected={selected ? "true" : undefined}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        data-invalid={resolvedInvalid ? "true" : undefined}
        data-disabled={resolvedDisabled ? "true" : undefined}
        data-readonly={resolvedReadOnly ? "true" : undefined}
        data-required={resolvedRequired ? "true" : undefined}
        className={cn(
          "nd-checkbox",
          `nd-checkbox--${variant}`,
          resolvedInvalid && "nd-checkbox--invalid",
          resolvedDisabled && "nd-checkbox--disabled",
          resolvedReadOnly && "nd-checkbox--readonly",
          className,
        )}
        {...rest}
      >
        <input
          ref={inputRef}
          id={id}
          type="checkbox"
          className="nd-checkbox__input"
          name={resolvedName}
          value={value}
          checked={selected}
          disabled={resolvedDisabled}
          readOnly={resolvedReadOnly}
          required={resolvedRequired}
          aria-checked={isIndeterminate ? "mixed" : selected}
          aria-invalid={resolvedInvalid || undefined}
          aria-readonly={resolvedReadOnly || undefined}
          aria-required={resolvedRequired || undefined}
          onChange={handleInputChange}
        />
        {children}
      </label>
    </CheckboxContext.Provider>
  );
}

CheckboxRoot.displayName = "NextDesign.Checkbox";

/**
 * Accessible compound Checkbox component following HeroUI v3 anatomy
 * (Checkbox.Content, Checkbox.Control, Checkbox.Indicator) and Next Design System tokens.
 */
export const Checkbox = Object.assign(CheckboxRoot, {
  Control: CheckboxControl,
  Indicator: CheckboxIndicator,
  Content: CheckboxContent,
});

export { CheckboxContent, CheckboxControl, CheckboxIndicator };
