import {
  Children,
  useCallback,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
  type TableHTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from "react";
import { cn } from "../../utils/cn";
import {
  TableContext,
  useTableContext,
  type TableAlign,
  type TableKey,
  type TableSelectionMode,
  type TableSortDescriptor,
  type TableSortDirection,
  type TableVariant,
} from "./TableContext";
import "./Table.css";

export type {
  TableAlign,
  TableKey,
  TableSelectionMode,
  TableSortDescriptor,
  TableSortDirection,
  TableVariant,
} from "./TableContext";

export interface TableProps extends HTMLAttributes<HTMLDivElement> {
  /** Surface variant: `"primary"` (default) or `"secondary"`. */
  variant?: TableVariant;
  /** Removes the outer card wrapper border & shadow. Defaults to `false`. */
  removeWrapper?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TableScrollContainerProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TableContentProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Row selection mode: `"none"` (default), `"single"`, or `"multiple"`. */
  selectionMode?: TableSelectionMode;
  /** Controlled selected row keys. */
  selectedKeys?: Iterable<TableKey>;
  /** Uncontrolled initial selected row keys. */
  defaultSelectedKeys?: Iterable<TableKey>;
  /** Fired when selected row keys change. */
  onSelectionChange?: (keys: Set<TableKey>) => void;
  /** Row keys that cannot be selected. */
  disabledKeys?: Iterable<TableKey>;
  /** Controlled sort descriptor. */
  sortDescriptor?: TableSortDescriptor;
  /** Fired when a sortable column header is clicked. */
  onSortChange?: (descriptor: TableSortDescriptor) => void;
  /** Enables alternating row stripes. Defaults to `false`. */
  isStriped?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLTableElement>;
}

export interface TableHeaderProps extends HTMLAttributes<HTMLTableSectionElement> {
  children?: ReactNode;
  ref?: Ref<HTMLTableSectionElement>;
}

export interface TableColumnProps
  extends Omit<ThHTMLAttributes<HTMLTableCellElement>, "id" | "align"> {
  /** Column identifier (required for sorting). */
  id?: TableKey;
  /** Enables click-to-sort on this column header. */
  allowsSorting?: boolean;
  /** Marks column as primary row header. */
  isRowHeader?: boolean;
  /** Horizontal text alignment. Defaults to `"left"`. */
  align?: TableAlign;
  /** Explicit width. */
  width?: string | number;
  /** Explicit min-width. */
  minWidth?: string | number;
  children?: ReactNode;
  ref?: Ref<HTMLTableCellElement>;
}

export interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {
  /** Custom content rendered when there are no data rows. */
  emptyContent?: ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLTableSectionElement>;
}

export interface TableRowProps extends Omit<HTMLAttributes<HTMLTableRowElement>, "id"> {
  /** Row identifier used for selection tracking. */
  id?: TableKey;
  /** Disables row interaction and dims text. */
  isDisabled?: boolean;
  children?: ReactNode;
  ref?: Ref<HTMLTableRowElement>;
}

export interface TableCellProps
  extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "align"> {
  /** Horizontal text alignment. Defaults to `"left"`. */
  align?: TableAlign;
  children?: ReactNode;
  ref?: Ref<HTMLTableCellElement>;
}

export interface TableFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

function SortIconSvg({ direction }: { direction?: TableSortDirection }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="nd-table__sort-icon"
    >
      <path
        d="M5.5 6.5L8 4L10.5 6.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={direction === "ascending" ? 1 : 0.35}
      />
      <path
        d="M5.5 9.5L8 12L10.5 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={direction === "descending" ? 1 : 0.35}
      />
    </svg>
  );
}

function TableScrollContainer({
  className,
  children,
  ref,
  ...rest
}: TableScrollContainerProps) {
  return (
    <div
      ref={ref}
      data-slot="table-scroll-container"
      className={cn("nd-table__scroll-container", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

TableScrollContainer.displayName = "NextDesign.Table.ScrollContainer";

function TableHeader({ className, children, ref, ...rest }: TableHeaderProps) {
  return (
    <thead
      ref={ref}
      data-slot="table-header"
      className={cn("nd-table__header", className)}
      {...rest}
    >
      <tr className="nd-table__header-row">{children}</tr>
    </thead>
  );
}

TableHeader.displayName = "NextDesign.Table.Header";

function TableColumn({
  id,
  allowsSorting = false,
  isRowHeader = false,
  align = "left",
  width,
  minWidth,
  className,
  style,
  children,
  onClick,
  ref,
  ...rest
}: TableColumnProps) {
  const { sortDescriptor, onSortColumn } = useTableContext();
  const isSorted = allowsSorting && id !== undefined && sortDescriptor?.column === id;
  const sortDir = isSorted ? sortDescriptor?.direction : undefined;

  return (
    <th
      ref={ref}
      scope="col"
      aria-sort={isSorted ? sortDir : allowsSorting ? "none" : undefined}
      data-slot="table-column"
      data-sortable={allowsSorting ? "true" : undefined}
      data-sort-direction={sortDir}
      data-row-header={isRowHeader ? "true" : undefined}
      className={cn(
        "nd-table__column",
        `nd-table__align--${align}`,
        allowsSorting && "nd-table__column--sortable",
        className,
      )}
      style={{ width, minWidth, ...style }}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && allowsSorting && id !== undefined) {
          onSortColumn(id);
        }
      }}
      {...rest}
    >
      {allowsSorting ? (
        <span className="nd-table__column-sort-wrap">
          <span>{children}</span>
          <SortIconSvg direction={sortDir} />
        </span>
      ) : (
        children
      )}
    </th>
  );
}

TableColumn.displayName = "NextDesign.Table.Column";

function TableBody({
  emptyContent = "暂无数据",
  className,
  children,
  ref,
  ...rest
}: TableBodyProps) {
  const rows = Children.toArray(children).filter(Boolean);

  return (
    <tbody
      ref={ref}
      data-slot="table-body"
      className={cn("nd-table__body", className)}
      {...rest}
    >
      {rows.length > 0 ? (
        rows
      ) : (
        <tr className="nd-table__empty-row">
          <td colSpan={99} className="nd-table__empty-cell">
            {emptyContent}
          </td>
        </tr>
      )}
    </tbody>
  );
}

TableBody.displayName = "NextDesign.Table.Body";

function TableRow({
  id,
  isDisabled = false,
  className,
  children,
  onClick,
  ref,
  ...rest
}: TableRowProps) {
  const { selectionMode, selectedKeys, disabledKeys, onRowToggle } = useTableContext();
  const isRowDisabled = Boolean(isDisabled || (id !== undefined && disabledKeys.has(id)));
  const isSelectable = selectionMode !== "none" && id !== undefined && !isRowDisabled;
  const isSelected = id !== undefined && selectedKeys.has(id);

  return (
    <tr
      ref={ref}
      aria-selected={selectionMode !== "none" ? isSelected : undefined}
      aria-disabled={isRowDisabled || undefined}
      data-slot="table-row"
      data-selected={isSelected ? "true" : undefined}
      data-disabled={isRowDisabled ? "true" : undefined}
      data-selectable={isSelectable ? "true" : undefined}
      className={cn(
        "nd-table__row",
        isSelectable && "nd-table__row--selectable",
        isSelected && "nd-table__row--selected",
        isRowDisabled && "nd-table__row--disabled",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && isSelectable && id !== undefined) {
          onRowToggle(id);
        }
      }}
      {...rest}
    >
      {children}
    </tr>
  );
}

