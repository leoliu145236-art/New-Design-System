import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  type CardVariant,
  Input,
  Label,
  Link,
  Separator,
  type SeparatorOrientation,
  type SeparatorVariant,
  Surface,
  type SurfaceVariant,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  type ToolbarOrientation,
} from "@next-design/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bold,
  Copy,
  Italic,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Underline,
} from "lucide-react";

const CARD_VARIANTS: ReadonlyArray<CardVariant> = [
  "default",
  "secondary",
  "tertiary",
  "transparent",
];

const SEPARATOR_VARIANTS: ReadonlyArray<SeparatorVariant> = [
  "default",
  "secondary",
  "tertiary",
];

export function CardShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgVariant, setPgVariant] = useState<CardVariant>("default");
  const [pgShowHeader, setPgShowHeader] = useState(true);
  const [pgShowFooter, setPgShowFooter] = useState(true);
  const [pgShowDivider, setPgShowDivider] = useState(false);

  const resetPlayground = () => {
    setPgVariant("default");
    setPgShowHeader(true);
    setPgShowFooter(true);
    setPgShowDivider(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Card 卡片</h2>
          <p className="docs-section-header__desc">
            承载信息分组的标准表面容器，支持组合式子组件（<code>Card.Header</code> /{" "}
            <code>Card.Title</code> / <code>Card.Description</code> / <code>Card.Content</code>{" "}
            / <code>Card.Footer</code>）与 4 档视觉层级变体。
          </p>
        </div>
        <Badge tone="primary">Layout</Badge>
      </div>

      {/* Interactive Playground */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <div
          className={
            pgPanelOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgPanelOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgPanelOpen(true)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Card variant={pgVariant} style={{ width: "100%", maxWidth: "400px" }}>
              {pgShowHeader && (
                <Card.Header>
                  <Card.Title>企业级工作空间</Card.Title>
                  <Card.Description>
                    统一管理设计规范、组件资产与多团队发布流程。
                  </Card.Description>
                </Card.Header>
              )}
              {pgShowHeader && pgShowDivider && <Separator variant="secondary" />}
              <Card.Content>
                基于语义化 Design Tokens 构建，确保所有子模块在不同容器层级下保持一致的视觉对比度。
              </Card.Content>
              {pgShowFooter && pgShowDivider && <Separator variant="secondary" />}
              {pgShowFooter && (
                <Card.Footer style={{ justifyContent: "space-between" }}>
                  <Badge tone="success">已启用</Badge>
                  <Button size="sm" variant="primary">
                    进入配置
                  </Button>
                </Card.Footer>
              )}
            </Card>
          </div>

          {pgPanelOpen && (
            <div className="docs-playground__panel">
              <div className="docs-playground__panel-header">
                <button
                  type="button"
                  className="docs-playground__reset"
                  onClick={resetPlayground}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  重置
                </button>
                <button
                  type="button"
                  className="docs-playground__icon-btn"
                  aria-label="收起属性面板"
                  title="收起属性面板"
                  onClick={() => setPgPanelOpen(false)}
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {CARD_VARIANTS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        className={
                          pgVariant === v
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)" }}
                        onClick={() => setPgVariant(v)}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Card.Header</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Card.Header"
                    aria-checked={pgShowHeader}
                    className="docs-playground__switch"
                    onClick={() => setPgShowHeader((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Card.Footer</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Card.Footer"
                    aria-checked={pgShowFooter}
                    className="docs-playground__switch"
                    onClick={() => setPgShowFooter((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Separator</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换内部分隔线"
                    aria-checked={pgShowDivider}
                    className="docs-playground__switch"
                    onClick={() => setPgShowDivider((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 视觉层级变体 */}
      <Card title="1. 表面层级变体" extra={<Badge>4 Variants</Badge>}>
        <p className="docs-card-desc">
          提供 <code>default</code>、<code>secondary</code>、<code>tertiary</code> 与{" "}
          <code>transparent</code> 四种表面变体，适配主卡片、嵌套卡片与轻量分组场景。
        </p>
        <div className="docs-demo-stage">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              width: "100%",
            }}
          >
            {CARD_VARIANTS.map((v) => (
              <Card key={v} variant={v}>
                <Card.Header>
                  <Card.Title>{v}</Card.Title>
                  <Card.Description>variant=&quot;{v}&quot;</Card.Description>
                </Card.Header>
                <Card.Content>
                  使用对应语义化背景与边框 Token 表达不同信息层级。
                </Card.Content>
              </Card>
            ))}
          </div>
        </div>
      </Card>

      {/* 2. 水平布局 */}
      <Card title="2. 水平卡片布局" extra={<Badge>Horizontal</Badge>}>
        <p className="docs-card-desc">
          通过自定义 <code>style</code> 或布局类名可快速将卡片切换为横向图文或操作卡。
        </p>
        <div className="docs-demo-stage">
          <Card
            style={{
              width: "100%",
              maxWidth: "560px",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <Card.Header style={{ flex: 1 }}>
              <Card.Title>设计规范同步完成</Card.Title>
              <Card.Description>
                最新一版 99 个语义 Tokens 与组件样式已发布至工作区。
              </Card.Description>
            </Card.Header>
            <Card.Footer>
              <Link href="#tokens" onClick={(e) => e.preventDefault()}>
                查看变更
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </Card.Footer>
          </Card>
        </div>
      </Card>
    </div>
  );
}

export function SeparatorShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgOrientation, setPgOrientation] = useState<SeparatorOrientation>("horizontal");
  const [pgVariant, setPgVariant] = useState<SeparatorVariant>("default");
  const [pgDecorative, setPgDecorative] = useState(false);

  const resetPlayground = () => {
    setPgOrientation("horizontal");
    setPgVariant("default");
    setPgDecorative(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Separator 分隔线</h2>
          <p className="docs-section-header__desc">
            用于视觉或语义上分隔不同内容区块，支持水平/垂直方向、三档对比度变体与纯装饰模式（
            <code>isDecorative</code>）。
          </p>
        </div>
        <Badge tone="primary">Layout</Badge>
      </div>

      {/* Interactive Playground */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <div
          className={
            pgPanelOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgPanelOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgPanelOpen(true)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            {pgOrientation === "horizontal" ? (
              <div style={{ width: "100%", maxWidth: "360px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--color-text-primary)" }}>
                    Next Design System
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
                    企业级 Web 设计与组件工程规范
                  </div>
                </div>
                <Separator
                  orientation="horizontal"
                  variant={pgVariant}
                  isDecorative={pgDecorative}
                />
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "13px", color: "var(--color-text-secondary)" }}>
                  <span>设计基础</span>
                  <Separator orientation="vertical" variant={pgVariant} style={{ height: "14px" }} />
                  <span>组件库</span>
                  <Separator orientation="vertical" variant={pgVariant} style={{ height: "14px" }} />
                  <span>页面标准</span>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: "16px", height: "28px", fontSize: "14px", color: "var(--color-text-primary)" }}>
                <span>概览</span>
                <Separator
                  orientation="vertical"
                  variant={pgVariant}
                  isDecorative={pgDecorative}
                />
                <span>组件</span>
                <Separator
                  orientation="vertical"
                  variant={pgVariant}
                  isDecorative={pgDecorative}
                />
                <span>令牌</span>
              </div>
            )}
          </div>

          {pgPanelOpen && (
            <div className="docs-playground__panel">
              <div className="docs-playground__panel-header">
                <button
                  type="button"
                  className="docs-playground__reset"
                  onClick={resetPlayground}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  重置
                </button>
                <button
                  type="button"
                  className="docs-playground__icon-btn"
                  aria-label="收起属性面板"
                  title="收起属性面板"
                  onClick={() => setPgPanelOpen(false)}
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">orientation</span>
                  <div className="docs-playground__segmented docs-playground__segmented--2">
                    {(["horizontal", "vertical"] as const).map((o) => (
                      <button
                        key={o}
                        type="button"
                        className={
                          pgOrientation === o
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgOrientation(o)}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented docs-playground__segmented--3">
                    {SEPARATOR_VARIANTS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        className={
                          pgVariant === v
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgVariant(v)}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDecorative</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换纯装饰模式"
                    aria-checked={pgDecorative}
                    className="docs-playground__switch"
                    onClick={() => setPgDecorative((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 三档对比度变体 */}
      <Card title="1. 对比度变体" extra={<Badge>3 Variants</Badge>}>
        <p className="docs-card-desc">
          提供 <code>default</code>（常规边框）、<code>secondary</code>（次级边框）与{" "}
          <code>tertiary</code>（柔和分割线）三种对比度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "460px", gap: "18px" }}>
            {SEPARATOR_VARIANTS.map((v) => (
              <div key={v} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
                  variant=&quot;{v}&quot;
                </span>
                <Separator variant={v} />
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* 2. 垂直分隔线 */}
      <Card title="2. 垂直分隔线" extra={<Badge>Vertical</Badge>}>
        <p className="docs-card-desc">
          设置 <code>orientation=&quot;vertical&quot;</code> 可在导航栏、面包屑或工具条中分隔行内元素。
        </p>
        <div className="docs-demo-stage">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "16px",
              height: "24px",
              fontSize: "14px",
              color: "var(--color-text-primary)",
            }}
          >
            <span>文档</span>
            <Separator orientation="vertical" />
            <span>组件</span>
            <Separator orientation="vertical" />
            <span>更新日志</span>
            <Separator orientation="vertical" />
            <span>GitHub</span>
          </div>
        </div>
      </Card>
    </div>
  );
}

const SURFACE_VARIANTS: ReadonlyArray<SurfaceVariant> = [
  "default",
  "secondary",
  "tertiary",
  "transparent",
];

export function SurfaceShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgVariant, setPgVariant] = useState<SurfaceVariant>("default");

  const resetPlayground = () => {
    setPgVariant("default");
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Surface 表面</h2>
          <p className="docs-section-header__desc">
            轻量级结构表面容器，提供 <code>default</code>、<code>secondary</code>、
            <code>tertiary</code> 与 <code>transparent</code> 四档视觉背景层级，适合组合表单、嵌套面板与内容分区。
          </p>
        </div>
        <Badge tone="primary">Layout</Badge>
      </div>

      {/* Interactive Playground */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <div
          className={
            pgPanelOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgPanelOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgPanelOpen(true)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Surface
              variant={pgVariant}
              style={{
                width: "100%",
                maxWidth: "360px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                padding: "20px",
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: "15px", color: "var(--color-text-primary)" }}>
                  账单概览
                </div>
                <div style={{ fontSize: "12px", color: "var(--color-text-secondary)", marginTop: "2px" }}>
                  管理企业发票抬头与默认结算方式。
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <Label htmlFor="surface-demo-name">企业名称</Label>
                <Input id="surface-demo-name" placeholder="请输入企业全称" />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button size="sm" variant="primary">
                  保存设置
                </Button>
              </div>
            </Surface>
          </div>

          {pgPanelOpen && (
            <div className="docs-playground__panel">
              <div className="docs-playground__panel-header">
                <button
                  type="button"
                  className="docs-playground__reset"
                  onClick={resetPlayground}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  重置
                </button>
                <button
                  type="button"
                  className="docs-playground__icon-btn"
                  aria-label="收起属性面板"
                  title="收起属性面板"
                  onClick={() => setPgPanelOpen(false)}
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {SURFACE_VARIANTS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        className={
                          pgVariant === v
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)" }}
                        onClick={() => setPgVariant(v)}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 嵌套层级示例 */}
      <Card title="1. 层级对比与嵌套表面" extra={<Badge>Nested Hierarchy</Badge>}>
        <p className="docs-card-desc">
          不同 <code>variant</code> 可逐层嵌套使用，清晰区分外层面板、次级区块与内嵌内容。
        </p>
        <div className="docs-demo-stage">
          <Surface
            variant="default"
            style={{ width: "100%", maxWidth: "520px", display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <div style={{ fontWeight: 600, fontSize: "14px" }}>Default Surface（主容器）</div>
            <Surface
              variant="secondary"
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <div style={{ fontWeight: 500, fontSize: "13px", color: "var(--color-text-secondary)" }}>
                Secondary Surface（次级分组）
              </div>
              <Surface variant="tertiary">
                <div style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
                  Tertiary Surface（深一层级高亮区块）
                </div>
              </Surface>
            </Surface>
          </Surface>
        </div>
      </Card>
    </div>
  );
}

export function ToolbarShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgOrientation, setPgOrientation] = useState<ToolbarOrientation>("horizontal");
  const [pgAttached, setPgAttached] = useState(true);

  const resetPlayground = () => {
    setPgOrientation("horizontal");
    setPgAttached(true);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Toolbar 工具栏</h2>
          <p className="docs-section-header__desc">
            用于组织按钮、切换按钮组与分隔线的操作栏容器，支持水平/垂直方向、<code>isAttached</code>{" "}
            表面容器模式以及方向键焦点导航。
          </p>
        </div>
        <Badge tone="primary">Layout</Badge>
      </div>

      {/* Interactive Playground */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <div
          className={
            pgPanelOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgPanelOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgPanelOpen(true)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Toolbar
              orientation={pgOrientation}
              isAttached={pgAttached}
              aria-label="富文本编辑工具栏"
            >
              <ToggleButtonGroup selectionMode="multiple" defaultSelectedKeys={["bold"]}>
                <ToggleButton id="bold" isIconOnly size="sm" aria-label="加粗">
                  <Bold size={15} aria-hidden="true" />
                </ToggleButton>
                <ToggleButton id="italic" isIconOnly size="sm" aria-label="斜体">
                  <Italic size={15} aria-hidden="true" />
                </ToggleButton>
                <ToggleButton id="underline" isIconOnly size="sm" aria-label="下划线">
                  <Underline size={15} aria-hidden="true" />
                </ToggleButton>
              </ToggleButtonGroup>

              <Separator
                orientation={pgOrientation === "horizontal" ? "vertical" : "horizontal"}
                variant="secondary"
              />

              <ToggleButtonGroup selectionMode="single" defaultSelectedKeys={["left"]}>
                <ToggleButton id="left" isIconOnly size="sm" aria-label="左对齐">
                  <AlignLeft size={15} aria-hidden="true" />
                </ToggleButton>
                <ToggleButton id="center" isIconOnly size="sm" aria-label="居中对齐">
                  <AlignCenter size={15} aria-hidden="true" />
                </ToggleButton>
                <ToggleButton id="right" isIconOnly size="sm" aria-label="右对齐">
                  <AlignRight size={15} aria-hidden="true" />
                </ToggleButton>
              </ToggleButtonGroup>

              <Separator
                orientation={pgOrientation === "horizontal" ? "vertical" : "horizontal"}
                variant="secondary"
              />

              <Button size="sm" variant="ghost" aria-label="复制">
                <Copy size={14} aria-hidden="true" />
                复制
              </Button>
              <Button size="sm" variant="danger" aria-label="删除">
                <Trash2 size={14} aria-hidden="true" />
                删除
              </Button>
            </Toolbar>
          </div>

          {pgPanelOpen && (
            <div className="docs-playground__panel">
              <div className="docs-playground__panel-header">
                <button
                  type="button"
                  className="docs-playground__reset"
                  onClick={resetPlayground}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  重置
                </button>
                <button
                  type="button"
                  className="docs-playground__icon-btn"
                  aria-label="收起属性面板"
                  title="收起属性面板"
                  onClick={() => setPgPanelOpen(false)}
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">orientation</span>
                  <div className="docs-playground__segmented docs-playground__segmented--2">
                    {(["horizontal", "vertical"] as const).map((o) => (
                      <button
                        key={o}
                        type="button"
                        className={
                          pgOrientation === o
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgOrientation(o)}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isAttached</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换附着表面容器"
                    aria-checked={pgAttached}
                    className="docs-playground__switch"
                    onClick={() => setPgAttached((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 附着模式与默认模式对比 */}
      <Card title="1. 附着模式与无容器模式" extra={<Badge>Attached vs Plain</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isAttached</code> 控制是否为工具栏提供带圆角与阴影的浮动表面容器。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ alignItems: "flex-start", gap: "16px" }}>
            <Toolbar isAttached aria-label="浮动工具栏">
              <Button size="sm" variant="primary">
                发布
              </Button>
              <Button size="sm" variant="secondary">
                预览
              </Button>
              <Separator orientation="vertical" variant="secondary" />
              <Button size="sm" variant="ghost">
                导出 JSON
              </Button>
            </Toolbar>

            <Toolbar aria-label="轻量工具栏">
              <Button size="sm" variant="secondary">
                批量启用
              </Button>
              <Button size="sm" variant="secondary">
                批量停用
              </Button>
              <Separator orientation="vertical" variant="secondary" />
              <Button size="sm" variant="danger">
                删除所选
              </Button>
            </Toolbar>
          </div>
        </div>
      </Card>
    </div>
  );
}
