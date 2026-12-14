import {
  Children,
  cloneElement,
  isValidElement,
  useMemo,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  BreadcrumbsContext,
  useBreadcrumbsContext,
  type BreadcrumbsSize,
  type BreadcrumbsUnderline,
  type BreadcrumbsVariant,
} from "./BreadcrumbsContext";
import "./Breadcrumbs.css";

export type {
  BreadcrumbsSize,
  BreadcrumbsUnderline,
  BreadcrumbsVariant,
} from "./BreadcrumbsContext";

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /** Custom separator node displayed between items. Defaults to a chevron icon. */
  separator?: ReactNode;
  /** Hides all separators between items. */
  hideSeparator?: boolean;
  /** Disables all breadcrumb links. */
  isDisabled?: boolean;
  /** Sizing scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: BreadcrumbsSize;
  /** Visual container variant: `"light"` (default), `"solid"`, or `"bordered"`. */
  variant?: BreadcrumbsVariant;
  /** Link underline behavior: `"none"`, `"hover"` (default), or `"always"`. */
  underline?: BreadcrumbsUnderline;
  /** Maximum visible items before collapsing middle items into an ellipsis button. */
  maxItems?: number;
  /** Number of items to show before the ellipsis when collapsed. Defaults to `1`. */
  itemsBeforeCollapse?: number;
  /** Number of items to show after the ellipsis when collapsed. Defaults to `2`. */
  itemsAfterCollapse?: number;
  /** Callback fired when an interactive breadcrumb item with an `id` is activated. */
  onAction?: (key: string) => void;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

export interface BreadcrumbsItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "id"> {
  /** Optional key passed to `Breadcrumbs`'s `onAction` callback. */
  id?: string;
  /** Destination URL. If omitted and no `onPress` is provided, renders as current page on the last item. */
  href?: string;
  /** Anchor target attribute. */
  target?: string;
  /** Anchor rel attribute. */
  rel?: string;
  /** Explicitly marks this item as the active/current page (`aria-current="page"`). */
  isCurrent?: boolean;
  /** Disables this individual item. */
  isDisabled?: boolean;
  /** Optional icon or element rendered before the label. */
  startContent?: ReactNode;
  /** Optional icon or element rendered after the label. */
  endContent?: ReactNode;
  /** Custom separator override for this specific item. */
  separator?: ReactNode;
  /** Handler fired when an interactive item is clicked. */
  onPress?: () => void;
  children?: ReactNode;
  ref?: Ref<HTMLLIElement>;
}

interface InternalBreadcrumbsItemProps extends BreadcrumbsItemProps {
  /** @internal */
  _isLast?: boolean;
}

function DefaultSeparatorSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3.5L10.5 8L6 12.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BreadcrumbsItem({
  id,
  href,
  target,
  rel,
  isCurrent,
  isDisabled = false,
  startContent,
  endContent,
  separator: itemSeparator,
  onPress,
  className,
  children,
  ref,
  _isLast,
  ...rest
}: InternalBreadcrumbsItemProps) {
  const ctx = useBreadcrumbsContext();
  const resolvedDisabled = Boolean(ctx?.isDisabled || isDisabled);
  const resolvedCurrent = Boolean(isCurrent ?? (_isLast && !href && !onPress));
  const resolvedSeparator = itemSeparator ?? ctx?.separator;

  const handleActivate = (event: MouseEvent<HTMLElement>) => {
    if (resolvedDisabled || resolvedCurrent) {
      event.preventDefault();
      return;
    }
    if (!href) {
      event.preventDefault();
    }
    onPress?.();
    if (id) {
      ctx?.onAction?.(id);
    }
  };

  const content = (
    <>
      {startContent && <span className="nd-breadcrumbs__slot">{startContent}</span>}
      <span>{children}</span>
      {endContent && <span className="nd-breadcrumbs__slot">{endContent}</span>}
    </>
  );

  return (
    <li
      ref={ref}
      data-slot="breadcrumbs-item"
      data-current={resolvedCurrent ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn("nd-breadcrumbs__item", className)}
      {...rest}
    >
      {resolvedCurrent ? (
        <span
          aria-current="page"
          data-slot="breadcrumbs-link"
          data-current="true"
          data-disabled={resolvedDisabled ? "true" : undefined}
          className="nd-breadcrumbs__link nd-breadcrumbs__link--current"
        >
          {content}
        </span>
      ) : href ? (
        <a
          href={resolvedDisabled ? undefined : href}
          target={target}
          rel={rel}
          aria-disabled={resolvedDisabled || undefined}
          tabIndex={resolvedDisabled ? -1 : undefined}
          data-slot="breadcrumbs-link"
          data-disabled={resolvedDisabled ? "true" : undefined}
          className="nd-breadcrumbs__link"
          onClick={handleActivate}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          disabled={resolvedDisabled}
          data-slot="breadcrumbs-link"
          data-disabled={resolvedDisabled ? "true" : undefined}
          className="nd-breadcrumbs__link"
          onClick={handleActivate}
        >
          {content}
        </button>
      )}

      {!ctx?.hideSeparator && (
        <span
          aria-hidden="true"
          data-slot="breadcrumbs-separator"
          className="nd-breadcrumbs__separator"
        >
          {resolvedSeparator}
        </span>
      )}
    </li>
  );
}