TableRow.displayName = "NextDesign.Table.Row";

function TableCell({ align = "left", className, children, ref, ...rest }: TableCellProps) {
  return (
    <td
      ref={ref}
      data-slot="table-cell"
      className={cn("nd-table__cell", `nd-table__align--${align}`, className)}
      {...rest}
    >
      {children}
    </td>
  );
}

TableCell.displayName = "NextDesign.Table.Cell";

function TableFooter({ className, children, ref, ...rest }: TableFooterProps) {
  return (
    <div
      ref={ref}
      data-slot="table-footer"
      className={cn("nd-table__footer", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

TableFooter.displayName = "NextDesign.Table.Footer";

function TableContent({
  selectionMode = "none",
  selectedKeys: controlledSelected,
  defaultSelectedKeys,
  onSelectionChange,
  disabledKeys,
  sortDescriptor,
  onSortChange,
  isStriped = false,
  className,
  children,
  ref,
  ...rest
}: TableContentProps) {
  const isControlled = controlledSelected !== undefined;
  const [uncontrolledSelected, setUncontrolledSelected] = useState<Set<TableKey>>(
    () => new Set(defaultSelectedKeys ?? []),
  );

  const currentSelected = useMemo(
    () => (isControlled ? new Set(controlledSelected) : uncontrolledSelected),
    [controlledSelected, isControlled, uncontrolledSelected],
  );

  const disabledSet = useMemo(() => new Set(disabledKeys ?? []), [disabledKeys]);

  const onRowToggle = useCallback(
    (id: TableKey) => {
      if (selectionMode === "none" || disabledSet.has(id)) return;
      const next = new Set(currentSelected);
      if (selectionMode === "single") {
        if (next.has(id)) {
          next.clear();
        } else {
          next.clear();
          next.add(id);
        }
      } else if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      if (!isControlled) {
        setUncontrolledSelected(next);
      }
      onSelectionChange?.(next);
    },
    [currentSelected, disabledSet, isControlled, onSelectionChange, selectionMode],
  );

  const onSortColumn = useCallback(
    (column: TableKey) => {
      const nextDirection: TableSortDirection =
        sortDescriptor?.column === column && sortDescriptor.direction === "ascending"
          ? "descending"
          : "ascending";
      onSortChange?.({ column, direction: nextDirection });
    },
    [onSortChange, sortDescriptor],
  );

  const contextValue = useMemo(
    () => ({
      selectionMode,
      selectedKeys: currentSelected,
      disabledKeys: disabledSet,
      onRowToggle,
      sortDescriptor,
      onSortColumn,
      isStriped,
    }),
    [
      selectionMode,
      currentSelected,
      disabledSet,
      onRowToggle,
      sortDescriptor,
      onSortColumn,
      isStriped,
    ],
  );

  return (
    <TableContext.Provider value={contextValue}>
      <table
        ref={ref}
        data-slot="table-content"
        data-striped={isStriped ? "true" : undefined}
        className={cn(
          "nd-table__content",
          isStriped && "nd-table__content--striped",
          className,
        )}
        {...rest}
      >
        {children}
      </table>
    </TableContext.Provider>
  );
}

TableContent.displayName = "NextDesign.Table.Content";

function TableRoot({
  variant = "primary",
  removeWrapper = false,
  className,
  children,
  ref,
  ...rest
}: TableProps) {
  return (
    <div
      ref={ref}
      data-slot="table"
      data-variant={variant}
      data-remove-wrapper={removeWrapper ? "true" : undefined}
      className={cn(
        "nd-table",
        `nd-table--${variant}`,
        removeWrapper && "nd-table--plain",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

TableRoot.displayName = "NextDesign.Table";

export const Table = Object.assign(TableRoot, {
  ScrollContainer: TableScrollContainer,
  Content: TableContent,
  Header: TableHeader,
  Column: TableColumn,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
  Footer: TableFooter,
});

export {
  TableScrollContainer,
  TableContent,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  TableFooter,
};
