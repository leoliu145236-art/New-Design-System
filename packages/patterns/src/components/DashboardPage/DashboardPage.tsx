import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@next-design/react";
import "./DashboardPage.css";

export interface DashboardPageProps extends HTMLAttributes<HTMLDivElement> {
  /** Top page header slot (typically `<PageHeader />`). */
  header?: ReactNode;
  /** Optional top notice/warning banner. */
  alert?: ReactNode;
  /** 4-column responsive KPI stat card grid slot. */
  kpis?: ReactNode;
  /** Primary 8-column analytics/chart slot in the middle 8:4 row. */
  primary?: ReactNode;
  /** Secondary 4-column quota/progress/targets slot in the middle 8:4 row. */
  secondary?: ReactNode;
  /** Optional 4-column right-hand feed/activity slot paired with bottom `children`. */
  aside?: ReactNode;
  /** Bottom main content slot (e.g., recent records `<Table />`). */
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface DashboardStatCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Metric title (e.g., "活跃用户数"). */
  label: ReactNode;
  /** Primary formatted metric value (rendered with tabular numeric font). */
  value: ReactNode;
  /** Optional trend badge/chip (e.g., `+12.4%`). */
  trend?: ReactNode;
  /** Optional helper caption below value (e.g., "较上周期 +1,240"). */
  caption?: ReactNode;
  /** Optional top-right icon slot. */
  icon?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function DashboardStatCard({
  label,
  value,
  trend,
  caption,
  icon,
  className,
  ref,
  ...rest
}: DashboardStatCardProps) {
  return (
    <div
      ref={ref}
      data-slot="dashboard-stat-card"
      className={cn("nd-dashboard-stat-card", className)}
      {...rest}
    >
      <div className="nd-dashboard-stat-card__top">
        <span className="nd-dashboard-stat-card__label">{label}</span>
        {icon && <span className="nd-dashboard-stat-card__icon">{icon}</span>}
      </div>
      <div className="nd-dashboard-stat-card__value-row">
        <span className="nd-dashboard-stat-card__value">{value}</span>
        {trend}
      </div>
      {caption && <div className="nd-dashboard-stat-card__caption">{caption}</div>}
    </div>
  );
}

DashboardStatCard.displayName = "NextDesign.Patterns.DashboardPage.StatCard";

function DashboardPageRoot({
  header,
  alert,
  kpis,
  primary,
  secondary,
  aside,
  className,
  children,
  ref,
  ...rest
}: DashboardPageProps) {
  const hasAnalyticsRow = Boolean(primary) || Boolean(secondary);
  const hasBottomRow = Boolean(children) || Boolean(aside);

  return (
    <div
      ref={ref}
      data-slot="dashboard-page"
      className={cn("nd-dashboard-page", className)}
      {...rest}
    >
      {header && <div className="nd-dashboard-page__header">{header}</div>}
      {alert && <div className="nd-dashboard-page__alert">{alert}</div>}

      {kpis && (
        <section
          aria-label="核心指标"
          data-slot="dashboard-page-kpis"
          className="nd-dashboard-page__kpis"
        >
          {kpis}
        </section>
      )}

      {hasAnalyticsRow && (
        <section
          aria-label="趋势与进度"
          data-slot="dashboard-page-analytics"
          className={cn(
            "nd-dashboard-page__split",
            Boolean(primary) && Boolean(secondary) && "nd-dashboard-page__split--8-4",
          )}
        >
          {primary && <div className="nd-dashboard-page__col">{primary}</div>}
          {secondary && <div className="nd-dashboard-page__col">{secondary}</div>}
        </section>
      )}

      {hasBottomRow && (
        <section
          aria-label="明细与动态"
          data-slot="dashboard-page-bottom"
          className={cn(
            "nd-dashboard-page__split",
            Boolean(children) && Boolean(aside) && "nd-dashboard-page__split--8-4",
          )}
        >
          {children && <div className="nd-dashboard-page__col">{children}</div>}
          {aside && <div className="nd-dashboard-page__col">{aside}</div>}
        </section>
      )}
    </div>
  );
}

DashboardPageRoot.displayName = "NextDesign.Patterns.DashboardPage";

export const DashboardPage = Object.assign(DashboardPageRoot, {
  StatCard: DashboardStatCard,
});

export { DashboardStatCard };
