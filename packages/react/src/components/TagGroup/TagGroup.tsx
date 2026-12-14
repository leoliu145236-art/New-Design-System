import {
  Children,
  useCallback,
  useMemo,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  TagGroupContext,
  useTagGroupContext,
  type TagGroupKey,
  type TagGroupSelectionMode,
  type TagGroupSize,
  type TagGroupVariant,
} from "./TagGroupContext";
import "./TagGroup.css";

export type {
  TagGroupKey,
  TagGroupSelectionMode,
  TagGroupSize,
  TagGroupVariant,
} from "./TagGroupContext";

export interface TagGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Selection mode: `"none"` (default), `"single"`, or `"multiple"`. */
  selectionMode?: TagGroupSelectionMode;
  /** Controlled selected tag IDs. */
  selectedKeys?: Iterable<TagGroupKey>;
  /** Initial selected tag IDs (uncontrolled). */
  defaultSelectedKeys?: Iterable<TagGroupKey>;
  /** Callback fired when tag selection changes. */
  onSelectionChange?: (keys: Set<TagGroupKey>) => void;
  /** Callback fired when a tag's remove button is clicked. Providing this enables remove buttons. */
  onRemove?: (keys: Set<TagGroupKey>) => void;
  /** Disables specific tags by ID. */
  disabledKeys?: Iterable<TagGroupKey>;
  /** Disables the entire tag group. */
  isDisabled?: boolean;
  /** Visual variant: `"default"` (soft fill) or `"surface"` (bordered white). */
  variant?: TagGroupVariant;
  /** Tag size scale: `"sm"`, `"md"` (default), or `"lg"`. */
  size?: TagGroupSize;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TagGroupListProps extends HTMLAttributes<HTMLDivElement> {
  /** Fallback view rendered when the tag list is empty. */
  renderEmptyState?: () => ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, "id"> {
  /** Unique identifier for selection and removal. */
  id: TagGroupKey;
  /** Disables this individual tag. */
  isDisabled?: boolean;
  /** Optional leading icon/element (14–16px). */
  startContent?: ReactNode;
  children?: ReactNode;
  ref?: Ref<HTMLSpanElement>;
}

function RemoveIconSvg() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M3 3L9 9M9 3L3 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TagGroupList({
  renderEmptyState,
  className,
  children,
  ref,
  ...rest
}: TagGroupListProps) {
  const count = Children.count(children);
  if (count === 0 && renderEmptyState) {
    return (
      <div
        ref={ref}
        data-slot="tag-group-empty"
        className={cn("nd-tag-group__empty", className)}
        {...rest}
      >
        {renderEmptyState()}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      role="list"
      data-slot="tag-group-list"
      className={cn("nd-tag-group__list", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

TagGroupList.displayName = "NextDesign.TagGroup.List";

function TagItem({
  id,
  isDisabled = false,
  startContent,
  className,
  children,
  onClick,
  onKeyDown,
  ref,
  ...rest
}: TagProps) {
  const ctx = useTagGroupContext();
  const isSelectable = Boolean(ctx && ctx.selectionMode !== "none");
  const isSelected = ctx?.selectedKeys.has(id) ?? false;
  const resolvedDisabled = Boolean(
    isDisabled || ctx?.isDisabled || ctx?.disabledKeys.has(id),
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    onKeyDown?.(event);
    if (resolvedDisabled || !ctx) return;
    if (isSelectable && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      ctx.toggleTag(id);
    } else if (
      ctx.allowsRemoving &&
      (event.key === "Backspace" || event.key === "Delete")
    ) {
      event.preventDefault();
      ctx.removeTag(id);
    }
  };

  return (
    <span
      ref={ref}
      role="listitem"
      tabIndex={!resolvedDisabled && (isSelectable || ctx?.allowsRemoving) ? 0 : undefined}
      aria-selected={isSelectable ? isSelected : undefined}
      aria-disabled={resolvedDisabled || undefined}
      data-slot="tag"
      data-selectable={isSelectable ? "true" : undefined}
      data-selected={isSelected ? "true" : undefined}
      data-disabled={resolvedDisabled ? "true" : undefined}
      className={cn("nd-tag", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!resolvedDisabled && isSelectable && !e.defaultPrevented) {
          ctx?.toggleTag(id);
        }
      }}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {startContent && <span className="nd-tag__start">{startContent}</span>}
      <span>{children}</span>
      {ctx?.allowsRemoving && (
        <button
          type="button"
          className="nd-tag__remove"
          aria-label="移除标签"
          disabled={resolvedDisabled}
          onClick={(e) => {
            e.stopPropagation();
            if (!resolvedDisabled) {
              ctx.removeTag(id);
            }
          }}
        >
          <RemoveIconSvg />
        </button>
      )}
    </span>
  );
}

TagItem.displayName = "NextDesign.TagGroup.Item";

function TagGroupRoot({
  selectionMode = "none",
  selectedKeys: controlledSelected,
  defaultSelectedKeys,
  onSelectionChange,
  onRemove,
  disabledKeys,
  isDisabled = false,
  variant = "default",
  size = "md",
  className,
  children,
  ref,
  ...rest
}: TagGroupProps) {
  const isControlled = controlledSelected !== undefined;
  const [uncontrolledSelected, setUncontrolledSelected] = useState<Set<TagGroupKey>>(
    () => new Set(defaultSelectedKeys ?? []),
  );

  const currentSelected = useMemo(
    () => (isControlled ? new Set(controlledSelected) : uncontrolledSelected),
    [controlledSelected, isControlled, uncontrolledSelected],
  );
  const disabledSet = useMemo(() => new Set(disabledKeys ?? []), [disabledKeys]);

  const toggleTag = useCallback(
    (id: TagGroupKey) => {
      if (isDisabled || disabledSet.has(id) || selectionMode === "none") return;
      const next = new Set(currentSelected);
      if (selectionMode === "single") {
        if (next.has(id)) {
          next.delete(id);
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
    [currentSelected, disabledSet, isControlled, isDisabled, onSelectionChange, selectionMode],
  );

  const removeTag = useCallback(
    (id: TagGroupKey) => {
      if (isDisabled || disabledSet.has(id)) return;
      onRemove?.(new Set([id]));
    },
    [disabledSet, isDisabled, onRemove],
  );

  const contextValue = useMemo(
    () => ({
      selectionMode,
      selectedKeys: currentSelected,
      disabledKeys: disabledSet,
      isDisabled,
      variant,
      size,
      allowsRemoving: Boolean(onRemove),
      toggleTag,
      removeTag,
    }),
    [
      currentSelected,
      disabledSet,
      isDisabled,
      onRemove,
      removeTag,
      selectionMode,
      size,
      toggleTag,
      variant,
    ],
  );

  return (
    <TagGroupContext.Provider value={contextValue}>
      <div
        ref={ref}
        data-slot="tag-group"
        data-variant={variant}
        data-size={size}
        data-disabled={isDisabled ? "true" : undefined}
        className={cn(
          "nd-tag-group",
          `nd-tag-group--${variant}`,
          `nd-tag-group--${size}`,
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </TagGroupContext.Provider>
  );
}

TagGroupRoot.displayName = "NextDesign.TagGroup";

/**
 * Compound TagGroup component following HeroUI v3 anatomy
 * (TagGroup, TagGroup.List, TagGroup.Item / Tag).
 */
export const TagGroup = Object.assign(TagGroupRoot, {
  List: TagGroupList,
  Item: TagItem,
});

export { TagGroupList, TagItem as Tag };
