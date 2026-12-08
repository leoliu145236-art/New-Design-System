import type { ReactNode } from "react";
import { cn } from "@next-design/react";
import "./PageShell.css";

export interface PageShellProps {
  header?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Standard enterprise page container providing layout background and content rhythm.
 */
export function PageShell({ header, children, className }: PageShellProps) {
  return (
    <div className={cn("nd-page-shell", className)}>
      {header}
      <main className="nd-page-shell__content">{children}</main>
    </div>
  );
}
