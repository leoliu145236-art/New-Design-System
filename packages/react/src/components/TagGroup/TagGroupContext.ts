import { createContext, useContext } from "react";

export type TagGroupKey = string | number;
export type TagGroupSelectionMode = "none" | "single" | "multiple";
export type TagGroupVariant = "default" | "surface";
export type TagGroupSize = "sm" | "md" | "lg";

export interface TagGroupContextValue {
  selectionMode: TagGroupSelectionMode;
  selectedKeys: Set<TagGroupKey>;
  disabledKeys: Set<TagGroupKey>;
  isDisabled: boolean;
  variant: TagGroupVariant;
  size: TagGroupSize;
  allowsRemoving: boolean;
  toggleTag: (id: TagGroupKey) => void;
  removeTag: (id: TagGroupKey) => void;
}

export const TagGroupContext = createContext<TagGroupContextValue | null>(null);

export function useTagGroupContext(): TagGroupContextValue | null {
  return useContext(TagGroupContext);
}
