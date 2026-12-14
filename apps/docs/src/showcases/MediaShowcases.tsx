import { useState } from "react";
import {
  Avatar,
  type AvatarColor,
  AvatarGroup,
  type AvatarGroupOverlap,
  type AvatarSize,
  type AvatarVariant,
  Badge,
  Card,
} from "@next-design/react";
import { RotateCcw, SlidersHorizontal, User } from "lucide-react";

const AVATAR_COLORS: ReadonlyArray<AvatarColor> = [
  "default",
  "accent",
  "success",
  "warning",
  "danger",
];

function makePortraitSvg(
  bg: string,
  shirt: string,
  skin: string,
  hair: string,
  hairStyle: "bob" | "short" | "bun" | "wave" | "parted" | "curly",
): string {
  const hairBack =
    hairStyle === "bob"
      ? `<path d="M26 42c0-14 10-24 22-24s22 10 22 24v16H26V42z" fill="${hair}"/>`
      : hairStyle === "bun"
        ? `<circle cx="48" cy="18" r="10" fill="${hair}"/><path d="M28 42c0-13 9-22 20-22s20 9 20 22v10H28V42z" fill="${hair}"/>`
        : hairStyle === "wave"
          ? `<path d="M24 44c0-15 11-26 24-26s24 11 24 26v20H24V44z" fill="${hair}"/>`
          : "";

  const hairFront =
    hairStyle === "short"
      ? `<path d="M31 39c1-12 8-19 17-19s16 7 17 19c-4-5-10-7-17-7s-13 2-17 7z" fill="${hair}"/>`
      : hairStyle === "parted"
        ? `<path d="M30 40c1-13 9-20 18-20s17 7 18 20c-6-7-13-9-22-7-5 1-10 3-14 7z" fill="${hair}"/>`
        : hairStyle === "curly"
          ? `<circle cx="34" cy="30" r="8" fill="${hair}"/><circle cx="43" cy="24" r="9" fill="${hair}"/><circle cx="54" cy="24" r="9" fill="${hair}"/><circle cx="62" cy="30" r="8" fill="${hair}"/>`
          : `<path d="M31 38c2-10 9-16 17-16s15 6 17 16c-5-4-11-6-17-6s-12 2-17 6z" fill="${hair}"/>`;

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">`,
    `<rect width="96" height="96" fill="${bg}"/>`,
    hairBack,
    `<path d="M20 96c2-18 13-29 28-29s26 11 28 29H20z" fill="${shirt}"/>`,
    `<rect x="42" y="56" width="12" height="14" rx="6" fill="${skin}"/>`,
    `<circle cx="48" cy="42" r="17" fill="${skin}"/>`,
    hairFront,
    `<circle cx="42" cy="43" r="1.8" fill="#1F2937"/>`,
    `<circle cx="54" cy="43" r="1.8" fill="#1F2937"/>`,
    `<path d="M44 50c2.2 2 5.8 2 8 0" stroke="#9A3412" stroke-width="1.8" stroke-linecap="round" fill="none"/>`,
    `</svg>`,
  ].join("");

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const SAMPLE_AVATARS = [
  { name: "林语微", initials: "LW", src: makePortraitSvg("#DBEAFE", "#2563EB", "#FCD5B5", "#1E293B", "bob") },
  { name: "陈子昂", initials: "CZ", src: makePortraitSvg("#DCFCE7", "#16A34A", "#F5CBA7", "#27272A", "short") },
  { name: "周明远", initials: "ZM", src: makePortraitSvg("#FEF3C7", "#D97706", "#F3C69F", "#451A03", "parted") },
  { name: "苏清禾", initials: "SQ", src: makePortraitSvg("#FFE4E6", "#E11D48", "#FDE0C6", "#3B0764", "bun") },
  { name: "顾怀川", initials: "GH", src: makePortraitSvg("#E0E7FF", "#4F46E5", "#E8B892", "#18181B", "curly") },
  { name: "许知行", initials: "XZ", src: makePortraitSvg("#F1F5F9", "#334155", "#FAD7B8", "#3F3F46", "wave") },
];

