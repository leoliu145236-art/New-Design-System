import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  TabItemContext,
  TabsContext,
  useTabItemContext,
  useTabsContext,
  type TabsKey,
  type TabsOrientation,
  type TabsVariant,
} from "./TabsContext";
import "./Tabs.css";

export type { TabsKey, TabsOrientation, TabsVariant } from "./TabsContext";

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled active tab ID. */
  selectedKey?: TabsKey;
  /** Default active tab ID (uncontrolled). */
  defaultSelectedKey?: TabsKey;
  /** Callback fired when active tab changes. */
  onSelectionChange?: (key: TabsKey) => void;
  /** Layout orientation: `"horizontal"` (default) or `"vertical"`. */
  orientation?: TabsOrientation;
  /** Visual variant: `"primary"` (segmented pill) or `"secondary"` (underline). */
  variant?: TabsVariant;
  /** Disables all tabs. */
  isDisabled?: boolean;
  /** Iterable of individually disabled tab IDs. */
  disabledKeys?: Iterable<TabsKey>;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TabsListContainerProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TabsTabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "id"> {
  /** Unique identifier matching its corresponding `Tabs.Panel`. */
  id: TabsKey;
  /** Disables this individual tab. */
  isDisabled?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

export interface TabsIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
}

export interface TabsSeparatorProps extends HTMLAttributes<HTMLSpanElement> {
  ref?: Ref<HTMLSpanElement>;
}

