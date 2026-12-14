import { useState } from "react";
import {
  Badge,
  Card,
  Chip,
  ScrollShadow,
  type ScrollShadowOrientation,
  type ScrollShadowVisibility,
} from "@next-design/react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

const SAMPLE_PARAGRAPHS = [
  "Next Design System 以语义化 Design Tokens 为核心，确保企业级应用在不同页面层级与主题配置下保持高度一致的视觉节奏。",
  "滚动阴影（ScrollShadow）通过 CSS 渐变遮罩自动提示内容区域是否仍有可滚动的溢出内容，无需硬编码特定背景色即可无缝适配容器、画布与浮层。",
  "组件支持垂直与水平两种滚动方向，并内置 ResizeObserver 监听容器尺寸变化，自动更新顶部、底部、左侧或右侧的渐隐遮罩状态。",
  "当配合 hideScrollBar 属性使用时，可以在保持流畅滚轮与触控板滚动体验的同时隐藏原生滚动条，适合卡片列表、侧边导航与标签横条。",
  "你也可以通过 onVisibilityChange 回调实时监听当前边缘阴影状态（top / bottom / left / right / both / none），与自定义指示器联动。",
  "对于需要更柔和或更明显提示的场景，可通过 size（默认 40px）与 offset（触发阈值）精细调节遮罩宽度和出现时机。",
];

const HORIZONTAL_ITEMS = [
  "设计令牌 Tokens",
  "色彩体系 Color",
  "字体排版 Typography",
  "尺寸间距 Dimensions",
  "动效曲线 Motion",
  "图标规范 Icons",
  "按钮组件 Button",
  "表单校验 Form",
  "日期选择 DatePicker",
  "数据表格 Table",
  "浮层交互 Modal",
  "滚动阴影 ScrollShadow",
];

export function ScrollShadowShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgOrientation, setPgOrientation] = useState<ScrollShadowOrientation>("vertical");
  const [pgSize, setPgSize] = useState(48);
  const [pgHideScrollBar, setPgHideScrollBar] = useState(false);
  const [pgEnabled, setPgEnabled] = useState(true);
  const [liveVisibility, setLiveVisibility] = useState<ScrollShadowVisibility>("bottom");

  const resetPlayground = () => {
    setPgOrientation("vertical");
    setPgSize(48);
    setPgHideScrollBar(false);
    setPgEnabled(true);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ScrollShadow 滚动阴影</h2>
          <p className="docs-section-header__desc">
            当容器内容发生滚动溢出时，自动在边缘渲染渐变渐隐阴影，提示用户仍有更多可滚动内容。支持垂直/水平方向、隐藏滚动条与状态回调。
          </p>
        </div>
        <Badge tone="primary">Utilities</Badge>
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

          <div className="docs-playground__canvas" style={{ flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "var(--color-text-secondary)" }}>
              <span>当前阴影状态：</span>
              <Badge color="accent" variant="soft">{liveVisibility}</Badge>
            </div>

            {pgOrientation === "vertical" ? (
              <ScrollShadow
                key="vertical-pg"
                orientation="vertical"
                size={pgSize}
                hideScrollBar={pgHideScrollBar}
                isEnabled={pgEnabled}
                onVisibilityChange={setLiveVisibility}
                style={{
                  width: "100%",
                  maxWidth: "420px",
                  height: "220px",
                  padding: "12px 16px",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--color-border-secondary)",
                  backgroundColor: "var(--color-background-container)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px", lineHeight: "22px", color: "var(--color-text-secondary)" }}>
                  {SAMPLE_PARAGRAPHS.map((text, idx) => (
                    <p key={idx} style={{ margin: 0 }}>
                      {text}
                    </p>
                  ))}
                </div>
              </ScrollShadow>
            ) : (
              <ScrollShadow
                key="horizontal-pg"
                orientation="horizontal"
                size={pgSize}
                hideScrollBar={pgHideScrollBar}
                isEnabled={pgEnabled}
                onVisibilityChange={setLiveVisibility}
                style={{
                  width: "100%",
                  maxWidth: "420px",
                  padding: "16px 12px",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--color-border-secondary)",
                  backgroundColor: "var(--color-background-container)",
                }}
              >
                <div style={{ display: "inline-flex", gap: "10px", alignItems: "center" }}>
                  {HORIZONTAL_ITEMS.map((label) => (
                    <Chip key={label} variant="soft" color="accent">
                      {label}
                    </Chip>
                  ))}
                </div>
              </ScrollShadow>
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
                    {(["vertical", "horizontal"] as const).map((o) => (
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
                  <span className="docs-playground__prop-label">size ({pgSize}px)</span>
                  <input
                    type="range"
                    min={16}
                    max={96}
                    step={4}
                    value={pgSize}
                    onChange={(e) => setPgSize(Number(e.target.value))}
                    aria-label="调整阴影渐变宽度"
                  />
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">hideScrollBar</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换隐藏滚动条"
                    aria-checked={pgHideScrollBar}
                    className="docs-playground__switch"
                    onClick={() => setPgHideScrollBar((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isEnabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换启用阴影"
                    aria-checked={pgEnabled}
                    className="docs-playground__switch"
                    onClick={() => setPgEnabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 水平隐藏滚动条 */}
      <Card title="1. 水平滚动与隐藏滚动条" extra={<Badge>Horizontal &amp; Hidden Bar</Badge>}>
        <p className="docs-card-desc">
          设置 <code>orientation=&quot;horizontal&quot;</code> 与 <code>hideScrollBar</code>，适用于横向标签条或卡片流。
        </p>
        <div className="docs-demo-stage">
          <ScrollShadow
            orientation="horizontal"
            hideScrollBar
            size={48}
            style={{ width: "100%", maxWidth: "520px", padding: "8px 0" }}
          >
            <div style={{ display: "inline-flex", gap: "10px" }}>
              {HORIZONTAL_ITEMS.map((item) => (
                <Chip key={`h-${item}`} variant="secondary">
                  {item}
                </Chip>
              ))}
            </div>
          </ScrollShadow>
        </div>
      </Card>
    </div>
  );
}
