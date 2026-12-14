export interface ColorTokenItem {
  name: string;
  token: string;
  value: string;
}

export interface ColorGroup {
  id: string;
  title: string;
  items: ReadonlyArray<ColorTokenItem>;
}

export interface FontFamilyTokenItem {
  name: string;
  token: string;
  value: string;
  sample: string;
}

export interface FontWeightTokenItem {
  name: string;
  token: string;
  value: string;
  sample: string;
}

export interface TypeScaleTokenItem {
  name: string;
  sizeToken: string;
  sizeValue: string;
  lineHeightToken: string;
  lineHeightValue: string;
  isHeading?: boolean;
}

export interface DimensionTokenItem {
  name: string;
  token: string;
  value: string;
  desc?: string;
}

export interface MotionTokenItem {
  name: string;
  token: string;
  value: string;
  desc: string;
}

export interface OpacityTokenItem {
  name: string;
  token: string;
  value: string;
  desc: string;
}

export const COLOR_GROUPS: ReadonlyArray<ColorGroup> = [
  {
    id: "primary",
    title: "Primary 品牌主色",
    items: [
      { name: "Default", token: "--color-primary-default", value: "#1677FF" },
      { name: "Hover", token: "--color-primary-hover", value: "#4096FF" },
      { name: "Active", token: "--color-primary-active", value: "#0958D9" },
      { name: "Bg Default", token: "--color-primary-bg-default", value: "#E6F4FF" },
      { name: "Bg Hover", token: "--color-primary-bg-hover", value: "#BAE0FF" },
      { name: "Border Default", token: "--color-primary-border-default", value: "#91CAFF" },
      { name: "Border Hover", token: "--color-primary-border-hover", value: "#69B1FF" },
    ],
  },
  {
    id: "success",
    title: "Functional · Success 成功色",
    items: [
      { name: "Default", token: "--color-functional-success-default", value: "#52C41A" },
      { name: "Hover", token: "--color-functional-success-hover", value: "#73D13D" },
      { name: "Active", token: "--color-functional-success-active", value: "#389E0D" },
      { name: "Bg Default", token: "--color-functional-success-bg-default", value: "#F6FFED" },
      { name: "Bg Hover", token: "--color-functional-success-bg-hover", value: "#D9F7BE" },
      { name: "Border Default", token: "--color-functional-success-border-default", value: "#B7EB8F" },
      { name: "Border Hover", token: "--color-functional-success-border-hover", value: "#95DE64" },
    ],
  },
  {
    id: "warning",
    title: "Functional · Warning 警告色",
    items: [
      { name: "Default", token: "--color-functional-warning-default", value: "#FAAD14" },
      { name: "Hover", token: "--color-functional-warning-hover", value: "#FFC53D" },
      { name: "Active", token: "--color-functional-warning-active", value: "#D48806" },
      { name: "Bg Default", token: "--color-functional-warning-bg-default", value: "#FEFBE6" },
      { name: "Bg Hover", token: "--color-functional-warning-bg-hover", value: "#FFF1B8" },
      { name: "Border Default", token: "--color-functional-warning-border-default", value: "#FFE58F" },
      { name: "Border Hover", token: "--color-functional-warning-border-hover", value: "#FFD666" },
    ],
  },
  {
    id: "danger",
    title: "Functional · Danger 危险色",
    items: [
      { name: "Default", token: "--color-functional-danger-default", value: "#F5222D" },
      { name: "Hover", token: "--color-functional-danger-hover", value: "#FF4D4F" },
      { name: "Active", token: "--color-functional-danger-active", value: "#CF1322" },
      { name: "Bg Default", token: "--color-functional-danger-bg-default", value: "#FFF1F0" },
      { name: "Bg Hover", token: "--color-functional-danger-bg-hover", value: "#FFCCC7" },
      { name: "Border Default", token: "--color-functional-danger-border-default", value: "#FFA39E" },
      { name: "Border Hover", token: "--color-functional-danger-border-hover", value: "#FF7875" },
    ],
  },
  {
    id: "info",
    title: "Functional · Info 信息色",
    items: [
      { name: "Default", token: "--color-functional-info-default", value: "#1677FF" },
      { name: "Hover", token: "--color-functional-info-hover", value: "#4096FF" },
      { name: "Active", token: "--color-functional-info-active", value: "#0958D9" },
      { name: "Bg Default", token: "--color-functional-info-bg-default", value: "#E6F4FF" },
      { name: "Bg Hover", token: "--color-functional-info-bg-hover", value: "#BAE0FF" },
      { name: "Border Default", token: "--color-functional-info-border-default", value: "#91CAFF" },
      { name: "Border Hover", token: "--color-functional-info-border-hover", value: "#69B1FF" },
    ],
  },
  {
    id: "text",
    title: "Text 文本色",
    items: [
      { name: "Primary", token: "--color-text-primary", value: "rgba(0, 0, 0, 0.88)" },
      { name: "Secondary", token: "--color-text-secondary", value: "rgba(0, 0, 0, 0.65)" },
      { name: "Tertiary", token: "--color-text-tertiary", value: "rgba(0, 0, 0, 0.45)" },
      { name: "Quaternary", token: "--color-text-quaternary", value: "rgba(0, 0, 0, 0.25)" },
      { name: "Link Default", token: "--color-text-link-default", value: "#1677FF" },
      { name: "Link Hover", token: "--color-text-link-hover", value: "#4096FF" },
      { name: "Link Active", token: "--color-text-link-active", value: "#0958D9" },
    ],
  },
  {
    id: "background",
    title: "Background 背景色",
    items: [
      { name: "Container", token: "--color-background-container", value: "#FFFFFF" },
      { name: "Elevated", token: "--color-background-elevated", value: "#FFFFFF" },
      { name: "Layout", token: "--color-background-layout", value: "#F5F5F5" },
      { name: "Canvas", token: "--color-background-canvas", value: "#F8F8F8" },
      { name: "Spotlight", token: "--color-background-spotlight", value: "rgba(0, 0, 0, 0.88)" },
      { name: "Mask", token: "--color-background-mask", value: "rgba(0, 0, 0, 0.45)" },
    ],
  },
  {
    id: "border",
    title: "Border 边框与分割线",
    items: [
      { name: "Default", token: "--color-border-default", value: "#D9D9D9" },
      { name: "Secondary", token: "--color-border-secondary", value: "#F0F0F0" },
      { name: "Split", token: "--color-border-split", value: "rgba(0, 0, 0, 0.06)" },
      { name: "Inverse", token: "--color-border-inverse", value: "#FFFFFF" },
    ],
  },
  {
    id: "fill",
    title: "Fill 交互填充色",
    items: [
      { name: "Default", token: "--color-fill-default", value: "rgba(0, 0, 0, 0.15)" },
      { name: "Secondary", token: "--color-fill-secondary", value: "rgba(0, 0, 0, 0.06)" },
      { name: "Tertiary", token: "--color-fill-tertiary", value: "rgba(0, 0, 0, 0.04)" },
      { name: "Quaternary", token: "--color-fill-quaternary", value: "rgba(0, 0, 0, 0.02)" },
    ],
  },
];

