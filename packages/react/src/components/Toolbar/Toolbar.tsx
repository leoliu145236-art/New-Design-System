import {
  useCallback,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import "./Toolbar.css";

export type ToolbarOrientation = "horizontal" | "vertical";

export interface ToolbarRenderProps {
  orientation: ToolbarOrientation;
}

export interface ToolbarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Layout direction: `"horizontal"` (default) or `"vertical"`. */
  orientation?: ToolbarOrientation;
  /** Whether the toolbar renders inside a bordered surface pill container. Defaults to `false`. */
  isAttached?: boolean;
  children?: ReactNode | ((values: ToolbarRenderProps) => ReactNode);
  ref?: Ref<HTMLDivElement>;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Toolbar({
  orientation = "horizontal",
  isAttached = false,
  className,
  children,
  onKeyDown,
  ref,
  ...rest
}: ToolbarProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      const isHorizontal = orientation === "horizontal";
      const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
      const prevKey = isHorizontal ? "ArrowLeft" : "ArrowUp";

      if (
        event.key !== nextKey &&
        event.key !== prevKey &&
        event.key !== "Home" &&
        event.key !== "End"
      ) {
        return;
      }

      const items = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (items.length === 0) return;

      const activeIndex = items.indexOf(document.activeElement as HTMLElement);
      if (activeIndex === -1) return;

      event.preventDefault();
      let targetIndex = activeIndex;
      if (event.key === nextKey) {
        targetIndex = (activeIndex + 1) % items.length;
      } else if (event.key === prevKey) {
        targetIndex = (activeIndex - 1 + items.length) % items.length;
      } else if (event.key === "Home") {
        targetIndex = 0;
      } else if (event.key === "End") {
        targetIndex = items.length - 1;
      }

      items[targetIndex]?.focus();
    },
    [onKeyDown, orientation],
  );

  const renderProps: ToolbarRenderProps = { orientation };

  return (
    <div
      ref={ref}
      role="toolbar"
      aria-orientation={orientation}
      data-slot="toolbar"
      data-orientation={orientation}
      data-attached={isAttached ? "true" : undefined}
      className={cn(
        "nd-toolbar",
        `nd-toolbar--${orientation}`,
        isAttached && "nd-toolbar--attached",
        className,
      )}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {typeof children === "function" ? children(renderProps) : children}
    </div>
  );
}

Toolbar.displayName = "NextDesign.Toolbar";
