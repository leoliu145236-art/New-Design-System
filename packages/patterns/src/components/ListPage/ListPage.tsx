import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@next-design/react";
import "./ListPage.css";

export interface ListPageProps extends HTMLAttributes<HTMLDivElement> {
  /** Top page header slot (typically `<PageHeader />`). */
  header?: ReactNode;
  /** Filter / query bar slot rendered inside a surface card above the table. */
  filters?: ReactNode;
  /** Toolbar slot for batch actions, view toggles, and primary table actions. */
  toolbar?: ReactNode;
  /** Optional footer slot (e.g., `<Pagination />` or summary). */
  footer?: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Standard enterprise query & CRUD list page pattern.
 * Enforces consistent vertical rhythm across header, filter surface, toolbar, table, and pagination.
 */
export function ListPage({
  header,
  filters,
  toolbar,
  footer,
  className,
  children,
  ref,
  ...rest
}: ListPageProps) {
  return (
    <div ref={ref} data-slot="list-page" className={cn("nd-list-page", className)} {...rest}>
      {header && <div className="nd-list-page__header">{header}</div>}

      {filters && (
        <section
          aria-label="筛选条件"
          data-slot="list-page-filters"
          className="nd-list-page__filters"
        >
          {filters}
        </section>
      )}

      <section data-slot="list-page-main" className="nd-list-page__main">
        {toolbar && (
          <div data-slot="list-page-toolbar" className="nd-list-page__toolbar">
            {toolbar}
          </div>
        )}
        <div data-slot="list-page-content" className="nd-list-page__content">
          {children}
        </div>
        {footer && (
          <div data-slot="list-page-footer" className="nd-list-page__footer">
            {footer}
          </div>
        )}
      </section>
    </div>
  );
}

ListPage.displayName = "NextDesign.Patterns.ListPage";