export const FONT_FAMILY_TOKENS: ReadonlyArray<FontFamilyTokenItem> = [
  {
    name: "Sans",
    token: "--font-family-sans",
    value: '"SF Pro", -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", Arial, sans-serif',
    sample: "New Design System 企业级 Web 设计标准",
  },
  {
    name: "Sans SC",
    token: "--font-family-sans-sc",
    value: '"PingFang SC", "SF Pro", -apple-system, sans-serif',
    sample: "中文界面排版默认字体栈",
  },
  {
    name: "Number",
    token: "--font-family-number",
    value: '"DIN", "SF Pro", tabular-nums, sans-serif',
    sample: "0123456789 · ¥12,480.00 · 99.95%",
  },
];

export const FONT_WEIGHT_TOKENS: ReadonlyArray<FontWeightTokenItem> = [
  { name: "Regular", token: "--font-weight-regular", value: "400", sample: "常规正文 Regular (400)" },
  { name: "Medium", token: "--font-weight-medium", value: "500", sample: "中粗强调 Medium (500)" },
  { name: "Bold", token: "--font-weight-bold", value: "600", sample: "标题加粗 Bold (600)" },
];

export const HEADING_SCALE_TOKENS: ReadonlyArray<TypeScaleTokenItem> = [
  { name: "Heading H1", sizeToken: "--font-size-heading-h1", sizeValue: "38px", lineHeightToken: "--line-height-heading-h1", lineHeightValue: "46px", isHeading: true },
  { name: "Heading H2", sizeToken: "--font-size-heading-h2", sizeValue: "30px", lineHeightToken: "--line-height-heading-h2", lineHeightValue: "38px", isHeading: true },
  { name: "Heading H3", sizeToken: "--font-size-heading-h3", sizeValue: "24px", lineHeightToken: "--line-height-heading-h3", lineHeightValue: "32px", isHeading: true },
  { name: "Heading H4", sizeToken: "--font-size-heading-h4", sizeValue: "20px", lineHeightToken: "--line-height-heading-h4", lineHeightValue: "28px", isHeading: true },
  { name: "Heading H5", sizeToken: "--font-size-heading-h5", sizeValue: "16px", lineHeightToken: "--line-height-heading-h5", lineHeightValue: "24px", isHeading: true },
];

