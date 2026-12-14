import {
  useCallback,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import type { DisclosureVariant } from "../Disclosure/DisclosureContext";
import {
  DisclosureGroupContext,
  type DisclosureGroupKey,
} from "./DisclosureGroupContext";
import "./DisclosureGroup.css";

export type { DisclosureGroupKey } from "./DisclosureGroupContext";

export interface DisclosureGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Whether multiple child disclosures can be expanded simultaneously. Defaults to `false`. */
  allowsMultipleExpanded?: boolean;
  /** Controlled expanded item IDs. */
  expandedKeys?: Iterable<DisclosureGroupKey>;
  /** Uncontrolled initial expanded item IDs. */
  defaultExpandedKeys?: Iterable<DisclosureGroupKey>;
  /** Callback fired when expanded keys change. */
  onExpandedChange?: (keys: Set<DisclosureGroupKey>) => void;
  /** Disables all child disclosures in the group. */
  isDisabled?: boolean;
  /** Visual style propagated to child disclosures (`"surface"` default or `"default"`). */
  variant?: DisclosureVariant;
  /** Hides divider lines between items in `"surface"` variant. */
  hideSeparator?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Coordinates multiple child `Disclosure` components with single or multiple
 * expansion modes, controlled/uncontrolled keys, and unified surface styling.
 */
export function DisclosureGroup({
  allowsMultipleExpanded = false,
  expandedKeys: controlledKeys,
  defaultExpandedKeys,
  onExpandedChange,
  isDisabled = false,
  variant = "surface",
  hideSeparator = false,
  className,
  children,
  ref,
  ...rest
}: DisclosureGroupProps) {
  const isControlled = controlledKeys !== undefined;
  const [uncontrolledKeys, setUncontrolledKeys] = useState<Set<DisclosureGroupKey>>(
    () => new Set(defaultExpandedKeys ?? []),
  );

  const currentKeys = useMemo(
    () => (isControlled ? new Set(controlledKeys) : uncontrolledKeys),
    [controlledKeys, isControlled, uncontrolledKeys],
  );

  const toggleItem = useCallback(
    (id: DisclosureGroupKey) => {
      if (isDisabled) return;
      const next = new Set(currentKeys);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowsMultipleExpanded) {
          next.clear();
        }
        next.add(id);
      }
      if (!isControlled) {
        setUncontrolledKeys(next);
      }
      onExpandedChange?.(next);
    },
    [allowsMultipleExpanded, currentKeys, isControlled, isDisabled, onExpandedChange],
  );

  const contextValue = useMemo(
    () => ({
      expandedKeys: currentKeys,
      toggleItem,
      allowsMultipleExpanded,
      isDisabled,
      variant,
    }),
    [allowsMultipleExpanded, currentKeys, isDisabled, toggleItem, variant],
  );

  return (
    <DisclosureGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="disclosure-group"
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        data-hide-separator={hideSeparator ? "true" : undefined}
        className={cn(
          "nd-disclosure-group",
          variant === "surface" && "nd-disclosure-group--surface",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </DisclosureGroupContext.Provider>
  );
}

DisclosureGroup.displayName = "NextDesign.DisclosureGroup";