export function AvatarShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgSize, setPgSize] = useState<AvatarSize>("md");
  const [pgColor, setPgColor] = useState<AvatarColor>("accent");
  const [pgVariant, setPgVariant] = useState<AvatarVariant>("default");
  const [pgUseImage, setPgUseImage] = useState(false);

  const resetPlayground = () => {
    setPgSize("md");
    setPgColor("accent");
    setPgVariant("default");
    setPgUseImage(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Avatar 头像</h2>
          <p className="docs-section-header__desc">
            用于展示用户、团队或实体的视觉标识，采用组合式结构（<code>Avatar.Image</code> /{" "}
            <code>Avatar.Fallback</code>），图片加载失败时自动回退至首字母或默认图标。
          </p>
        </div>
        <Badge tone="primary">Media</Badge>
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
            <Avatar size={pgSize} color={pgColor} variant={pgVariant}>
              {pgUseImage && (
                <Avatar.Image src={SAMPLE_AVATARS[0].src} alt={SAMPLE_AVATARS[0].name} />
              )}
              <Avatar.Fallback>LW</Avatar.Fallback>
            </Avatar>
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
                  <span className="docs-playground__prop-label">size</span>
                  <div className="docs-playground__segmented docs-playground__segmented--3">
                    {(["sm", "md", "lg"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={
                          pgSize === s
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgSize(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented docs-playground__segmented--2">
                    {(["default", "soft"] as const).map((v) => (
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

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">color</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {AVATAR_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={
                          pgColor === c
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)" }}
                        onClick={() => setPgColor(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Avatar.Image</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换图片头像"
                    aria-checked={pgUseImage}
                    className="docs-playground__switch"
                    onClick={() => setPgUseImage((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 尺寸与回退 */}
      <Card title="1. 尺寸与回退方式" extra={<Badge>Sizes &amp; Fallback</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>（32px）、<code>md</code>（40px）、<code>lg</code>（48px）三档尺寸，支持图片、文字缩写、自定义图标与默认占位图标。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
            <Avatar size="sm">
              <Avatar.Image src={SAMPLE_AVATARS[0].src} alt="林语微" />
              <Avatar.Fallback>LW</Avatar.Fallback>
            </Avatar>
            <Avatar size="md">
              <Avatar.Image src={SAMPLE_AVATARS[1].src} alt="陈子昂" />
              <Avatar.Fallback>CZ</Avatar.Fallback>
            </Avatar>
            <Avatar size="lg">
              <Avatar.Image src={SAMPLE_AVATARS[2].src} alt="周明远" />
              <Avatar.Fallback>ZM</Avatar.Fallback>
            </Avatar>
            <Avatar size="md" color="accent" variant="soft">
              <Avatar.Fallback>
                <User size={18} aria-hidden="true" />
              </Avatar.Fallback>
            </Avatar>
            <Avatar size="md">
              <Avatar.Fallback />
            </Avatar>
          </div>
        </div>
      </Card>

      {/* 2. 语义色彩与变体 */}
      <Card title="2. 语义色彩与变体" extra={<Badge>Colors &amp; Variants</Badge>}>
        <p className="docs-card-desc">
          提供 <code>default</code>（实色）与 <code>soft</code>（柔和浅底）两种变体，适配五种语义色。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ gap: "16px", alignItems: "center" }}>
            <div className="docs-row" style={{ gap: "12px", flexWrap: "wrap" }}>
              {AVATAR_COLORS.map((c) => (
                <Avatar key={`solid-${c}`} color={c} variant="default">
                  <Avatar.Fallback>{c.slice(0, 2).toUpperCase()}</Avatar.Fallback>
                </Avatar>
              ))}
            </div>
            <div className="docs-row" style={{ gap: "12px", flexWrap: "wrap" }}>
              {AVATAR_COLORS.map((c) => (
                <Avatar key={`soft-${c}`} color={c} variant="soft">
                  <Avatar.Fallback>{c.slice(0, 2).toUpperCase()}</Avatar.Fallback>
                </Avatar>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function AvatarGroupShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgSize, setPgSize] = useState<AvatarSize>("md");
  const [pgMax, setPgMax] = useState(4);
  const [pgIsGrid, setPgIsGrid] = useState(false);
  const [pgOverlap, setPgOverlap] = useState<AvatarGroupOverlap>("ring");

  const resetPlayground = () => {
    setPgSize("md");
    setPgMax(4);
    setPgIsGrid(false);
    setPgOverlap("ring");
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">AvatarGroup 头像组</h2>
          <p className="docs-section-header__desc">
            用于以叠放或网格形式展示协作者列表，自动通过上下文同步子头像尺寸与样式，并支持{" "}
            <code>max</code> 截断计数与自定义 <code>AvatarGroup.Count</code>。
          </p>
        </div>
        <Badge tone="primary">Media</Badge>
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
            <AvatarGroup
              size={pgSize}
              max={pgMax}
              isGrid={pgIsGrid}
              overlap={pgOverlap}
              aria-label="项目协作者"
            >
              {SAMPLE_AVATARS.map((member) => (
                <Avatar key={member.initials}>
                  <Avatar.Image src={member.src} alt={member.name} />
                  <Avatar.Fallback>{member.initials}</Avatar.Fallback>
                </Avatar>
              ))}
            </AvatarGroup>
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
                  <span className="docs-playground__prop-label">size</span>
                  <div className="docs-playground__segmented docs-playground__segmented--3">
                    {(["sm", "md", "lg"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={
                          pgSize === s
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgSize(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">max ({pgMax})</span>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={pgMax}
                    onChange={(e) => setPgMax(Number(e.target.value))}
                    aria-label="最大显示头像数"
                  />
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">overlap</span>
                  <div className="docs-playground__segmented docs-playground__segmented--2">
                    {(["ring", "clip"] as const).map((o) => (
                      <button
                        key={o}
                        type="button"
                        className={
                          pgOverlap === o
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgOverlap(o)}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isGrid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换网格布局"
                    aria-checked={pgIsGrid}
                    className="docs-playground__switch"
                    onClick={() => setPgIsGrid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 截断与自定义计数 */}
      <Card title="1. 数量截断与自定义计数" extra={<Badge>Max &amp; Count</Badge>}>
        <p className="docs-card-desc">
          设置 <code>max</code> 自动生成剩余人数，或显式传入 <code>AvatarGroup.Count</code> 自定义徽标样式与文案。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ alignItems: "center", gap: "20px" }}>
            <AvatarGroup max={3} aria-label="自动截断头像组">
              {SAMPLE_AVATARS.map((member) => (
                <Avatar key={member.initials}>
                  <Avatar.Image src={member.src} alt={member.name} />
                  <Avatar.Fallback>{member.initials}</Avatar.Fallback>
                </Avatar>
              ))}
            </AvatarGroup>

            <AvatarGroup max={4} aria-label="自定义计数头像组">
              {SAMPLE_AVATARS.map((member) => (
                <Avatar key={`custom-${member.initials}`}>
                  <Avatar.Image src={member.src} alt={member.name} />
                  <Avatar.Fallback>{member.initials}</Avatar.Fallback>
                </Avatar>
              ))}
              <AvatarGroup.Count color="accent" variant="soft">
                +12
              </AvatarGroup.Count>
            </AvatarGroup>
          </div>
        </div>
      </Card>

      {/* 2. 网格模式 */}
      <Card title="2. 网格平铺模式" extra={<Badge>Grid Layout</Badge>}>
        <p className="docs-card-desc">
          启用 <code>isGrid</code> 后将以无重叠换行网格展示所有成员头像。
        </p>
        <div className="docs-demo-stage">
          <div style={{ maxWidth: "160px" }}>
            <AvatarGroup isGrid size="md" aria-label="网格头像组">
              {SAMPLE_AVATARS.map((member) => (
                <Avatar key={`grid-${member.initials}`}>
                  <Avatar.Image src={member.src} alt={member.name} />
                  <Avatar.Fallback>{member.initials}</Avatar.Fallback>
                </Avatar>
              ))}
            </AvatarGroup>
          </div>
        </div>
      </Card>
    </div>
  );
}
