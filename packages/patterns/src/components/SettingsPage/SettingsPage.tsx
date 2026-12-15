import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@next-design/react";
import "./SettingsPage.css";

export interface SettingsPageProps extends HTMLAttributes<HTMLDivElement> {
  /** Top page header slot (typically `<PageHeader />`). */
  header?: ReactNode;
  /** Optional left-hand category navigation column. */
  nav?: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface SettingsRowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Primary setting label. */
  title: ReactNode;
  /** Optional helper description below the title. */
  description?: ReactNode;
  /** Right-aligned interactive control (`Switch`, `Select`, `Button`, etc.). */
  control: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function SettingsRow({
  title,
  description,
  control,
  className,
  ref,
  ...rest
}: SettingsRowProps) {
  return (
    <div
      ref={ref}
      data-slot="settings-row"
      className={cn("nd-settings-row", className)}
      {...rest}
    >
      <div className="nd-settings-row__meta">
        <div className="nd-settings-row__title">{title}</div>
        {description && <div className="nd-settings-row__desc">{description}</div>}
      </div>
      <div className="nd-settings-row__control">{control}</div>
    </div>
  );
}

SettingsRow.displayName = "NextDesign.Patterns.SettingsPage.Row";

function SettingsPageRoot({
  header,
  nav,
  className,
  children,
  ref,
  ...rest
}: SettingsPageProps) {
  return (
    <div
      ref={ref}
      data-slot="settings-page"
      className={cn("nd-settings-page", className)}
      {...rest}
    >
      {header && <div className="nd-settings-page__header">{header}</div>}
      <div
        className={cn(
          "nd-settings-page__body",
          Boolean(nav) && "nd-settings-page__body--with-nav",
        )}
      >
        {nav && (
          <nav
            aria-label="设置分区导航"
            data-slot="settings-page-nav"
            className="nd-settings-page__nav"
          >
            {nav}
          </nav>
        )}
        <div data-slot="settings-page-content" className="nd-settings-page__content">
          {children}
        </div>
      </div>
    </div>
  );
}

SettingsPageRoot.displayName = "NextDesign.Patterns.SettingsPage";

export const SettingsPage = Object.assign(SettingsPageRoot, {
  Row: SettingsRow,
});

export { SettingsRow };