BreadcrumbsItem.displayName = "NextDesign.Breadcrumbs.Item";

function BreadcrumbsRoot({
  separator = <DefaultSeparatorSvg />,
  hideSeparator = false,
  isDisabled = false,
  size = "md",
  variant = "light",
  underline = "hover",
  maxItems,
  itemsBeforeCollapse = 1,
  itemsAfterCollapse = 2,
  onAction,
  className,
  children,
  "aria-label": ariaLabel = "面包屑导航",
  ref,
  ...rest
}: BreadcrumbsProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const contextValue = useMemo(
    () => ({
      separator,
      hideSeparator,
      isDisabled,
      size,
      variant,
      underline,
      onAction,
    }),
    [hideSeparator, isDisabled, onAction, separator, size, underline, variant],
  );

  const items = Children.toArray(children).filter(Boolean);
  const shouldCollapse =
    !isExpanded &&
    typeof maxItems === "number" &&
    maxItems >= 2 &&
    items.length > maxItems &&
    itemsBeforeCollapse + itemsAfterCollapse < items.length;

  const renderChild = (child: ReactNode, idx: number, isLast: boolean) => {
    if (isValidElement<InternalBreadcrumbsItemProps>(child)) {
      return cloneElement(child as ReactElement<InternalBreadcrumbsItemProps>, {
        key: child.key ?? idx,
        _isLast: isLast,
      });
    }
    return child;
  };

  let renderedItems: ReactNode[];
  if (shouldCollapse) {
    const head = items.slice(0, itemsBeforeCollapse);
    const tail = items.slice(items.length - itemsAfterCollapse);
    renderedItems = [
      ...head.map((child, idx) => renderChild(child, idx, false)),
      <li key="__nd-breadcrumbs-ellipsis__" className="nd-breadcrumbs__item">
        <button
          type="button"
          className="nd-breadcrumbs__ellipsis"
          aria-label="展开隐藏路径"
          title="展开隐藏路径"
          disabled={isDisabled}
          onClick={() => setIsExpanded(true)}
        >
          …
        </button>
        {!hideSeparator && (
          <span
            aria-hidden="true"
            data-slot="breadcrumbs-separator"
            className="nd-breadcrumbs__separator"
          >
            {separator}
          </span>
        )}
      </li>,
      ...tail.map((child, idx) =>
        renderChild(child, items.length - itemsAfterCollapse + idx, idx === tail.length - 1),
      ),
    ];
  } else {
    renderedItems = items.map((child, idx) =>
      renderChild(child, idx, idx === items.length - 1),
    );
  }

  return (
    <BreadcrumbsContext.Provider value={contextValue}>
      <nav
        ref={ref}
        aria-label={ariaLabel}
        data-slot="breadcrumbs"
        data-size={size}
        data-variant={variant}
        data-disabled={isDisabled ? "true" : undefined}
        className={cn(
          "nd-breadcrumbs",
          `nd-breadcrumbs--${size}`,
          variant !== "light" && `nd-breadcrumbs--${variant}`,
          `nd-breadcrumbs--underline-${underline}`,
          className,
        )}
        {...rest}
      >
        <ol className="nd-breadcrumbs__list">{renderedItems}</ol>
      </nav>
    </BreadcrumbsContext.Provider>
  );
}

BreadcrumbsRoot.displayName = "NextDesign.Breadcrumbs";

/**
 * Compound Breadcrumbs component following HeroUI v3 anatomy
 * (Breadcrumbs, Breadcrumbs.Item) with customizable separators,
 * variants, sizes, icon slots, and collapsible long paths.
 */
export const Breadcrumbs = Object.assign(BreadcrumbsRoot, {
  Item: BreadcrumbsItem,
});

export { BreadcrumbsItem };
