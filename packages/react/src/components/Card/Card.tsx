import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Card.css";

export type CardVariant = "default" | "secondary" | "tertiary" | "transparent";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Surface prominence variant. Defaults to `"default"`. */
  variant?: CardVariant;
  /** Optional shorthand card title (legacy / convenience prop). */
  title?: ReactNode;
  /** Optional shorthand top-right extra slot (used alongside `title`). */
  extra?: ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode;
  ref?: Ref<HTMLHeadingElement>;
}

export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
  ref?: Ref<HTMLParagraphElement>;
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function CardHeader({ className, children, ref, ...rest }: CardHeaderProps) {
  return (
    <div
      ref={ref}
      data-slot="card-header"
      className={cn("nd-card__compound-header", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

CardHeader.displayName = "NextDesign.Card.Header";

function CardTitle({ className, children, ref, ...rest }: CardTitleProps) {
  return (
    <h3
      ref={ref}
      data-slot="card-title"
      className={cn("nd-card__title", className)}
      {...rest}
    >
      {children}
    </h3>
  );
}

CardTitle.displayName = "NextDesign.Card.Title";

function CardDescription({ className, children, ref, ...rest }: CardDescriptionProps) {
  return (
    <p
      ref={ref}
      data-slot="card-description"
      className={cn("nd-card__description", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

CardDescription.displayName = "NextDesign.Card.Description";

function CardContent({ className, children, ref, ...rest }: CardContentProps) {
  return (
    <div
      ref={ref}
      data-slot="card-content"
      className={cn("nd-card__content", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

CardContent.displayName = "NextDesign.Card.Content";

function CardFooter({ className, children, ref, ...rest }: CardFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="card-footer"
      className={cn("nd-card__footer", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

CardFooter.displayName = "NextDesign.Card.Footer";

/**
 * Standard surface container card using Next Design System tokens.
 * Supports both compound subcomponents (`Card.Header`, `Card.Title`,
 * `Card.Description`, `Card.Content`, `Card.Footer`) and shorthand `title`/`extra` props.
 */
function CardRoot({
  variant = "default",
  title,
  extra,
  className,
  ref,
  children,
  ...rest
}: CardProps) {
  const hasShorthandHeader = title !== undefined || extra !== undefined;

  return (
    <section
      ref={ref}
      data-slot="card"
      data-variant={variant}
      className={cn(
        "nd-card",
        `nd-card--${variant}`,
        !hasShorthandHeader && "nd-card--compound",
        className,
      )}
      {...rest}
    >
      {hasShorthandHeader ? (
        <>
          <header className="nd-card__header">
            {title && <h3 className="nd-card__title">{title}</h3>}
            {extra && <div>{extra}</div>}
          </header>
          <div className="nd-card__body">{children}</div>
        </>
      ) : (
        children
      )}
    </section>
  );
}

CardRoot.displayName = "NextDesign.Card";

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});

export { CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
