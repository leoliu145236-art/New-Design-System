import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@next-design/react";
import "./FormPage.css";

export interface FormPageProps extends HTMLAttributes<HTMLDivElement> {
  /** Top page header slot (typically `<PageHeader />`). */
  header?: ReactNode;
  /** Optional notice or validation alert displayed above form sections. */
  alert?: ReactNode;
  /** Optional left-aligned helper/status content in the bottom action bar. */
  footerExtra?: ReactNode;
  /** Right-aligned submit/cancel action buttons in the bottom action bar. */
  actions?: ReactNode;
  /** Maximum width for form body. Defaults to `"100%"` (fills main content area). */
  maxWidth?: string | number;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Standard enterprise form creation / editing page pattern.
 * Fills the main content width with clean vertical rhythm and an optional action footer.
 */
export function FormPage({
  header,
  alert,
  footerExtra,
  actions,
  maxWidth = "100%",
  className,
  style,
  children,
  ref,
  ...rest
}: FormPageProps) {
  const mergedStyle = {
    "--nd-form-page-max-width": typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
    ...style,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-slot="form-page"
      className={cn("nd-form-page", className)}
      style={mergedStyle}
      {...rest}
    >
      {header && <div className="nd-form-page__header">{header}</div>}
      {alert && <div className="nd-form-page__alert">{alert}</div>}
      <div data-slot="form-page-body" className="nd-form-page__body">
        {children}
      </div>
      {(actions || footerExtra) && (
        <footer data-slot="form-page-footer" className="nd-form-page__footer">
          <div className="nd-form-page__footer-extra">{footerExtra}</div>
          <div className="nd-form-page__footer-actions">{actions}</div>
        </footer>
      )}
    </div>
  );
}

FormPage.displayName = "NextDesign.Patterns.FormPage";
