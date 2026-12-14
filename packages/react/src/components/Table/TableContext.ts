import { createContext, useContext } from "react";

export type TableKey = string | number;
export type TableVariant = "primary" | "secondary";
export type TableSelectionMode = "none" | "single" | "multiple";
export type TableSortDirection = "ascending" | "descending";
export type TableAlign = "left" | "center" | "right";

export interface TableSortDescriptor {
  column: TableKey;
  direction: TableSortDirection;
}

export interface TableContextValue {
  selectionMode: TableSelectionMode;
  selectedKeys: Set<TableKey>;
  disabledKeys: Set<TableKey>;
  onRowToggle: (id: TableKey) => void;
  sortDescriptor?: TableSortDescriptor;
  onSortColumn: (column: TableKey) => void;
  isStriped: boolean;
}

export const TableContext = createContext<TableContextValue | null>(null);

export function useTableContext(): TableContextValue {
  return (
    useContext(TableContext) ?? {
      selectionMode: "none",
      selectedKeys: new Set(),
      disabledKeys: new Set(),
      onRowToggle: () => {},
      onSortColumn: () => {},
      isStriped: false,
    }
  );
}
