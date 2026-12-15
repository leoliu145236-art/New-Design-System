import { useEffect, useMemo, useRef, useState } from "react";
import { Chip, SearchField } from "@next-design/react";
import {
  BODY_SCALE_TOKENS,
  COLOR_GROUPS,
  CONTROL_HEIGHT_TOKENS,
  FONT_FAMILY_TOKENS,
  FONT_WEIGHT_TOKENS,
  HEADING_SCALE_TOKENS,
  MOTION_DURATION_TOKENS,
  MOTION_EASING_TOKENS,
  OPACITY_TOKENS,
  RADIUS_TOKENS,
  SHADOW_TOKENS,
  SPACING_TOKENS,
} from "../data/tokensData";
import type { PatternTemplateId } from "../showcases/PatternsShowcases";

export interface GlobalSearchComponentEntry {
  id: string;
  label: string;
  category: string;
}

export interface GlobalSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  components: ReadonlyArray<GlobalSearchComponentEntry>;
  onSelectComponent: (componentId: string) => void;
  onSelectFoundation: (
    foundationId: "colors" | "typography" | "dimensions" | "motion" | "icons" | "patterns",
    tokenQuery?: string,
  ) => void;
  onOpenPattern: (patternId: PatternTemplateId) => void;
}

type SearchResultItem =
  | {
      key: string;
      kind: "component";
      title: string;
      subtitle: string;
      badge: string;
      componentId: string;
    }
  | {
      key: string;
      kind: "pattern";
      title: string;
      subtitle: string;
      badge: string;
      patternId: PatternTemplateId;
    }
  | {
      key: string;
      kind: "token";
      title: string;
      subtitle: string;
      badge: string;
      token: string;
      value: string;
      swatch?: string;
      foundationId: "colors" | "typography" | "dimensions" | "motion";
    };

const PATTERN_ENTRIES: ReadonlyArray<{
  id: PatternTemplateId;
  title: string;
  subtitle: string;
}> = [
  { id: "dashboard", title: "运营总览工作台", subtitle: "DashboardPage · 4 列 KPI + 5:3 趋势与配额" },
  { id: "list", title: "标准查询列表页", subtitle: "ListPage · 32px 筛选栏 + 次级表格 + 抽屉 + 删除确认" },
  { id: "form", title: "标准表单编辑页", subtitle: "FormPage · 卡片列表切换 + 单卡片分区表单" },
  { id: "detail", title: "实体详情页", subtitle: "DetailPage · 4 列指标 + 6:2 标签页与右侧元数据栏" },
  { id: "settings", title: "工作空间设置中心", subtitle: "SettingsPage · 水平 Tabs + 配额/令牌/成员管理" },
  { id: "ai-cluster", title: "AI 算力集群监控与配额", subtitle: "AI Acceptance · GPU 节点监控与配额审批" },
  { id: "iot-recharge", title: "物联网流量充值", subtitle: "IoT Business · 设备流量查询与套餐订购" },
];

