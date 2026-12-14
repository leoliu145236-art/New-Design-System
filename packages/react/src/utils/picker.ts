import { Children, isValidElement, type ReactNode } from "react";
import type { ListBoxKey } from "../components/ListBox/ListBoxContext";

export interface ExtractedPickerItem {
  id: ListBoxKey;
  textValue: string;
}

export function extractNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).filter(Boolean).join(" ").trim();
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return "";
}

/**
 * Recursively scans a React children tree for ListBox.Item elements
 * (identified by having an `id` prop alongside `textValue` or displayName)
 * and builds a map of `id -> textValue` even when a Popover is closed.
 */
export function extractPickerItems(children: ReactNode): Map<ListBoxKey, string> {
  const map = new Map<ListBoxKey, string>();

  const walk = (node: ReactNode) => {
    Children.forEach(node, (child) => {
      if (!isValidElement<{ id?: ListBoxKey; textValue?: string; children?: ReactNode }>(child)) {
        return;
      }

      const displayName =
        typeof child.type === "function" || typeof child.type === "object"
          ? (child.type as { displayName?: string }).displayName
          : undefined;

      if (
        displayName === "NextDesign.ListBox.Item" &&
        child.props.id !== undefined
      ) {
        const label =
          child.props.textValue ??
          extractNodeText(child.props.children) ??
          String(child.props.id);
        map.set(child.props.id, label || String(child.props.id));
        return;
      }

      if (child.props.children !== undefined) {
        walk(child.props.children);
      }
    });
  };

  walk(children);
  return map;
}
