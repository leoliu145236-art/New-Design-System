import type { HTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";
import "./Card.css";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  extra?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Standard surface container card using Next Design System tokens.
 */
export function Card({
  title,
  extra,
  className,
  ref,
  children,
  ...rest
}: CardProps) {
  return (
    <section ref={ref} className={cn("nd-card", className)} {...rest}>
      {(title || extra) && (
        <header className="nd-card__header">
          {title && <h3 className="nd-card__title">{title}</h3>}
          {extra && <div>{extra}</div>}
        </header>
      )}
      <div className="nd-card__body">{children}</div>
    </section>
  );
}
