import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@next-design/react";
import "./AppShell.css";

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** Left sidebar navigation slot (240px expanded, 64px collapsed). */
  sidebar?: ReactNode;
  /** Whether the left sidebar is collapsed to icon-only width. Defaults to `false`. */
  isSidebarCollapsed?: boolean;
  /** Sticky top navigation bar slot (56px height). */
  topbar?: ReactNode;
  /** Main scrollable page content. */
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Full enterprise application shell providing a collapsible left sidebar,
 * sticky top navigation bar, and layout-colored main content canvas.
 */
export function AppShell({
  sidebar,
  isSidebarCollapsed = false,
  topbar,
  className,
  children,
  ref,
  ...rest
}: AppShellProps) {
  return (
    <div
      ref={ref}
      data-slot="app-shell"
      data-sidebar-collapsed={isSidebarCollapsed ? "true" : undefined}
      className={cn(
        "nd-app-shell",
        isSidebarCollapsed && "nd-app-shell--collapsed",
        className,
      )}
      {...rest}
    >
      {sidebar && (
        <aside
          aria-label="主侧边栏导航"
          data-slot="app-shell-sidebar"
          className="nd-app-shell__sidebar"
        >
          {sidebar}
        </aside>
      )}

      <div className="nd-app-shell__body">
        {topbar && (
          <header data-slot="app-shell-topbar" className="nd-app-shell__topbar">
            {topbar}
          </header>
        )}
        <main data-slot="app-shell-main" className="nd-app-shell__main">
          {children}
        </main>
      </div>
    </div>
  );
}

AppShell.displayName = "NextDesign.Patterns.AppShell";