export function GlobalSearch({
  query,
  onQueryChange,
  components,
  onSelectComponent,
  onSelectFoundation,
  onOpenPattern,
}: GlobalSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const allTokens = useMemo<SearchResultItem[]>(() => {
    const list: SearchResultItem[] = [];

    for (const group of COLOR_GROUPS) {
      for (const item of group.items) {
        list.push({
          key: `tok-${item.token}`,
          kind: "token",
          title: item.token,
          subtitle: `${group.title} · ${item.name}`,
          badge: "Color",
          token: item.token,
          value: item.value,
          swatch: item.value,
          foundationId: "colors",
        });
      }
    }

    for (const item of FONT_FAMILY_TOKENS) {
      list.push({
        key: `tok-${item.token}`,
        kind: "token",
        title: item.token,
        subtitle: `字体族 · ${item.name}`,
        badge: "Font",
        token: item.token,
        value: item.value,
        foundationId: "typography",
      });
    }
    for (const item of FONT_WEIGHT_TOKENS) {
      list.push({
        key: `tok-${item.token}`,
        kind: "token",
        title: item.token,
        subtitle: `字重 · ${item.name}`,
        badge: "Font",
        token: item.token,
        value: item.value,
        foundationId: "typography",
      });
    }
    for (const item of [...HEADING_SCALE_TOKENS, ...BODY_SCALE_TOKENS]) {
      list.push({
        key: `tok-${item.sizeToken}`,
        kind: "token",
        title: item.sizeToken,
        subtitle: `字号 · ${item.name} (${item.sizeValue} / ${item.lineHeightValue})`,
        badge: "Type",
        token: item.sizeToken,
        value: item.sizeValue,
        foundationId: "typography",
      });
    }

    for (const item of RADIUS_TOKENS) {
      list.push({
        key: `tok-${item.token}`,
        kind: "token",
        title: item.token,
        subtitle: `圆角 · ${item.name}`,
        badge: "Radius",
        token: item.token,
        value: item.value,
        foundationId: "dimensions",
      });
    }
    for (const item of SPACING_TOKENS) {
      list.push({
        key: `tok-${item.token}`,
        kind: "token",
        title: item.token,
        subtitle: `间距 · ${item.name}`,
        badge: "Spacing",
        token: item.token,
        value: item.value,
        foundationId: "dimensions",
      });
    }
    for (const item of CONTROL_HEIGHT_TOKENS) {
      list.push({
        key: `tok-${item.token}`,
        kind: "token",
        title: item.token,
        subtitle: `控件高度 · ${item.name}`,
        badge: "Height",
        token: item.token,
        value: item.value,
        foundationId: "dimensions",
      });
    }

    for (const item of [...SHADOW_TOKENS, ...MOTION_DURATION_TOKENS, ...MOTION_EASING_TOKENS, ...OPACITY_TOKENS]) {
      list.push({
        key: `tok-${item.token}`,
        kind: "token",
        title: item.token,
        subtitle: `${item.name} · ${item.desc}`,
        badge: "Motion",
        token: item.token,
        value: item.value,
        foundationId: "motion",
      });
    }

    return list;
  }, []);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...components.slice(0, 5).map<SearchResultItem>((c) => ({
          key: `comp-${c.id}`,
          kind: "component",
          title: c.label,
          subtitle: `组件 · ${c.category}`,
          badge: "组件",
          componentId: c.id,
        })),
        ...PATTERN_ENTRIES.slice(0, 3).map<SearchResultItem>((p) => ({
          key: `pat-${p.id}`,
          kind: "pattern",
          title: p.title,
          subtitle: p.subtitle,
          badge: "页面模板",
          patternId: p.id,
        })),
      ];
    }

    const matchedComponents = components
      .filter(
        (c) =>
          c.label.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q),
      )
      .slice(0, 8)
      .map<SearchResultItem>((c) => ({
        key: `comp-${c.id}`,
        kind: "component",
        title: c.label,
        subtitle: `组件 · ${c.category}`,
        badge: "组件",
        componentId: c.id,
      }));

    const matchedPatterns = PATTERN_ENTRIES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q),
    )
      .slice(0, 4)
      .map<SearchResultItem>((p) => ({
        key: `pat-${p.id}`,
        kind: "pattern",
        title: p.title,
        subtitle: p.subtitle,
        badge: "页面模板",
        patternId: p.id,
      }));

    const matchedTokens = allTokens
      .filter((t) => {
        if (t.kind !== "token") return false;
        return (
          t.token.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q) ||
          t.value.toLowerCase().includes(q)
        );
      })
      .slice(0, 8);

    return [...matchedComponents, ...matchedPatterns, ...matchedTokens];
  }, [allTokens, components, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const input = containerRef.current?.querySelector("input");
        input?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleSelectItem = (item: SearchResultItem) => {
    setIsOpen(false);
    if (item.kind === "component") {
      onSelectComponent(item.componentId);
      onQueryChange("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (item.kind === "pattern") {
      onOpenPattern(item.patternId);
      onQueryChange("");
      return;
    }
    onSelectFoundation(item.foundationId, item.token);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`var(${item.token})`).catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", width: "260px" }}
      onKeyDown={(e) => {
        if (!isOpen) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIndex((prev) =>
            results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
          );
        } else if (e.key === "Enter" && results[activeIndex]) {
          e.preventDefault();
          handleSelectItem(results[activeIndex]);
        } else if (e.key === "Escape") {
          setIsOpen(false);
        }
      }}
    >
      <SearchField
        size="sm"
        value={query}
        onChange={(val) => {
          onQueryChange(val);
          setIsOpen(true);
        }}
        aria-label="全局搜索组件、页面模板与 Token"
        style={{ width: "100%" }}
      >
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input
            placeholder="搜索组件、Token... (Ctrl+K)"
            onFocus={() => setIsOpen(true)}
          />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>

      {isOpen && (
        <div
          role="listbox"
          aria-label="全局搜索结果"
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            right: 0,
            width: "380px",
            maxHeight: "420px",
            overflowY: "auto",
            backgroundColor: "var(--color-background-elevated)",
            border: "1px solid var(--color-border-secondary)",
            borderRadius: "var(--radius-xl)",
            boxShadow: "var(--shadow-lg)",
            padding: "6px",
            zIndex: 60,
          }}
        >
          {results.length === 0 ? (
            <div
              style={{
                padding: "20px 12px",
                textAlign: "center",
                fontSize: "13px",
                color: "var(--color-text-tertiary)",
              }}
            >
              未找到匹配的组件、模板或 Token
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelectItem(item)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      width: "100%",
                      padding: "8px 10px",
                      border: "none",
                      borderRadius: "var(--radius-lg)",
                      backgroundColor: isActive ? "var(--color-fill-tertiary)" : "transparent",
                      textAlign: "left",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0, flex: 1 }}>
                      {item.kind === "token" && item.swatch && (
                        <span
                          aria-hidden="true"
                          style={{
                            width: "16px",
                            height: "16px",
                            borderRadius: "var(--radius-sm)",
                            backgroundColor: item.swatch,
                            border: "1px solid var(--color-border-secondary)",
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 500,
                            color: "var(--color-text-primary)",
                            fontFamily: item.kind === "token" ? "var(--font-family-mono)" : "inherit",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.title}
                        </div>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "var(--color-text-tertiary)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {item.subtitle}
                          {item.kind === "token" ? ` · ${item.value}` : ""}
                        </div>
                      </div>
                    </div>
                    <Chip
                      size="sm"
                      color={
                        item.kind === "component"
                          ? "accent"
                          : item.kind === "pattern"
                            ? "success"
                            : "default"
                      }
                      variant="soft"
                    >
                      {item.badge}
                    </Chip>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
