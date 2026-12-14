import {
  useCallback,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import type { ToggleButtonSize } from "../ToggleButton/ToggleButton";
import { cn } from "../../utils/cn";
import {
  ToggleButtonGroupContext,
  type ToggleButtonGroupKey,
  type ToggleButtonGroupOrientation,
  type ToggleButtonGroupSelectionMode,
} from "./ToggleButtonGroupContext";
import "./ToggleButtonGroup.css";

export type {
  ToggleButtonGroupKey,
  ToggleButtonGroupOrientation,
  ToggleButtonGroupSelectionMode,
} from "./ToggleButtonGroupContext";

export interface ToggleButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Whether one or multiple buttons can be selected. */
  selectionMode?: ToggleButtonGroupSelectionMode;
  /** Controlled selected keys. */
  selectedKeys?: Iterable<ToggleButtonGroupKey>;
  /** Default selected keys (uncontrolled). */
  defaultSelectedKeys?: Iterable<ToggleButtonGroupKey>;
  /** Called when selection changes. */
  onSelectionChange?: (keys: Set<ToggleButtonGroupKey>) => void;
  /** Prevents clearing all selections. */
  disallowEmptySelection?: boolean;
  /** Layout direction of the toggle button group. */
  orientation?: ToggleButtonGroupOrientation;
  /** Size propagated to child ToggleButton components. */
  size?: ToggleButtonSize;
  /** Whether buttons are visually separated with gaps. */
  isDetached?: boolean;
  /** Whether the group fills the available container width. */
  fullWidth?: boolean;
  /** Disables all buttons in the group. */
  isDisabled?: boolean;
  /** ToggleButton components and optional ToggleButtonGroup.Separator items. */
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface ToggleButtonGroupSeparatorProps
  extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
}

function ToggleButtonGroupSeparator({
  className,
  ref,
  ...rest
}: ToggleButtonGroupSeparatorProps) {
  return (
    <span
      ref={ref}
      role="presentation"
      aria-hidden="true"
      data-slot="toggle-button-group-separator"
      className={cn("nd-toggle-btn-group__separator", className)}
      {...rest}
    />
  );
}

ToggleButtonGroupSeparator.displayName = "NextDesign.ToggleButtonGroup.Separator";

function ToggleButtonGroupRoot({
  selectionMode = "single",
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  disallowEmptySelection = false,
  orientation = "horizontal",
  size = "md",
  isDetached = false,
  fullWidth = false,
  isDisabled = false,
  className,
  children,
  ref,
  ...rest
}: ToggleButtonGroupProps) {
  const [uncontrolledKeys, setUncontrolledKeys] = useState<Set<ToggleButtonGroupKey>>(
    () => new Set(defaultSelectedKeys ?? []),
  );

  const isControlled = controlledSelectedKeys !== undefined;

  const activeKeys = useMemo<Set<ToggleButtonGroupKey>>(
    () => (isControlled ? new Set(controlledSelectedKeys) : uncontrolledKeys),
    [isControlled, controlledSelectedKeys, uncontrolledKeys],
  );

  const toggleKey = useCallback(
    (key: ToggleButtonGroupKey) => {
      const next = new Set(activeKeys);

      if (selectionMode === "single") {
        if (next.has(key)) {
          if (disallowEmptySelection) {
            return;
          }
          next.clear();
        } else {
          next.clear();
          next.add(key);
        }
      } else {
        if (next.has(key)) {
          if (disallowEmptySelection && next.size <= 1) {
            return;
          }
          next.delete(key);
        } else {
          next.add(key);
        }
      }

      if (!isControlled) {
        setUncontrolledKeys(next);
      }
      onSelectionChange?.(next);
    },
    [
      activeKeys,
      disallowEmptySelection,
      isControlled,
      onSelectionChange,
      selectionMode,
    ],
  );

  const contextValue = useMemo(
    () => ({
      selectedKeys: activeKeys,
      toggleKey,
      size,
      isDisabled,
      orientation,
      isDetached,
      fullWidth,
    }),
    [activeKeys, toggleKey, size, isDisabled, orientation, isDetached, fullWidth],
  );

  return (
    <ToggleButtonGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        role="group"
        data-slot="toggle-button-group"
        data-selection-mode={selectionMode}
        data-orientation={orientation}
        data-detached={isDetached ? "true" : undefined}
        data-full-width={fullWidth ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        className={cn(
          "nd-toggle-btn-group",
          `nd-toggle-btn-group--${orientation}`,
          isDetached && "nd-toggle-btn-group--detached",
          fullWidth && "nd-toggle-btn-group--full-width",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </ToggleButtonGroupContext.Provider>
  );
}

ToggleButtonGroupRoot.displayName = "NextDesign.ToggleButtonGroup";

/**
 * Groups multiple ToggleButton components with unified single/multiple selection,
 * size propagation, detached/attached layout, and compound ToggleButtonGroup.Separator support.
 */
export const ToggleButtonGroup = Object.assign(ToggleButtonGroupRoot, {
  Separator: ToggleButtonGroupSeparator,
});

export { ToggleButtonGroupSeparator };