export interface TabsPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, "id"> {
  /** Identifier matching its corresponding `Tabs.Tab`. */
  id: TabsKey;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function TabsListContainer({
  className,
  children,
  ref,
  ...rest
}: TabsListContainerProps) {
  return (
    <div
      ref={ref}
      data-slot="tabs-list-container"
      className={cn("nd-tabs__list-container", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

TabsListContainer.displayName = "NextDesign.Tabs.ListContainer";

function TabsList({ className, children, ref, ...rest }: TabsListProps) {
  const ctx = useTabsContext();
  return (
    <div
      ref={ref}
      role="tablist"
      aria-orientation={ctx?.orientation ?? "horizontal"}
      data-slot="tabs-list"
      className={cn("nd-tabs__list", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

TabsList.displayName = "NextDesign.Tabs.List";

function TabsIndicator({ className, ref, ...rest }: TabsIndicatorProps) {
  const item = useTabItemContext();
  if (!item?.isSelected) return null;

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="tabs-indicator"
      className={cn("nd-tabs__indicator", className)}
      {...rest}
    />
  );
}

TabsIndicator.displayName = "NextDesign.Tabs.Indicator";

function TabsSeparator({ className, ref, ...rest }: TabsSeparatorProps) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="tabs-separator"
      className={cn("nd-tabs__separator", className)}
      {...rest}
    />
  );
}

TabsSeparator.displayName = "NextDesign.Tabs.Separator";

function TabsTab({
  id,
  isDisabled = false,
  disabled,
  className,
  children,
  onClick,
  onKeyDown,
  ref,
  ...rest
}: TabsTabProps) {
  const ctx = useTabsContext();
  const isSelected = ctx?.selectedKey === id;
  const resolvedDisabled = Boolean(
    disabled || isDisabled || ctx?.isDisabled || ctx?.disabledKeys.has(id),
  );

  const tabDomId = ctx ? `${ctx.baseId}-tab-${String(id)}` : undefined;
  const panelDomId = ctx ? `${ctx.baseId}-panel-${String(id)}` : undefined;

  const assignRef = (node: HTMLButtonElement | null) => {
    ctx?.registerTab(id, node);
    if (typeof ref === "function") {
      ref(node);
    } else if (ref && "current" in ref) {
      (ref as { current: HTMLButtonElement | null }).current = node;
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (!ctx || resolvedDisabled) return;

    const isHorizontal = ctx.orientation === "horizontal";
    if (
      (isHorizontal && event.key === "ArrowRight") ||
      (!isHorizontal && event.key === "ArrowDown")
    ) {
      event.preventDefault();
      ctx.focusTabByOffset(id, 1);
    } else if (
      (isHorizontal && event.key === "ArrowLeft") ||
      (!isHorizontal && event.key === "ArrowUp")
    ) {
      event.preventDefault();
      ctx.focusTabByOffset(id, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      ctx.focusEdgeTab("first");
    } else if (event.key === "End") {
      event.preventDefault();
      ctx.focusEdgeTab("last");
    }
  };

  const itemContext = useMemo(
    () => ({ id, isSelected, isDisabled: resolvedDisabled }),
    [id, isSelected, resolvedDisabled],
  );

  return (
    <TabItemContext.Provider value={itemContext}>
      <button
        ref={assignRef}
        id={tabDomId}
        type="button"
        role="tab"
        aria-selected={isSelected}
        aria-controls={panelDomId}
        tabIndex={isSelected ? 0 : -1}
        disabled={resolvedDisabled}
        data-slot="tabs-tab"
        data-selected={isSelected ? "true" : undefined}
        data-disabled={resolvedDisabled ? "true" : undefined}
        className={cn("nd-tabs__tab", className)}
        onClick={(e) => {
          if (!resolvedDisabled) {
            ctx?.selectTab(id);
          }
          onClick?.(e);
        }}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        {children}
      </button>
    </TabItemContext.Provider>
  );
}

TabsTab.displayName = "NextDesign.Tabs.Tab";

function TabsPanel({ id, className, children, ref, ...rest }: TabsPanelProps) {
  const ctx = useTabsContext();
  const isSelected = ctx?.selectedKey === id;
  if (!isSelected) return null;

  const tabDomId = ctx ? `${ctx.baseId}-tab-${String(id)}` : undefined;
  const panelDomId = ctx ? `${ctx.baseId}-panel-${String(id)}` : undefined;

  return (
    <div
      ref={ref}
      id={panelDomId}
      role="tabpanel"
      tabIndex={0}
      aria-labelledby={tabDomId}
      data-slot="tabs-panel"
      className={cn("nd-tabs__panel", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

TabsPanel.displayName = "NextDesign.Tabs.Panel";

function TabsRoot({
  selectedKey: controlledKey,
  defaultSelectedKey,
  onSelectionChange,
  orientation = "horizontal",
  variant = "primary",
  isDisabled = false,
  disabledKeys,
  className,
  children,
  ref,
  ...rest
}: TabsProps) {
  const baseId = useId();
  const isControlled = controlledKey !== undefined;
  const [uncontrolledKey, setUncontrolledKey] = useState<TabsKey | null>(
    defaultSelectedKey ?? null,
  );
  const tabOrderRef = useRef<TabsKey[]>([]);
  const tabMapRef = useRef<Map<TabsKey, HTMLButtonElement>>(new Map());

  const disabledSet = useMemo(() => new Set(disabledKeys ?? []), [disabledKeys]);

  const currentKey = isControlled ? controlledKey : uncontrolledKey;

  const selectTab = useCallback(
    (id: TabsKey) => {
      if (isDisabled || disabledSet.has(id)) return;
      if (!isControlled) {
        setUncontrolledKey(id);
      }
      onSelectionChange?.(id);
    },
    [disabledSet, isControlled, isDisabled, onSelectionChange],
  );

  const registerTab = useCallback(
    (id: TabsKey, el: HTMLButtonElement | null) => {
      if (el) {
        tabMapRef.current.set(id, el);
        if (!tabOrderRef.current.includes(id)) {
          tabOrderRef.current.push(id);
        }
        if (!isControlled && uncontrolledKey === null && defaultSelectedKey === undefined) {
          setUncontrolledKey(id);
        }
      } else {
        tabMapRef.current.delete(id);
        tabOrderRef.current = tabOrderRef.current.filter((k) => k !== id);
      }
    },
    [defaultSelectedKey, isControlled, uncontrolledKey],
  );

  const getEnabledOrder = useCallback(() => {
    return tabOrderRef.current.filter((k) => {
      const btn = tabMapRef.current.get(k);
      return btn && !btn.disabled;
    });
  }, []);

  const focusTabByOffset = useCallback(
    (currentId: TabsKey, offset: number) => {
      const enabled = getEnabledOrder();
      if (enabled.length === 0) return;
      const idx = enabled.indexOf(currentId);
      const nextIdx =
        idx === -1 ? 0 : (idx + offset + enabled.length) % enabled.length;
      const nextId = enabled[nextIdx];
      tabMapRef.current.get(nextId)?.focus();
      selectTab(nextId);
    },
    [getEnabledOrder, selectTab],
  );

  const focusEdgeTab = useCallback(
    (edge: "first" | "last") => {
      const enabled = getEnabledOrder();
      if (enabled.length === 0) return;
      const targetId = edge === "first" ? enabled[0] : enabled[enabled.length - 1];
      tabMapRef.current.get(targetId)?.focus();
      selectTab(targetId);
    },
    [getEnabledOrder, selectTab],
  );

  const contextValue = useMemo(
    () => ({
      selectedKey: currentKey,
      selectTab,
      orientation,
      variant,
      isDisabled,
      disabledKeys: disabledSet,
      baseId,
      registerTab,
      focusTabByOffset,
      focusEdgeTab,
    }),
    [
      baseId,
      currentKey,
      disabledSet,
      focusEdgeTab,
      focusTabByOffset,
      isDisabled,
      orientation,
      registerTab,
      selectTab,
      variant,
    ],
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="tabs"
        data-orientation={orientation}
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        className={cn(
          "nd-tabs",
          `nd-tabs--${variant}`,
          orientation === "vertical" && "nd-tabs--vertical",
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

TabsRoot.displayName = "NextDesign.Tabs";

/**
 * Compound Tabs component following HeroUI v3 anatomy
 * (Tabs, Tabs.ListContainer, Tabs.List, Tabs.Tab, Tabs.Indicator,
 * Tabs.Separator, Tabs.Panel).
 */
export const Tabs = Object.assign(TabsRoot, {
  ListContainer: TabsListContainer,
  List: TabsList,
  Tab: TabsTab,
  Indicator: TabsIndicator,
  Separator: TabsSeparator,
  Panel: TabsPanel,
});

export {
  TabsIndicator,
  TabsList,
  TabsListContainer,
  TabsPanel,
  TabsSeparator,
  TabsTab,
};
