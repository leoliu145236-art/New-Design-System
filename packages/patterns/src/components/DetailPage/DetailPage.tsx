import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@next-design/react";
import "./DetailPage.css";

export interface DetailPageProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional breadcrumb trail rendered above the page header. */
  breadcrumbs?: ReactNode;
  /** Top page header slot (typically `<PageHeader />`). */
  header?: ReactNode;
  /** Optional KPI / metadata summary strip displayed beneath the header. */
  summary?: ReactNode;
  /** Optional alert banner (e.g., status warnings or notices). */
  alert?: ReactNode;
  /** Optional right-hand secondary column (e.g., activity log or metadata card). */
  aside?: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Standard enterprise entity detail / inspection page pattern.
 * Supports breadcrumbs, summary metric strip, main content area, and an optional aside column.
 */
export function DetailPage({
  breadcrumbs,
  header,
  summary,
  alert,
  aside,
  className,
  children,
  ref,
  ...rest
}: DetailPageProps) {
  return (
    <div
      ref={ref}
      data-slot="detail-page"
      className={cn("nd-detail-page", className)}
      {...rest}
    >
      {breadcrumbs && (
        <div data-slot="detail-page-breadcrumbs" className="nd-detail-page__breadcrumbs">
          {breadcrumbs}
        </div>
      )}
      {header && <div className="nd-detail-page__header">{header}</div>}
      {alert && <div className="nd-detail-page__alert">{alert}</div>}
      {summary && (
        <section
          aria-label="关键指标概览"
          data-slot="detail-page-summary"
          className="nd-detail-page__summary"
        >
          {summary}
        </section>
      )}
      <div
        className={cn(
          "nd-detail-page__grid",
          Boolean(aside) && "nd-detail-page__grid--with-aside",
        )}
      >
        <div data-slot="detail-page-main" className="nd-detail-page__main">
          {children}
        </div>
        {aside && (
          <aside data-slot="detail-page-aside" className="nd-detail-page__aside">
            {aside}
          </aside>
        )}
      </div>
    </div>
  );
}

DetailPage.displayName = "NextDesign.Patterns.DetailPage";