export const BODY_SCALE_TOKENS: ReadonlyArray<TypeScaleTokenItem> = [
  { name: "Body XL", sizeToken: "--font-size-body-xl", sizeValue: "20px", lineHeightToken: "--line-height-body-xl", lineHeightValue: "28px" },
  { name: "Body L", sizeToken: "--font-size-body-l", sizeValue: "16px", lineHeightToken: "--line-height-body-l", lineHeightValue: "24px" },
  { name: "Body M (Default)", sizeToken: "--font-size-body-m", sizeValue: "14px", lineHeightToken: "--line-height-body-m", lineHeightValue: "22px" },
  { name: "Body S", sizeToken: "--font-size-body-s", sizeValue: "12px", lineHeightToken: "--line-height-body-s", lineHeightValue: "20px" },
  { name: "Body XS", sizeToken: "--font-size-body-xs", sizeValue: "10px", lineHeightToken: "--line-height-body-xs", lineHeightValue: "18px" },
];

export const RADIUS_TOKENS: ReadonlyArray<DimensionTokenItem> = [
  { name: "None", token: "--radius-none", value: "0px" },
  { name: "XS", token: "--radius-xs", value: "2px" },
  { name: "SM", token: "--radius-sm", value: "4px" },
  { name: "MD", token: "--radius-md", value: "6px" },
  { name: "LG", token: "--radius-lg", value: "8px" },
  { name: "XL", token: "--radius-xl", value: "12px" },
  { name: "2XL", token: "--radius-2xl", value: "16px" },
  { name: "Full", token: "--radius-full", value: "999px" },
];

export const SPACING_TOKENS: ReadonlyArray<DimensionTokenItem> = [
  { name: "None", token: "--spacing-none", value: "0px" },
  { name: "2XS", token: "--spacing-2xs", value: "2px" },
  { name: "XS", token: "--spacing-xs", value: "4px" },
  { name: "SM", token: "--spacing-sm", value: "8px" },
  { name: "MD", token: "--spacing-md", value: "16px" },
  { name: "LG", token: "--spacing-lg", value: "24px" },
  { name: "XL", token: "--spacing-xl", value: "32px" },
  { name: "2XL", token: "--spacing-2xl", value: "48px" },
  { name: "3XL", token: "--spacing-3xl", value: "64px" },
];

export const CONTROL_HEIGHT_TOKENS: ReadonlyArray<DimensionTokenItem> = [
  { name: "SM", token: "--control-height-sm", value: "32px", desc: "紧凑型按钮、表格内操作与小号控件" },
  { name: "MD (Default)", token: "--control-height-md", value: "36px", desc: "标准按钮、输入框等默认交互控件" },
  { name: "LG", token: "--control-height-lg", value: "40px", desc: "强调型主按钮、大号表单与触控友好控件" },
];

export const MOTION_DURATION_TOKENS: ReadonlyArray<MotionTokenItem> = [
  { name: "Fast", token: "--motion-duration-fast", value: "150ms", desc: "微交互反馈：按钮 hover/active、色彩与边框切换" },
  { name: "Base", token: "--motion-duration-base", value: "240ms", desc: "常规过渡：浮层淡入、折叠面板与抽屉展开" },
  { name: "Slow", token: "--motion-duration-slow", value: "360ms", desc: "大面积转场：模态框与页面级状态切换" },
  { name: "Spin", token: "--motion-duration-spin", value: "750ms", desc: "循环加载动画：Loading Spinner 旋转周期" },
];

export const MOTION_EASING_TOKENS: ReadonlyArray<MotionTokenItem> = [
  { name: "Standard", token: "--motion-easing-standard", value: "cubic-bezier(0.2, 0, 0, 1)", desc: "标准减速曲线，适用于常规展开与位移动效" },
  { name: "Ease", token: "--motion-easing-ease", value: "ease", desc: "柔和过渡曲线，适用于按钮色彩、边框与透明度变化" },
  { name: "Linear", token: "--motion-easing-linear", value: "linear", desc: "匀速曲线，适用于 Spinner 等持续循环动画" },
];

export const OPACITY_TOKENS: ReadonlyArray<OpacityTokenItem> = [
  { name: "Disabled", token: "--opacity-disabled", value: "0.45", desc: "禁用态控件整体透明度" },
  { name: "Loading", token: "--opacity-loading", value: "0.72", desc: "加载中控件保持可识别的半透明反馈" },
  { name: "Subtle", token: "--opacity-subtle", value: "0.25", desc: "弱化装饰透明度（如 Spinner 轨道背景）" },
];

export const SHADOW_TOKENS: ReadonlyArray<MotionTokenItem> = [
  { name: "SM (Card)", token: "--shadow-sm", value: "0 1px 2px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.04)", desc: "白色页面背景上的标准卡片轻阴影" },
  { name: "MD (Elevated)", token: "--shadow-md", value: "0 4px 12px rgba(0,0,0,0.08)", desc: "悬浮态卡片、下拉菜单与气泡浮层" },
  { name: "LG (Overlay)", token: "--shadow-lg", value: "0 8px 24px rgba(0,0,0,0.12)", desc: "模态框、抽屉等高层级浮层容器" },
];
