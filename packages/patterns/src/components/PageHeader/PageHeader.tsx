import type { ReactNode } from "react";
import { cn } from "@next-design/react";
import "./PageHeader.css";

export interface PageHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/**
 * Standard enterprise page header with title, optional status badge, and action slots.
 */
export function PageHeader({
  title,
  subtitle,
  status,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("nd-page-header", className)}>
      <div className="nd-page-header__heading">
        <div className="nd-page-header__title-row">
          <h1 className="nd-page-header__title">{title}</h1>
          {status}
        </div>
        {subtitle && <p className="nd-page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="nd-page-header__actions">{actions}</div>}
    </header>
  );
}
