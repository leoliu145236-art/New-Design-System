import { useEffect, useMemo, useRef, useState } from "react";
import { PageHeader } from "@next-design/patterns";
import {
  Accordion,
  type AccordionKey,
  type AccordionVariant,
  AlertDialog,
  type AlertDialogBackdropVariant,
  type AlertDialogPlacement,
  type AlertDialogSize,
  type AlertDialogStatus,
  Badge,
  Breadcrumbs,
  type BreadcrumbsSize,
  type BreadcrumbsUnderline,
  type BreadcrumbsVariant,
  Button,
  ButtonGroup,
  type ButtonSize,
  type ButtonVariant,
  Calendar,
  Card,
  Checkbox,
  CheckboxGroup,
  CloseButton,
  DateField,
  DatePicker,
  DateRangePicker,
  type DateRangeValue,
  Description,
  Disclosure,
  DisclosureGroup,
  type DisclosureGroupKey,
  type DisclosureVariant,
  Drawer,
  type DrawerBackdropVariant,
  type DrawerPlacement,
  type DrawerSize,
  Dropdown,
  type DropdownKey,
  type DropdownPlacement,
  FieldError,
  Fieldset,
  Form,
  getPaginationRange,
  getTodayCalendarDate,
  Input,
  InputGroup,
  InputOTP,
  isWeekendCalendarDate,
  Label,
  Link,
  type LinkColor,
  type LinkSize,
  type LinkUnderline,
  ListBox,
  type ListBoxKey,
  type ListBoxSelectionMode,
  Modal,
  type ModalBackdropVariant,
  type ModalPlacement,
  type ModalScrollBehavior,
  type ModalSize,
  NumberField,
  Pagination,
  type PaginationSize,
  type PaginationVariant,
  Popover,
  type PopoverPlacement,
  Radio,
  RadioGroup,
  RangeCalendar,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
  SearchField,
  Sheet,
  type SheetBackdropVariant,
  type SheetPlacement,
  Slider,
  type SliderOrientation,
  Switch,
  type SwitchSize,
  Tabs,
  type TabsKey,
  type TabsOrientation,
  type TabsVariant,
  TagGroup,
  type TagGroupKey,
  type TagGroupSelectionMode,
  type TagGroupSize,
  type TagGroupVariant,
  TextArea,
  TextField,
  TimeField,
  TimePicker,
  toast,
  Toast,
  type ToastPlacement,
  type ToastVariant,
  ToggleButton,
  ToggleButtonGroup,
  type ToggleButtonGroupKey,
  Tooltip,
  type TooltipPlacement,
} from "@next-design/react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowRight,
  Bell,
  Bold,
  Bookmark,
  Calendar as CalendarIcon,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleX,
  Clock,
  Copy,
  Download,
  Ellipsis,
  Eye,
  EyeOff,
  Filter,
  GitFork,
  Globe,
  Heart,
  Image,
  Italic,
  Loader2,
  Lock,
  Mail,
  Pencil,
  Pin,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  SlidersHorizontal,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  Underline,
  Upload,
  User,
  Video,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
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
} from "./data/tokensData";
import {
  AlertShowcase,
  MeterShowcase,
  ProgressBarShowcase,
  ProgressCircleShowcase,
  SkeletonShowcase,
  SpinnerShowcase,
} from "./showcases/FeedbackShowcases";
import {
  CardShowcase,
  SeparatorShowcase,
  SurfaceShowcase,
  ToolbarShowcase,
} from "./showcases/LayoutShowcases";
import { AvatarGroupShowcase, AvatarShowcase } from "./showcases/MediaShowcases";
import {
  AutocompleteShowcase,
  ComboBoxShowcase,
  SelectShowcase,
} from "./showcases/PickerShowcases";
import {
  BadgeShowcase,
  ChipShowcase,
  TableShowcase,
} from "./showcases/DataDisplayShowcases";
import { ScrollShadowShowcase } from "./showcases/UtilityShowcases";

type TopSection = "foundation" | "components";
type FoundationItem = "colors" | "typography" | "dimensions" | "motion" | "icons" | "patterns";
type ComponentItem =
  | "button"
  | "button-group"
  | "close-button"
  | "toggle-button"
  | "toggle-button-group"
  | "checkbox"
  | "checkbox-group"
  | "description"
  | "field-error"
  | "fieldset"
  | "form"
  | "input"
  | "input-group"
  | "input-otp"
  | "number-field"
  | "label"
  | "radio-group"
  | "search-field"
  | "textarea"
  | "text-field"
  | "calendar"
  | "date-field"
  | "date-picker"
  | "date-range-picker"
  | "range-calendar"
  | "time-field"
  | "time-picker"
  | "accordion"
  | "breadcrumbs"
  | "disclosure"
  | "disclosure-group"
  | "link"
  | "pagination"
  | "tabs"
  | "alert-dialog"
  | "modal"
  | "drawer"
  | "popover"
  | "sheet"
  | "toast"
  | "tooltip"
  | "dropdown"
  | "list-box"
  | "tag-group"
  | "slider"
  | "switch"
  | "alert"
  | "meter"
  | "progress-bar"
  | "progress-circle"
  | "skeleton"
  | "spinner"
  | "card"
  | "separator"
  | "surface"
  | "toolbar"
  | "avatar"
  | "avatar-group"
  | "autocomplete"
  | "combo-box"
  | "select"
  | "badge"
  | "chip"
  | "table"
  | "scroll-shadow";

const TOP_NAV_ITEMS: ReadonlyArray<{ id: TopSection; label: string }> = [
  { id: "foundation", label: "设计基础" },
  { id: "components", label: "组件" },
];

const FOUNDATION_MENU: ReadonlyArray<{ id: FoundationItem; label: string; tag?: string }> = [
  { id: "colors", label: "色彩规范", tag: "56" },
  { id: "typography", label: "字体排版", tag: "26" },
  { id: "dimensions", label: "尺寸与间距", tag: "20" },
  { id: "motion", label: "阴影、动效与透明度", tag: "13" },
  { id: "icons", label: "图标规范", tag: "16" },
  { id: "patterns", label: "页面标准" },
];

type ComponentMenuGroup = {
  id: string;
  label: string;
  items: ReadonlyArray<{ id: ComponentItem; label: string; tag?: string }>;
};

const COMPONENT_MENU_GROUPS: ReadonlyArray<ComponentMenuGroup> = [
  {
    id: "buttons",
    label: "按钮类型",
    items: [
      { id: "button", label: "Button 按钮" },
      { id: "button-group", label: "ButtonGroup 按钮组" },
      { id: "close-button", label: "CloseButton 关闭按钮" },
      { id: "toggle-button", label: "ToggleButton 切换按钮" },
      { id: "toggle-button-group", label: "ToggleButtonGroup 切换按钮组" },
    ],
  },
  {
    id: "forms",
    label: "表单类型",
    items: [
      { id: "checkbox", label: "Checkbox 复选框" },
      { id: "checkbox-group", label: "CheckboxGroup 复选框组" },
      { id: "description", label: "Description 描述" },
      { id: "field-error", label: "FieldError 错误信息" },
      { id: "fieldset", label: "Fieldset 字段集" },
      { id: "form", label: "Form 表单" },
      { id: "input", label: "Input 输入框" },
      { id: "input-group", label: "InputGroup 输入框组" },
      { id: "input-otp", label: "InputOTP 一次性密码" },
      { id: "number-field", label: "NumberField 数字输入框" },
      { id: "label", label: "Label 标签" },
      { id: "radio-group", label: "RadioGroup 单选框组" },
      { id: "search-field", label: "SearchField 搜索框" },
      { id: "textarea", label: "TextArea 多行文本框" },
      { id: "text-field", label: "TextField 文本输入框" },
    ],
  },
  {
    id: "date-time",
    label: "日期与时间",
    items: [
      { id: "calendar", label: "Calendar 日历" },
      { id: "date-field", label: "DateField 日期字段" },
      { id: "date-picker", label: "DatePicker 日期选择器" },
      { id: "date-range-picker", label: "DateRangePicker 日期范围选择器" },
      { id: "range-calendar", label: "RangeCalendar 范围日历" },
      { id: "time-field", label: "TimeField 时间字段" },
      { id: "time-picker", label: "TimePicker 时间选择器" },
    ],
  },
  {
    id: "navigation",
    label: "导航",
    items: [
      { id: "accordion", label: "Accordion 手风琴" },
      { id: "breadcrumbs", label: "Breadcrumbs 面包屑" },
      { id: "disclosure", label: "Disclosure 折叠面板" },
      { id: "disclosure-group", label: "DisclosureGroup 折叠面板组" },
      { id: "link", label: "Link 链接" },
      { id: "pagination", label: "Pagination 分页" },
      { id: "tabs", label: "Tabs 标签页" },
    ],
  },
  {
    id: "overlays",
    label: "浮层",
    items: [
      { id: "alert-dialog", label: "AlertDialog 告警提示框" },
      { id: "modal", label: "Modal 模态框" },
      { id: "drawer", label: "Drawer 抽屉" },
      { id: "popover", label: "Popover 弹出层" },
      { id: "sheet", label: "Sheet 面板" },
      { id: "toast", label: "Toast 轻提示" },
      { id: "tooltip", label: "Tooltip 工具提示" },
    ],
  },
  {
    id: "collections",
    label: "集合",
    items: [
      { id: "dropdown", label: "Dropdown 下拉菜单" },
      { id: "list-box", label: "ListBox 列表选择框" },
      { id: "tag-group", label: "TagGroup 标签组" },
    ],
  },
  {
    id: "controls",
    label: "控件",
    items: [
      { id: "slider", label: "Slider 滑块" },
      { id: "switch", label: "Switch 开关" },
    ],
  },
  {
    id: "feedback",
    label: "反馈",
    items: [
      { id: "alert", label: "Alert 警告" },
      { id: "meter", label: "Meter 计量条" },
      { id: "progress-bar", label: "ProgressBar 进度条" },
      { id: "progress-circle", label: "ProgressCircle 环形进度条" },
      { id: "skeleton", label: "Skeleton 骨架屏" },
      { id: "spinner", label: "Spinner 加载指示器" },
    ],
  },
  {
    id: "layout",
    label: "布局",
    items: [
      { id: "card", label: "Card 卡片" },
      { id: "separator", label: "Separator 分隔线" },
      { id: "surface", label: "Surface 表面" },
      { id: "toolbar", label: "Toolbar 工具栏" },
    ],
  },
  {
    id: "media",
    label: "媒体",
    items: [
      { id: "avatar", label: "Avatar 头像" },
      { id: "avatar-group", label: "AvatarGroup 头像组" },
    ],
  },
  {
    id: "pickers",
    label: "选择器",
    items: [
      { id: "autocomplete", label: "Autocomplete 自动完成" },
      { id: "combo-box", label: "ComboBox 组合框" },
      { id: "select", label: "Select 选择器" },
    ],
  },
  {
    id: "data-display",
    label: "数据展示",
    items: [
      { id: "badge", label: "Badge 徽标" },
      { id: "chip", label: "Chip 纸片" },
      { id: "table", label: "Table 表格" },
    ],
  },
  {
    id: "utilities",
    label: "工具",
    items: [
      { id: "scroll-shadow", label: "ScrollShadow 滚动阴影" },
    ],
  },
];

const LUCIDE_ICON_GALLERY = [
  { name: "Plus", label: "新增", Component: Plus },
  { name: "Search", label: "搜索", Component: Search },
  { name: "Download", label: "下载", Component: Download },
  { name: "Upload", label: "上传", Component: Upload },
  { name: "Pencil", label: "编辑", Component: Pencil },
  { name: "Trash2", label: "删除", Component: Trash2 },
  { name: "Settings", label: "设置", Component: Settings },
  { name: "Check", label: "确认", Component: Check },
  { name: "X", label: "关闭", Component: X },
  { name: "ChevronRight", label: "展开", Component: ChevronRight },
  { name: "ArrowRight", label: "前进", Component: ArrowRight },
  { name: "RefreshCw", label: "刷新", Component: RefreshCw },
  { name: "Copy", label: "复制", Component: Copy },
  { name: "Filter", label: "筛选", Component: Filter },
  { name: "Bell", label: "通知", Component: Bell },
  { name: "User", label: "用户", Component: User },
] as const;

function ButtonShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgVariant, setPgVariant] = useState<ButtonVariant>("primary");
  const [pgSize, setPgSize] = useState<ButtonSize>("md");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgLoading, setPgLoading] = useState(false);
  const [pgIconOnly, setPgIconOnly] = useState(false);
  const [pgFullWidth, setPgFullWidth] = useState(false);

  const resetPlayground = () => {
    setPgVariant("primary");
    setPgSize("md");
    setPgDisabled(false);
    setPgLoading(false);
    setPgIconOnly(false);
    setPgFullWidth(false);
  };

  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});
  const timersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const triggerLoading = (key: string) => {
    if (loadingMap[key]) return;
    setLoadingMap((prev) => ({ ...prev, [key]: true }));
    timersRef.current[key] = window.setTimeout(() => {
      setLoadingMap((prev) => ({ ...prev, [key]: false }));
      delete timersRef.current[key];
    }, 2000);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Button 按钮</h2>
          <p className="docs-section-header__desc">
            用于触发即时操作或表单提交，采用全圆角（<code>--radius-full</code>）胶囊形态，支持 7 种语义变体、3 种尺寸、禁用态、加载态、图标组合与通栏布局。
          </p>
        </div>
        <Badge tone="primary">Radius: Full</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换变体、尺寸与交互状态，直接在左侧预览区体验按钮反馈。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Button
              variant={pgVariant}
              size={pgSize}
              disabled={pgDisabled}
              loading={pgLoading}
              iconOnly={pgIconOnly}
              fullWidth={pgFullWidth && !pgIconOnly}
              aria-label={pgIconOnly ? "新建项目" : undefined}
              startIcon={!pgIconOnly && !pgLoading ? <Plus size={16} /> : undefined}
            >
              {pgIconOnly ? <Plus size={16} /> : pgLoading ? "提交中..." : "新建项目"}
            </Button>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">variant</span>
                  <select
                    aria-label="选择按钮变体"
                    className="docs-playground__select"
                    value={pgVariant}
                    onChange={(e) => setPgVariant(e.target.value as ButtonVariant)}
                  >
                    <option value="primary">primary</option>
                    <option value="secondary">secondary</option>
                    <option value="tertiary">tertiary</option>
                    <option value="outline">outline</option>
                    <option value="ghost">ghost</option>
                    <option value="danger">danger</option>
                    <option value="danger-light">danger-light</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="按钮尺寸"
                  >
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">disabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 disabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">loading</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 loading"
                    aria-checked={pgLoading}
                    className="docs-playground__switch"
                    onClick={() => setPgLoading((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">iconOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 iconOnly"
                    aria-checked={pgIconOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgIconOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 变体" extra={<Badge>7 Variants</Badge>}>
        <p className="docs-card-desc">
          包含主要、次要、第三、描边、幽灵、危险、轻危险共 7 种视觉层级。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <Button variant="primary">主要按钮</Button>
            <Button variant="secondary">次要按钮</Button>
            <Button variant="tertiary">第三按钮</Button>
            <Button variant="outline">描边按钮</Button>
            <Button variant="ghost">幽灵按钮</Button>
            <Button variant="danger">危险按钮</Button>
            <Button variant="danger-light">轻危险按钮</Button>
          </div>
        </div>
      </Card>

      <Card title="2. 尺寸" extra={<Badge>3 Sizes</Badge>}>
        <p className="docs-card-desc">
          提供小（sm · 32px）、中（md · 36px）、大（lg · 40px）三种标准尺寸。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button size="sm" variant="primary">
                小号按钮
              </Button>
              <Button size="md" variant="primary">
                中号按钮
              </Button>
              <Button size="lg" variant="primary">
                大号按钮
              </Button>
            </div>
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button size="sm" variant="outline">
                小号按钮
              </Button>
              <Button size="md" variant="outline">
                中号按钮
              </Button>
              <Button size="lg" variant="outline">
                大号按钮
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card title="3. 禁用状态" extra={<Badge>disabled</Badge>}>
        <p className="docs-card-desc">
          操作不可用时的禁用状态，各变体统一降低不透明度并阻止交互。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <Button variant="primary" disabled>
              主要禁用
            </Button>
            <Button variant="secondary" disabled>
              次要禁用
            </Button>
            <Button variant="tertiary" disabled>
              第三禁用
            </Button>
            <Button variant="outline" disabled>
              描边禁用
            </Button>
            <Button variant="ghost" disabled>
              幽灵禁用
            </Button>
            <Button variant="danger" disabled>
              危险禁用
            </Button>
            <Button variant="danger-light" disabled>
              轻危险禁用
            </Button>
          </div>
        </div>
      </Card>

      <Card title="4. 加载状态" extra={<Badge tone="primary">loading</Badge>}>
        <p className="docs-card-desc">
          点击任意按钮触发 2 秒加载状态，加载期间自动禁用重复点击并展示 Spinner。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <Button
              variant="primary"
              loading={Boolean(loadingMap.primary)}
              onClick={() => triggerLoading("primary")}
            >
              {loadingMap.primary ? "提交中..." : "点击提交"}
            </Button>
            <Button
              variant="secondary"
              loading={Boolean(loadingMap.secondary)}
              onClick={() => triggerLoading("secondary")}
            >
              {loadingMap.secondary ? "保存中..." : "点击保存"}
            </Button>
            <Button
              variant="outline"
              loading={Boolean(loadingMap.outline)}
              onClick={() => triggerLoading("outline")}
            >
              {loadingMap.outline ? "同步中..." : "点击同步"}
            </Button>
            <Button
              variant="danger"
              loading={Boolean(loadingMap.danger)}
              onClick={() => triggerLoading("danger")}
            >
              {loadingMap.danger ? "删除中..." : "点击删除"}
            </Button>
          </div>
        </div>
      </Card>

      <Card title="5. 带图标按钮" extra={<Badge>startIcon · endIcon</Badge>}>
        <p className="docs-card-desc">
          接入 <code>lucide-react</code> 图标库，支持通过 <code>startIcon</code> 与 <code>endIcon</code> 在文字前后插入 16×16px 语义图标。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <Button variant="primary" startIcon={<Plus size={16} />}>
              新建项目
            </Button>
            <Button variant="secondary" startIcon={<Download size={16} />}>
              导出数据
            </Button>
            <Button variant="tertiary" startIcon={<Search size={16} />}>
              快速筛选
            </Button>
            <Button variant="outline" endIcon={<ArrowRight size={16} />}>
              下一步
            </Button>
            <Button variant="danger-light" startIcon={<Trash2 size={16} />}>
              移除成员
            </Button>
          </div>
        </div>
      </Card>

      <Card title="6. 仅图标按钮" extra={<Badge>iconOnly</Badge>}>
        <p className="docs-card-desc">
          启用 <code>iconOnly</code> 后呈现正圆形图标按钮，内部图标统一 16×16px，需搭配 <code>aria-label</code> 保证无障碍访问。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button variant="primary" iconOnly aria-label="新增">
                <Plus size={16} />
              </Button>
              <Button variant="secondary" iconOnly aria-label="搜索">
                <Search size={16} />
              </Button>
              <Button variant="tertiary" iconOnly aria-label="编辑">
                <Pencil size={16} />
              </Button>
              <Button variant="outline" iconOnly aria-label="设置">
                <Settings size={16} />
              </Button>
              <Button variant="ghost" iconOnly aria-label="下载">
                <Download size={16} />
              </Button>
              <Button variant="danger" iconOnly aria-label="删除">
                <Trash2 size={16} />
              </Button>
              <Button variant="danger-light" iconOnly aria-label="移除">
                <Trash2 size={16} />
              </Button>
            </div>
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button size="sm" variant="outline" iconOnly aria-label="小号新增">
                <Plus size={16} />
              </Button>
              <Button size="md" variant="outline" iconOnly aria-label="中号新增">
                <Plus size={16} />
              </Button>
              <Button size="lg" variant="outline" iconOnly aria-label="大号新增">
                <Plus size={16} />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card title="7. 通栏按钮" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 使按钮占满父容器宽度，常用于表单底部与移动端操作区。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 360 }}>
            <Button variant="primary" fullWidth>
              主要通栏按钮
            </Button>
            <Button variant="secondary" fullWidth>
              次要通栏按钮
            </Button>
            <Button variant="outline" fullWidth>
              描边通栏按钮
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ButtonGroupShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgVariant, setPgVariant] = useState<ButtonVariant>("primary");
  const [pgSize, setPgSize] = useState<ButtonSize>("md");
  const [pgOrientation, setPgOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [pgHideSep, setPgHideSep] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgFullWidth, setPgFullWidth] = useState(false);

  const resetPlayground = () => {
    setPgVariant("primary");
    setPgSize("md");
    setPgOrientation("horizontal");
    setPgHideSep(false);
    setPgDisabled(false);
    setPgFullWidth(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ButtonGroup 按钮组</h2>
          <p className="docs-section-header__desc">
            将多个相关 <code>Button</code> 组合在一起，通过 Context 统一透传 <code>variant</code>、<code>size</code> 与 <code>isDisabled</code>，支持 <code>ButtonGroup.Separator</code> 复合子组件分隔线、方向切换、隐藏分隔线与通栏布局。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换变体、尺寸、排列方向与分隔线状态，直接在左侧预览区体验交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            {pgOrientation === "vertical" ? (
              <ButtonGroup
                variant={pgVariant}
                size={pgSize}
                orientation="vertical"
                hideSeparator={pgHideSep}
                isDisabled={pgDisabled}
              >
                <Button iconOnly aria-label="新增">
                  <Plus size={16} />
                </Button>
                <Button iconOnly aria-label="刷新">
                  <ButtonGroup.Separator />
                  <RefreshCw size={16} />
                </Button>
                <Button iconOnly aria-label="设置">
                  <ButtonGroup.Separator />
                  <Settings size={16} />
                </Button>
              </ButtonGroup>
            ) : (
              <ButtonGroup
                variant={pgVariant}
                size={pgSize}
                orientation="horizontal"
                hideSeparator={pgHideSep}
                isDisabled={pgDisabled}
                fullWidth={pgFullWidth}
              >
                <Button>保存</Button>
                <Button>
                  <ButtonGroup.Separator />
                  发布
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  导出
                </Button>
              </ButtonGroup>
            )}
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">variant</span>
                  <select
                    aria-label="选择按钮组变体"
                    className="docs-playground__select"
                    value={pgVariant}
                    onChange={(e) => setPgVariant(e.target.value as ButtonVariant)}
                  >
                    <option value="primary">primary</option>
                    <option value="secondary">secondary</option>
                    <option value="tertiary">tertiary</option>
                    <option value="outline">outline</option>
                    <option value="ghost">ghost</option>
                    <option value="danger">danger</option>
                    <option value="danger-light">danger-light</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="按钮组尺寸"
                  >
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
                  <span className="docs-playground__prop-label">orientation</span>
                  <div className="docs-playground__segmented" role="group" aria-label="排列方向">
                    <button
                      type="button"
                      className={
                        pgOrientation === "horizontal"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("horizontal")}
                    >
                      horizontal
                    </button>
                    <button
                      type="button"
                      className={
                        pgOrientation === "vertical"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("vertical")}
                    >
                      vertical
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">hideSeparator</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 hideSeparator"
                    aria-checked={pgHideSep}
                    className="docs-playground__switch"
                    onClick={() => setPgHideSep((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 典型组合" extra={<Badge>ButtonGroup.Separator</Badge>}>
        <p className="docs-card-desc">
          在相邻按钮内放置 <code>{"<ButtonGroup.Separator />"}</code>，可组合分裂操作、计数徽标、翻页器与对齐工具栏等常见场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ButtonGroup variant="primary">
              <Button>合并拉取请求</Button>
              <Button iconOnly aria-label="更多合并选项">
                <ButtonGroup.Separator />
                <ChevronDown size={16} />
              </Button>
            </ButtonGroup>

            <div className="docs-row" style={{ justifyContent: "center" }}>
              <ButtonGroup variant="tertiary">
                <Button startIcon={<GitFork size={16} />}>
                  复刻
                  <Badge tone="primary">24</Badge>
                </Button>
                <Button iconOnly aria-label="更多复刻选项">
                  <ButtonGroup.Separator />
                  <ChevronDown size={16} />
                </Button>
              </ButtonGroup>

              <ButtonGroup variant="tertiary">
                <Button iconOnly aria-label="二维码">
                  <QrCode size={16} />
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  扫码支付
                </Button>
              </ButtonGroup>

              <ButtonGroup variant="tertiary">
                <Button startIcon={<ThumbsUp size={16} />}>2.4K</Button>
                <Button iconOnly aria-label="不赞同">
                  <ButtonGroup.Separator />
                  <ThumbsDown size={16} />
                </Button>
              </ButtonGroup>
            </div>

            <div className="docs-row" style={{ justifyContent: "center" }}>
              <ButtonGroup variant="tertiary">
                <Button startIcon={<ChevronLeft size={16} />}>上一页</Button>
                <Button endIcon={<ChevronRight size={16} />}>
                  <ButtonGroup.Separator />
                  下一页
                </Button>
              </ButtonGroup>

              <ButtonGroup variant="tertiary">
                <Button startIcon={<Image size={16} />}>照片</Button>
                <Button startIcon={<Video size={16} />}>
                  <ButtonGroup.Separator />
                  视频
                </Button>
                <Button iconOnly aria-label="更多媒体">
                  <ButtonGroup.Separator />
                  <Ellipsis size={16} />
                </Button>
              </ButtonGroup>
            </div>

            <ButtonGroup variant="tertiary">
              <Button iconOnly aria-label="左对齐">
                <AlignLeft size={16} />
              </Button>
              <Button iconOnly aria-label="居中对齐">
                <ButtonGroup.Separator />
                <AlignCenter size={16} />
              </Button>
              <Button iconOnly aria-label="右对齐">
                <ButtonGroup.Separator />
                <AlignRight size={16} />
              </Button>
              <Button iconOnly aria-label="两端对齐">
                <ButtonGroup.Separator />
                <AlignJustify size={16} />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </Card>

      <Card title="2. 变体" extra={<Badge>variant</Badge>}>
        <p className="docs-card-desc">
          通过 <code>variant</code> 统一控制整组按钮的视觉层级，支持 7 种语义变体。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <ButtonGroup variant="primary">
                <Button>第一项</Button>
                <Button>
                  <ButtonGroup.Separator />
                  第二项
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  第三项
                </Button>
              </ButtonGroup>

              <ButtonGroup variant="secondary">
                <Button>第一项</Button>
                <Button>
                  <ButtonGroup.Separator />
                  第二项
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  第三项
                </Button>
              </ButtonGroup>
            </div>

            <div className="docs-row" style={{ justifyContent: "center" }}>
              <ButtonGroup variant="tertiary">
                <Button>第一项</Button>
                <Button>
                  <ButtonGroup.Separator />
                  第二项
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  第三项
                </Button>
              </ButtonGroup>

              <ButtonGroup variant="outline">
                <Button>第一项</Button>
                <Button>
                  <ButtonGroup.Separator />
                  第二项
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  第三项
                </Button>
              </ButtonGroup>
            </div>

            <div className="docs-row" style={{ justifyContent: "center" }}>
              <ButtonGroup variant="ghost">
                <Button>第一项</Button>
                <Button>
                  <ButtonGroup.Separator />
                  第二项
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  第三项
                </Button>
              </ButtonGroup>

              <ButtonGroup variant="danger">
                <Button>第一项</Button>
                <Button>
                  <ButtonGroup.Separator />
                  第二项
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  第三项
                </Button>
              </ButtonGroup>

              <ButtonGroup variant="danger-light">
                <Button>第一项</Button>
                <Button>
                  <ButtonGroup.Separator />
                  第二项
                </Button>
                <Button>
                  <ButtonGroup.Separator />
                  第三项
                </Button>
              </ButtonGroup>
            </div>
          </div>
        </div>
      </Card>

      <Card title="3. 尺寸" extra={<Badge>sm · md · lg</Badge>}>
        <p className="docs-card-desc">
          通过 <code>size</code> 统一透传 <code>sm</code>（32px）、<code>md</code>（36px）、<code>lg</code>（40px）三种尺寸。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ButtonGroup size="sm" variant="secondary">
              <Button>小号一</Button>
              <Button>
                <ButtonGroup.Separator />
                小号二
              </Button>
              <Button>
                <ButtonGroup.Separator />
                小号三
              </Button>
            </ButtonGroup>
            <ButtonGroup size="md" variant="secondary">
              <Button>中号一</Button>
              <Button>
                <ButtonGroup.Separator />
                中号二
              </Button>
              <Button>
                <ButtonGroup.Separator />
                中号三
              </Button>
            </ButtonGroup>
            <ButtonGroup size="lg" variant="secondary">
              <Button>大号一</Button>
              <Button>
                <ButtonGroup.Separator />
                大号二
              </Button>
              <Button>
                <ButtonGroup.Separator />
                大号三
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </Card>

      <Card title="4. 方向" extra={<Badge>orientation</Badge>}>
        <p className="docs-card-desc">
          图标按钮组支持 <code>horizontal</code>（默认水平）与 <code>vertical</code>（垂直堆叠）两种排列方向。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ButtonGroup orientation="horizontal" variant="outline">
              <Button iconOnly aria-label="新增">
                <Plus size={16} />
              </Button>
              <Button iconOnly aria-label="刷新">
                <ButtonGroup.Separator />
                <RefreshCw size={16} />
              </Button>
              <Button iconOnly aria-label="设置">
                <ButtonGroup.Separator />
                <Settings size={16} />
              </Button>
            </ButtonGroup>

            <ButtonGroup orientation="vertical" variant="outline">
              <Button iconOnly aria-label="新增">
                <Plus size={16} />
              </Button>
              <Button iconOnly aria-label="刷新">
                <ButtonGroup.Separator />
                <RefreshCw size={16} />
              </Button>
              <Button iconOnly aria-label="设置">
                <ButtonGroup.Separator />
                <Settings size={16} />
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </Card>

      <Card title="5. 禁用状态" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用整组按钮，并可在子按钮上通过 <code>disabled={"{false}"}</code> 保留单个可正常点击的操作。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ButtonGroup variant="secondary" isDisabled>
              <Button>已禁用</Button>
              <Button disabled={false}>
                <ButtonGroup.Separator />
                正常操作
              </Button>
              <Button>
                <ButtonGroup.Separator />
                已禁用
              </Button>
            </ButtonGroup>

            <ButtonGroup variant="outline" isDisabled>
              <Button>已禁用</Button>
              <Button disabled={false}>
                <ButtonGroup.Separator />
                正常操作
              </Button>
              <Button>
                <ButtonGroup.Separator />
                已禁用
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </Card>

      <Card title="6. 隐藏分隔线" extra={<Badge>hideSeparator</Badge>}>
        <p className="docs-card-desc">
          设置 <code>hideSeparator</code> 可隐藏组内 <code>ButtonGroup.Separator</code> 渲染的视觉分隔线。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ButtonGroup variant="primary" hideSeparator>
              <Button>保存</Button>
              <Button>
                <ButtonGroup.Separator />
                发布
              </Button>
              <Button>
                <ButtonGroup.Separator />
                导出
              </Button>
            </ButtonGroup>

            <ButtonGroup variant="tertiary" hideSeparator>
              <Button>日</Button>
              <Button>
                <ButtonGroup.Separator />
                周
              </Button>
              <Button>
                <ButtonGroup.Separator />
                月
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </Card>

      <Card title="7. 通栏按钮组" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 后按钮组占满容器宽度，内部按钮等宽分布。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 440 }}>
            <ButtonGroup variant="primary" fullWidth>
              <Button>上一步</Button>
              <Button>
                <ButtonGroup.Separator />
                保存草稿
              </Button>
              <Button>
                <ButtonGroup.Separator />
                提交审批
              </Button>
            </ButtonGroup>

            <ButtonGroup variant="outline" fullWidth>
              <Button startIcon={<Copy size={16} />}>复制</Button>
              <Button startIcon={<Pencil size={16} />}>
                <ButtonGroup.Separator />
                编辑
              </Button>
              <Button startIcon={<Download size={16} />}>
                <ButtonGroup.Separator />
                下载
              </Button>
            </ButtonGroup>
          </div>
        </div>
      </Card>
    </div>
  );
}

function CloseButtonShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgIcon, setPgIcon] = useState<"default" | "x" | "circle">("default");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgCount, setPgCount] = useState(0);

  const resetPlayground = () => {
    setPgIcon("default");
    setPgDisabled(false);
    setPgCount(0);
  };

  const [bannerVisible, setBannerVisible] = useState(true);
  const [pressCount, setPressCount] = useState(0);

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">CloseButton 关闭按钮</h2>
          <p className="docs-section-header__desc">
            用于关闭弹窗、抽屉、提示条与标签等瞬态界面元素的无障碍圆形图标按钮，默认采用 <code>--control-height-sm</code>（32×32px）与 <code>--radius-full</code>。
          </p>
        </div>
        <Badge tone="primary">Accessible</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换图标形态与禁用态，点击左侧按钮体验 <code>onPress</code> 交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div className="docs-demo-stage__center-stack">
              <CloseButton
                isDisabled={pgDisabled}
                aria-label="关闭预览"
                onPress={() => setPgCount((c) => c + 1)}
              >
                {pgIcon === "x" ? (
                  <X size={16} />
                ) : pgIcon === "circle" ? (
                  <CircleX size={16} />
                ) : undefined}
              </CloseButton>
              <Badge tone={pgCount > 0 ? "primary" : "neutral"}>
                点击次数：{pgCount}
              </Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">icon</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="图标样式"
                  >
                    {(["default", "x", "circle"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        className={
                          pgIcon === mode
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgIcon(mode)}
                      >
                        {mode === "default" ? "默认" : mode === "x" ? "X" : "CircleX"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认内置 16×16px 关闭图标与 <code>aria-label=&quot;Close&quot;</code>，支持 Hover、Active 与 Focus 键盘焦点环。
        </p>
        <div className="docs-demo-stage">
          <CloseButton />
        </div>
      </Card>

      <Card title="2. 自定义图标" extra={<Badge>children</Badge>}>
        <p className="docs-card-desc">
          通过 <code>children</code> 可替换默认关闭图标，支持传入 <code>lucide-react</code> 等任意 16×16px 图标组件。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <CloseButton aria-label="关闭（X）">
              <X size={16} />
            </CloseButton>
            <CloseButton aria-label="关闭（CircleX）">
              <CircleX size={16} />
            </CloseButton>
          </div>
        </div>
      </Card>

      <Card title="3. 交互状态" extra={<Badge tone="primary">onPress</Badge>}>
        <p className="docs-card-desc">
          通过 <code>onPress</code> 响应关闭操作，常用于可关闭提示条、弹窗右上角与抽屉标题栏。
        </p>
        <div className="docs-demo-stage">
          {bannerVisible ? (
            <div className="docs-dismiss-banner" style={{ width: "100%", maxWidth: 460 }}>
              <div>
                <div className="docs-swatch__label" style={{ marginTop: 0 }}>
                  系统更新提示
                </div>
                <span className="docs-swatch__value">
                  设计基础 Token 已同步至最新版本，点击右侧关闭按钮可收起此通知（已触发 {pressCount} 次）。
                </span>
              </div>
              <CloseButton
                aria-label="关闭通知"
                onPress={() => {
                  setPressCount((c) => c + 1);
                  setBannerVisible(false);
                }}
              />
            </div>
          ) : (
            <div className="docs-demo-stage__center-stack">
              <span className="docs-swatch__value">通知已关闭（共触发 {pressCount} 次 onPress）</span>
              <Button size="sm" variant="secondary" onClick={() => setBannerVisible(true)}>
                恢复显示
              </Button>
            </div>
          )}
        </div>
      </Card>

      <Card title="4. 禁用状态" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isDisabled</code> 禁用关闭按钮，自动应用 <code>--opacity-disabled</code> 并阻止点击交互。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <CloseButton aria-label="正常状态" />
            <CloseButton isDisabled aria-label="禁用状态" />
          </div>
        </div>
      </Card>
    </div>
  );
}

function ToggleButtonShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgSelected, setPgSelected] = useState(false);
  const [pgVariant, setPgVariant] = useState<"default" | "ghost">("default");
  const [pgSize, setPgSize] = useState<"sm" | "md" | "lg">("md");
  const [pgIconOnly, setPgIconOnly] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgFullWidth, setPgFullWidth] = useState(false);

  const resetPlayground = () => {
    setPgSelected(false);
    setPgVariant("default");
    setPgSize("md");
    setPgIconOnly(false);
    setPgDisabled(false);
    setPgFullWidth(false);
  };

  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ToggleButton 切换按钮</h2>
          <p className="docs-section-header__desc">
            双态开关按钮，点击可在未选中与选中（<code>aria-pressed</code> / <code>data-selected</code>）之间切换，支持受控/非受控、渲染属性 <code>children</code>、仅图标模式与通栏布局。
          </p>
        </div>
        <Badge tone="primary">Two-State</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换变体、尺寸与交互状态，点击左侧按钮体验双态切换反馈。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <ToggleButton
              variant={pgVariant}
              size={pgSize}
              isIconOnly={pgIconOnly}
              isDisabled={pgDisabled}
              fullWidth={pgFullWidth && !pgIconOnly}
              isSelected={pgSelected}
              onChange={setPgSelected}
              aria-label={pgIconOnly ? "收藏" : undefined}
            >
              {({ isSelected }) =>
                pgIconOnly ? (
                  <Bookmark size={16} fill={isSelected ? "currentColor" : "none"} />
                ) : (
                  <>
                    <Bookmark size={16} fill={isSelected ? "currentColor" : "none"} />
                    {isSelected ? "已收藏" : "点击收藏"}
                  </>
                )
              }
            </ToggleButton>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented" role="group" aria-label="切换按钮变体">
                    <button
                      type="button"
                      className={
                        pgVariant === "default"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgVariant("default")}
                    >
                      default
                    </button>
                    <button
                      type="button"
                      className={
                        pgVariant === "ghost"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgVariant("ghost")}
                    >
                      ghost
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="切换按钮尺寸"
                  >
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isIconOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isIconOnly"
                    aria-checked={pgIconOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgIconOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 默认" extra={<Badge>defaultSelected</Badge>}>
        <p className="docs-card-desc">
          点击按钮在未选中与选中态之间切换；通过 <code>defaultSelected</code> 设置非受控初始选中态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <ToggleButton>
              <Bold size={16} />
              加粗
            </ToggleButton>
            <ToggleButton defaultSelected>
              <Pin size={16} />
              已置顶
            </ToggleButton>
          </div>
        </div>
      </Card>

      <Card title="2. 变体" extra={<Badge>default · ghost</Badge>}>
        <p className="docs-card-desc">
          提供 <code>default</code> 与 <code>ghost</code> 两种视觉变体，选中态统一使用主色浅底与主色文字。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <ToggleButton variant="default">Default 未选中</ToggleButton>
              <ToggleButton variant="default" defaultSelected>
                Default 已选中
              </ToggleButton>
            </div>
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <ToggleButton variant="ghost">Ghost 未选中</ToggleButton>
              <ToggleButton variant="ghost" defaultSelected>
                Ghost 已选中
              </ToggleButton>
            </div>
          </div>
        </div>
      </Card>

      <Card title="3. 尺寸" extra={<Badge>sm · md · lg</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>（32px）、<code>md</code>（36px）、<code>lg</code>（40px）三种标准尺寸。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <ToggleButton size="sm">小号切换</ToggleButton>
            <ToggleButton size="md" defaultSelected>
              中号切换
            </ToggleButton>
            <ToggleButton size="lg">大号切换</ToggleButton>
          </div>
        </div>
      </Card>

      <Card title="4. 仅图标与渲染属性" extra={<Badge>isIconOnly · Render Props</Badge>}>
        <p className="docs-card-desc">
          启用 <code>isIconOnly</code> 呈现正圆图标按钮；通过 <code>children</code> 渲染函数读取 <code>isSelected</code> 动态切换图标样式。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <ToggleButton isIconOnly aria-label="喜欢">
              {({ isSelected }) => (
                <Heart size={16} fill={isSelected ? "currentColor" : "none"} />
              )}
            </ToggleButton>
            <ToggleButton isIconOnly variant="ghost" defaultSelected aria-label="收藏">
              {({ isSelected }) => (
                <Bookmark size={16} fill={isSelected ? "currentColor" : "none"} />
              )}
            </ToggleButton>
            <ToggleButton isIconOnly aria-label="静音切换">
              {({ isSelected }) =>
                isSelected ? <VolumeX size={16} /> : <Volume2 size={16} />
              }
            </ToggleButton>
          </div>
        </div>
      </Card>

      <Card title="5. 受控状态" extra={<Badge tone="primary">isSelected · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isSelected</code> 与 <code>onChange</code> 由外部状态控制切换行为。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ToggleButton
              isSelected={isBookmarked}
              onChange={setIsBookmarked}
            >
              {({ isSelected }) => (
                <>
                  <Bookmark size={16} fill={isSelected ? "currentColor" : "none"} />
                  {isSelected ? "已收藏" : "点击收藏"}
                </>
              )}
            </ToggleButton>
            <Badge tone={isBookmarked ? "primary" : "neutral"}>
              当前状态：{isBookmarked ? "已选中 (true)" : "未选中 (false)"}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsBookmarked((prev) => !prev)}
            >
              外部切换状态
            </Button>
          </div>
        </div>
      </Card>

      <Card title="6. 禁用状态" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isDisabled</code> 禁用切换交互，支持未选中禁用与已选中禁用两种状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <ToggleButton isDisabled>未选中禁用</ToggleButton>
            <ToggleButton isDisabled defaultSelected>
              已选中禁用
            </ToggleButton>
          </div>
        </div>
      </Card>

      <Card title="7. 通栏切换按钮" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 使切换按钮占满容器宽度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 360 }}>
            <ToggleButton fullWidth>
              {({ isSelected }) => (isSelected ? "已开启自动同步" : "开启自动同步")}
            </ToggleButton>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ToggleButtonGroupShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgMode, setPgMode] = useState<"single" | "multiple">("single");
  const [pgSize, setPgSize] = useState<"sm" | "md" | "lg">("md");
  const [pgOrientation, setPgOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [pgDetached, setPgDetached] = useState(false);
  const [pgDisallowEmpty, setPgDisallowEmpty] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgKeys, setPgKeys] = useState<Set<ToggleButtonGroupKey>>(() => new Set(["left"]));

  const resetPlayground = () => {
    setPgMode("single");
    setPgSize("md");
    setPgOrientation("horizontal");
    setPgDetached(false);
    setPgDisallowEmpty(true);
    setPgDisabled(false);
    setPgFullWidth(false);
    setPgKeys(new Set(["left"]));
  };

  const [controlledKeys, setControlledKeys] = useState<Set<ToggleButtonGroupKey>>(
    () => new Set(["center"]),
  );

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ToggleButtonGroup 切换按钮组</h2>
          <p className="docs-section-header__desc">
            将多个 <code>ToggleButton</code> 组合管理，支持单选/多选（<code>selectionMode</code>）、受控/非受控选择、禁止清空（<code>disallowEmptySelection</code>）、分离模式（<code>isDetached</code>）、方向切换与 <code>ToggleButtonGroup.Separator</code> 复合子组件分隔线。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换选择模式、尺寸、排列方向与分离状态，点击左侧按钮组体验交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div className="docs-demo-stage__center-stack" style={pgFullWidth && pgOrientation === "horizontal" ? { width: "100%" } : undefined}>
              {pgOrientation === "vertical" ? (
                <ToggleButtonGroup
                  selectionMode={pgMode}
                  size={pgSize}
                  orientation="vertical"
                  isDetached={pgDetached}
                  disallowEmptySelection={pgDisallowEmpty}
                  isDisabled={pgDisabled}
                  selectedKeys={pgKeys}
                  onSelectionChange={setPgKeys}
                >
                  <ToggleButton id="left" isIconOnly aria-label="左对齐">
                    <AlignLeft size={16} />
                  </ToggleButton>
                  {!pgDetached && <ToggleButtonGroup.Separator />}
                  <ToggleButton id="center" isIconOnly aria-label="居中">
                    <AlignCenter size={16} />
                  </ToggleButton>
                  {!pgDetached && <ToggleButtonGroup.Separator />}
                  <ToggleButton id="right" isIconOnly aria-label="右对齐">
                    <AlignRight size={16} />
                  </ToggleButton>
                </ToggleButtonGroup>
              ) : (
                <ToggleButtonGroup
                  selectionMode={pgMode}
                  size={pgSize}
                  orientation="horizontal"
                  isDetached={pgDetached}
                  disallowEmptySelection={pgDisallowEmpty}
                  isDisabled={pgDisabled}
                  fullWidth={pgFullWidth}
                  selectedKeys={pgKeys}
                  onSelectionChange={setPgKeys}
                >
                  <ToggleButton id="left">左对齐</ToggleButton>
                  {!pgDetached && <ToggleButtonGroup.Separator />}
                  <ToggleButton id="center">居中</ToggleButton>
                  {!pgDetached && <ToggleButtonGroup.Separator />}
                  <ToggleButton id="right">右对齐</ToggleButton>
                </ToggleButtonGroup>
              )}
              <Badge tone="primary">
                当前选中：{Array.from(pgKeys).join(", ") || "无"}
              </Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">selectionMode</span>
                  <div className="docs-playground__segmented" role="group" aria-label="选择模式">
                    <button
                      type="button"
                      className={
                        pgMode === "single"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => {
                        setPgMode("single");
                        const first = Array.from(pgKeys)[0];
                        setPgKeys(first ? new Set([first]) : new Set(["left"]));
                      }}
                    >
                      single
                    </button>
                    <button
                      type="button"
                      className={
                        pgMode === "multiple"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgMode("multiple")}
                    >
                      multiple
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="尺寸"
                  >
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
                  <span className="docs-playground__prop-label">orientation</span>
                  <div className="docs-playground__segmented" role="group" aria-label="排列方向">
                    <button
                      type="button"
                      className={
                        pgOrientation === "horizontal"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("horizontal")}
                    >
                      horizontal
                    </button>
                    <button
                      type="button"
                      className={
                        pgOrientation === "vertical"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("vertical")}
                    >
                      vertical
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDetached</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDetached"
                    aria-checked={pgDetached}
                    className="docs-playground__switch"
                    onClick={() => setPgDetached((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">disallowEmpty</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 disallowEmptySelection"
                    aria-checked={pgDisallowEmpty}
                    className="docs-playground__switch"
                    onClick={() => setPgDisallowEmpty((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 单选模式" extra={<Badge>selectionMode=&quot;single&quot;</Badge>}>
        <p className="docs-card-desc">
          默认单选模式，配合 <code>disallowEmptySelection</code> 确保始终至少保留一个选中项。
        </p>
        <div className="docs-demo-stage">
          <ToggleButtonGroup
            selectionMode="single"
            disallowEmptySelection
            defaultSelectedKeys={["left"]}
          >
            <ToggleButton id="left">左对齐</ToggleButton>
            <ToggleButtonGroup.Separator />
            <ToggleButton id="center">居中</ToggleButton>
            <ToggleButtonGroup.Separator />
            <ToggleButton id="right">右对齐</ToggleButton>
          </ToggleButtonGroup>
        </div>
      </Card>

      <Card title="2. 多选模式" extra={<Badge>selectionMode=&quot;multiple&quot;</Badge>}>
        <p className="docs-card-desc">
          设置 <code>selectionMode=&quot;multiple&quot;</code> 允许同时选中多个切换按钮，常用于富文本格式工具栏。
        </p>
        <div className="docs-demo-stage">
          <ToggleButtonGroup
            selectionMode="multiple"
            defaultSelectedKeys={["bold", "underline"]}
          >
            <ToggleButton id="bold" isIconOnly aria-label="加粗">
              <Bold size={16} />
            </ToggleButton>
            <ToggleButtonGroup.Separator />
            <ToggleButton id="italic" isIconOnly aria-label="斜体">
              <Italic size={16} />
            </ToggleButton>
            <ToggleButtonGroup.Separator />
            <ToggleButton id="underline" isIconOnly aria-label="下划线">
              <Underline size={16} />
            </ToggleButton>
          </ToggleButtonGroup>
        </div>
      </Card>

      <Card title="3. 受控选择" extra={<Badge tone="primary">selectedKeys · onSelectionChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>selectedKeys</code> 与 <code>onSelectionChange</code> 实时同步选中项集合。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ToggleButtonGroup
              selectionMode="single"
              disallowEmptySelection
              selectedKeys={controlledKeys}
              onSelectionChange={setControlledKeys}
            >
              <ToggleButton id="left">左对齐</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="center">居中</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="right">右对齐</ToggleButton>
            </ToggleButtonGroup>
            <Badge tone="primary">
              当前选中：{Array.from(controlledKeys).join(", ") || "无"}
            </Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledKeys(new Set(["right"]))}
              >
                切至右对齐
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledKeys(new Set(["center"]))}
              >
                重置居中
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card title="4. 尺寸" extra={<Badge>sm · md · lg</Badge>}>
        <p className="docs-card-desc">
          通过 <code>size</code> 统一透传 <code>sm</code>（32px）、<code>md</code>（36px）、<code>lg</code>（40px）给所有子切换按钮。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ToggleButtonGroup size="sm" defaultSelectedKeys={["day"]}>
              <ToggleButton id="day">日</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="week">周</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="month">月</ToggleButton>
            </ToggleButtonGroup>
            <ToggleButtonGroup size="md" defaultSelectedKeys={["week"]}>
              <ToggleButton id="day">日</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="week">周</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="month">月</ToggleButton>
            </ToggleButtonGroup>
            <ToggleButtonGroup size="lg" defaultSelectedKeys={["month"]}>
              <ToggleButton id="day">日</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="week">周</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="month">月</ToggleButton>
            </ToggleButtonGroup>
          </div>
        </div>
      </Card>

      <Card title="5. 分离模式" extra={<Badge>isDetached</Badge>}>
        <p className="docs-card-desc">
          启用 <code>isDetached</code> 使组内按钮各自保持独立圆角与间距（<code>--spacing-xs</code>）。
        </p>
        <div className="docs-demo-stage">
          <ToggleButtonGroup
            selectionMode="multiple"
            isDetached
            defaultSelectedKeys={["bold"]}
          >
            <ToggleButton id="bold" isIconOnly aria-label="加粗">
              <Bold size={16} />
            </ToggleButton>
            <ToggleButton id="italic" isIconOnly aria-label="斜体">
              <Italic size={16} />
            </ToggleButton>
            <ToggleButton id="underline" isIconOnly aria-label="下划线">
              <Underline size={16} />
            </ToggleButton>
          </ToggleButtonGroup>
        </div>
      </Card>

      <Card title="6. 方向" extra={<Badge>orientation</Badge>}>
        <p className="docs-card-desc">
          图标切换按钮组支持 <code>horizontal</code>（默认水平）与 <code>vertical</code>（垂直堆叠）两种方向。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <ToggleButtonGroup
              orientation="horizontal"
              disallowEmptySelection
              defaultSelectedKeys={["align-left"]}
            >
              <ToggleButton id="align-left" isIconOnly aria-label="左对齐">
                <AlignLeft size={16} />
              </ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="align-center" isIconOnly aria-label="居中对齐">
                <AlignCenter size={16} />
              </ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="align-right" isIconOnly aria-label="右对齐">
                <AlignRight size={16} />
              </ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="align-justify" isIconOnly aria-label="两端对齐">
                <AlignJustify size={16} />
              </ToggleButton>
            </ToggleButtonGroup>

            <ToggleButtonGroup
              orientation="vertical"
              disallowEmptySelection
              defaultSelectedKeys={["align-center"]}
            >
              <ToggleButton id="align-left" isIconOnly aria-label="左对齐">
                <AlignLeft size={16} />
              </ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="align-center" isIconOnly aria-label="居中对齐">
                <AlignCenter size={16} />
              </ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="align-right" isIconOnly aria-label="右对齐">
                <AlignRight size={16} />
              </ToggleButton>
            </ToggleButtonGroup>
          </div>
        </div>
      </Card>

      <Card title="7. 禁用状态" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用整组切换按钮，并可在子按钮上通过 <code>isDisabled={"{false}"}</code> 保留单个可操作项。
        </p>
        <div className="docs-demo-stage">
          <ToggleButtonGroup isDisabled defaultSelectedKeys={["second"]}>
            <ToggleButton id="first">已禁用</ToggleButton>
            <ToggleButtonGroup.Separator />
            <ToggleButton id="second" isDisabled={false}>
              正常操作
            </ToggleButton>
            <ToggleButtonGroup.Separator />
            <ToggleButton id="third">已禁用</ToggleButton>
          </ToggleButtonGroup>
        </div>
      </Card>

      <Card title="8. 通栏切换按钮组" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 使切换按钮组撑满容器并等宽分布。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 440 }}>
            <ToggleButtonGroup
              fullWidth
              disallowEmptySelection
              defaultSelectedKeys={["overview"]}
            >
              <ToggleButton id="overview">概览</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="analytics">数据分析</ToggleButton>
              <ToggleButtonGroup.Separator />
              <ToggleButton id="settings">配置项</ToggleButton>
            </ToggleButtonGroup>
          </div>
        </div>
      </Card>
    </div>
  );
}

function CheckboxShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgSelected, setPgSelected] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgIndeterminate, setPgIndeterminate] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);

  const resetPlayground = () => {
    setPgSelected(false);
    setPgDisabled(false);
    setPgIndeterminate(false);
    setPgInvalid(false);
    setPgReadOnly(false);
  };

  // 半选联动状态
  const [items, setItems] = useState({ tokens: true, components: false });
  const allSelected = items.tokens && items.components;
  const isIndeterminate = (items.tokens || items.components) && !allSelected;

  // 受控示例状态
  const [controlledAgreed, setControlledAgreed] = useState(true);

  // 表单集成示例状态
  const [formTerms, setFormTerms] = useState(false);
  const [formNewsletter, setFormNewsletter] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formTerms) {
      setFormError("请先阅读并勾选同意服务条款与隐私政策");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    const payload = {
      terms: formData.get("terms") ?? "off",
      newsletter: formData.get("newsletter") ?? "off",
    };
    setFormError(null);
    setFormResult(`提交成功：terms=${payload.terms}，newsletter=${payload.newsletter}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Checkbox 复选框</h2>
          <p className="docs-section-header__desc">
            允许用户在多个选项中进行单选或多选，或用于开关式的单项确认操作（如同意服务条款）。支持默认、禁用、半选、带描述、无效校验、受控及表单集成等场景。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性开关实时调整复选框状态，直接点击左侧预览区体验交互反馈。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Checkbox
              name="playground-terms"
              value="accepted"
              isSelected={pgSelected}
              isDisabled={pgDisabled}
              isIndeterminate={pgIndeterminate}
              isInvalid={pgInvalid}
              isReadOnly={pgReadOnly}
              onChange={(checked) => {
                if (pgIndeterminate) setPgIndeterminate(false);
                setPgSelected(checked);
              }}
            >
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                接受条款与条件
              </Checkbox.Content>
            </Checkbox>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isIndeterminate</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isIndeterminate"
                    aria-checked={pgIndeterminate}
                    className="docs-playground__switch"
                    onClick={() => setPgIndeterminate((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          最基础的复选框组合，支持未选与 <code>defaultSelected</code> 默认已选状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <Checkbox name="default-terms" value="accepted">
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                接受条款与条件
              </Checkbox.Content>
            </Checkbox>

            <Checkbox defaultSelected name="default-remember" value="yes">
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                默认已勾选
              </Checkbox.Content>
            </Checkbox>
          </div>
        </div>
      </Card>

      {/* 2. 禁用 */}
      <Card title="2. 禁用" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用交互，支持未选、半选与已选三种禁用态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <Checkbox isDisabled>
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                未选禁用
              </Checkbox.Content>
            </Checkbox>

            <Checkbox isDisabled isIndeterminate>
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                半选禁用
              </Checkbox.Content>
            </Checkbox>

            <Checkbox isDisabled defaultSelected>
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                已选禁用
              </Checkbox.Content>
            </Checkbox>
          </div>
        </div>
      </Card>

      {/* 3. 半选 */}
      <Card title="3. 半选" extra={<Badge>isIndeterminate</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isIndeterminate</code> 表达部分选中状态，适用于全选与子项联动场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <Checkbox
              isSelected={allSelected}
              isIndeterminate={isIndeterminate}
              onChange={(checked) => setItems({ tokens: checked, components: checked })}
            >
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                全选设计系统模块
              </Checkbox.Content>
            </Checkbox>

            <div
              className="docs-demo-stage__stack"
              style={{ paddingLeft: "var(--spacing-lg)", gap: "var(--spacing-sm)" }}
            >
              <Checkbox
                isSelected={items.tokens}
                onChange={(checked) => setItems((prev) => ({ ...prev, tokens: checked }))}
              >
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  设计基础 Token
                </Checkbox.Content>
              </Checkbox>

              <Checkbox
                isSelected={items.components}
                onChange={(checked) => setItems((prev) => ({ ...prev, components: checked }))}
              >
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  React 组件库
                </Checkbox.Content>
              </Checkbox>
            </div>
          </div>
        </div>
      </Card>

      {/* 4. 带描述 */}
      <Card title="4. 带描述" extra={<Badge>Description</Badge>}>
        <p className="docs-card-desc">
          配合 <code>Description</code> 为复选框补充辅助说明文案，提升配置项可读性。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <div className="docs-checkbox-desc-item">
              <Checkbox defaultSelected name="desc-security" value="enabled">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  接收安全告警通知
                </Checkbox.Content>
              </Checkbox>
              <div className="docs-checkbox-desc-item__desc">
                <Description>当账号出现异常登录或权限变更时立即发送邮件提醒。</Description>
              </div>
            </div>

            <div className="docs-checkbox-desc-item">
              <Checkbox name="desc-changelog" value="enabled">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  订阅产品更新日志
                </Checkbox.Content>
              </Checkbox>
              <div className="docs-checkbox-desc-item__desc">
                <Description>每月接收一次设计系统版本发布与组件优化摘要。</Description>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 5. 无效 */}
      <Card title="5. 无效" extra={<Badge tone="danger">isInvalid</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isInvalid</code> 展示校验失败态（危险色），可配合 <code>FieldError</code> 提示错误原因。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <div className="docs-checkbox-desc-item">
              <Checkbox isInvalid isRequired>
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  同意服务条款与隐私政策（未选无效）
                </Checkbox.Content>
              </Checkbox>
              <div className="docs-checkbox-desc-item__desc">
                <FieldError>请先同意服务条款后再继续操作。</FieldError>
              </div>
            </div>

            <Checkbox isInvalid defaultSelected>
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                已选状态下的无效校验
              </Checkbox.Content>
            </Checkbox>
          </div>
        </div>
      </Card>

      {/* 6. 受控 */}
      <Card title="6. 受控" extra={<Badge tone="primary">isSelected · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isSelected</code> 与 <code>onChange</code> 由外部状态受控管理，并支持程序化切换。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Checkbox
              name="controlled-terms"
              value="accepted"
              isSelected={controlledAgreed}
              onChange={setControlledAgreed}
            >
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                我已阅读并同意服务条款
              </Checkbox.Content>
            </Checkbox>

            <Badge tone={controlledAgreed ? "success" : "neutral"}>
              当前状态：{controlledAgreed ? "已勾选 (true)" : "未勾选 (false)"}
            </Badge>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setControlledAgreed((prev) => !prev)}
            >
              切换勾选状态
            </Button>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          通过 <code>name</code>、<code>value</code> 与 <code>isRequired</code> 接入原生表单提交与校验流程。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            onSubmit={handleFormSubmit}
            noValidate
          >
            <div className="docs-checkbox-desc-item">
              <Checkbox
                name="terms"
                value="accepted"
                isRequired
                isSelected={formTerms}
                isInvalid={Boolean(formError)}
                onChange={(checked) => {
                  setFormTerms(checked);
                  if (checked) setFormError(null);
                }}
              >
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  同意服务条款与隐私政策（必填）
                </Checkbox.Content>
              </Checkbox>
              {formError && (
                <div className="docs-checkbox-desc-item__desc">
                  <FieldError>{formError}</FieldError>
                </div>
              )}
            </div>

            <Checkbox
              name="newsletter"
              value="subscribed"
              isSelected={formNewsletter}
              onChange={setFormNewsletter}
            >
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
                同步订阅企业级更新通知（选填）
              </Checkbox.Content>
            </Checkbox>

            <Button type="submit" variant="primary" size="sm">
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function CheckboxGroupShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState<string[]>(["coding"]);
  const [pgOrientation, setPgOrientation] = useState<"vertical" | "horizontal">("vertical");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);

  const resetPlayground = () => {
    setPgValue(["coding"]);
    setPgOrientation("vertical");
    setPgDisabled(false);
    setPgInvalid(false);
    setPgReadOnly(false);
    setPgRequired(false);
  };

  // 受控示例状态
  const [selectedChannels, setSelectedChannels] = useState<string[]>(["email"]);

  // 无效校验示例状态
  const [requiredTopics, setRequiredTopics] = useState<string[]>([]);
  const isTopicsInvalid = requiredTopics.length === 0;

  // 表单集成示例状态
  const [formFeatures, setFormFeatures] = useState<string[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleGroupFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formFeatures.length === 0) {
      setFormError("请至少选择一项需要开通的功能模块");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    const values = formData.getAll("features").map(String);
    setFormError(null);
    setFormResult(`提交成功：features=[${values.join(", ")}]`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">CheckboxGroup 复选框组</h2>
          <p className="docs-section-header__desc">
            将多个相关复选框组织为一组，允许用户在列表中同时选择多项。统一管理多选值、排列方向（垂直/水平）、整组禁用、只读与表单校验状态。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换排列方向与组状态，直接在左侧预览区体验多选交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <CheckboxGroup
              name="pg-interests"
              value={pgValue}
              onChange={setPgValue}
              orientation={pgOrientation}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              isReadOnly={pgReadOnly}
              isRequired={pgRequired}
            >
              <Label>选择关注领域</Label>
              <Description>可多选，用于为你定制内容推送。</Description>
              <Checkbox value="coding">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  前端工程
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="design">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  设计系统
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="ai">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  AI 交互
                </Checkbox.Content>
              </Checkbox>
              <FieldError>请至少选择一个关注领域。</FieldError>
            </CheckboxGroup>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">orientation</span>
                  <div className="docs-playground__segmented" role="group" aria-label="排列方向">
                    <button
                      type="button"
                      className={
                        pgOrientation === "vertical"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("vertical")}
                    >
                      vertical
                    </button>
                    <button
                      type="button"
                      className={
                        pgOrientation === "horizontal"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("horizontal")}
                    >
                      horizontal
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认垂直排列，通过 <code>defaultValue</code> 设置初始勾选值，支持为整组与单个选项配置 <code>Description</code>。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <CheckboxGroup name="interests" defaultValue={["design"]}>
              <Label>选择关注领域</Label>
              <Description>可多选，用于为你定制设计系统更新推送。</Description>

              <Checkbox value="design">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  设计基础与 Token
                </Checkbox.Content>
                <Description>色彩、排版、圆角、间距与阴影规范</Description>
              </Checkbox>

              <Checkbox value="react">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  React 组件库
                </Checkbox.Content>
                <Description>无障碍交互与复合子组件实践</Description>
              </Checkbox>

              <Checkbox value="patterns">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  页面工程模板
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>
          </div>
        </div>
      </Card>

      {/* 2. 水平布局 */}
      <Card title="2. 水平布局" extra={<Badge>orientation=&quot;horizontal&quot;</Badge>}>
        <p className="docs-card-desc">
          设置 <code>orientation=&quot;horizontal&quot;</code> 使复选框水平排列，标题与说明文字自动保持整行占位。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <CheckboxGroup
              name="platforms"
              orientation="horizontal"
              defaultValue={["web", "desktop"]}
            >
              <Label>发布平台</Label>
              <Description>选择本次版本需要同步发布的目标端。</Description>
              <Checkbox value="web">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  Web 端
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="desktop">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  桌面端
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="mobile">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  移动端
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>
          </div>
        </div>
      </Card>

      {/* 3. 禁用 */}
      <Card title="3. 禁用" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用整个选项组，或在单个 <code>Checkbox</code> 上单独禁用某一项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <CheckboxGroup
              name="disabled-group"
              isDisabled
              defaultValue={["enabled-a"]}
            >
              <Label>功能模块（整组禁用）</Label>
              <Description>当前权限等级下不可修改功能开关。</Description>
              <Checkbox value="enabled-a">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  已选禁用项
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="enabled-b">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  未选禁用项
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>
          </div>
        </div>
      </Card>

      {/* 4. 只读 */}
      <Card title="4. 只读" extra={<Badge>isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isReadOnly</code> 锁定选项组，保持清晰可读但禁止更改勾选结果。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <CheckboxGroup
              name="readonly-group"
              isReadOnly
              defaultValue={["standard"]}
            >
              <Label>已订阅套餐版本</Label>
              <Description>如需变更版本请联系企业管理员。</Description>
              <Checkbox value="standard">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  标准版
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="enterprise">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  企业版
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>
          </div>
        </div>
      </Card>

      {/* 5. 无效 */}
      <Card title="5. 无效" extra={<Badge tone="danger">isInvalid · FieldError</Badge>}>
        <p className="docs-card-desc">
          结合 <code>isRequired</code>、<code>isInvalid</code> 与 <code>FieldError</code>；未勾选任何项时自动显示错误提示与危险色复选框，勾选后自动通过校验。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <CheckboxGroup
              name="topics"
              isRequired
              isInvalid={isTopicsInvalid}
              value={requiredTopics}
              onChange={setRequiredTopics}
            >
              <Label>必选权限范围</Label>
              <Checkbox value="read">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  读取权限
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="write">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  写入权限
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="admin">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  管理权限
                </Checkbox.Content>
              </Checkbox>
              <FieldError>请至少选择一项权限范围。</FieldError>
            </CheckboxGroup>
          </div>
        </div>
      </Card>

      {/* 6. 受控 */}
      <Card title="6. 受控" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控管理多选结果，支持外部程序化全选或清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <CheckboxGroup
              name="channels"
              value={selectedChannels}
              onChange={setSelectedChannels}
            >
              <Label>通知渠道</Label>
              <Checkbox value="email">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  邮件通知
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="sms">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  短信提醒
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="webhook">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  Webhook 回调
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>

            <Badge tone="primary">
              当前已选：{selectedChannels.length > 0 ? selectedChannels.join(", ") : "无"}
            </Badge>

            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelectedChannels(["email", "sms", "webhook"])}
              >
                全选
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSelectedChannels([])}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          在原生 <code>&lt;form&gt;</code> 中使用 <code>name</code> 与 <code>isRequired</code>，统一提交多选字段并进行必填校验。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            onSubmit={handleGroupFormSubmit}
            noValidate
          >
            <CheckboxGroup
              name="features"
              isRequired
              isInvalid={Boolean(formError)}
              value={formFeatures}
              onChange={(next) => {
                setFormFeatures(next);
                if (next.length > 0) setFormError(null);
              }}
            >
              <Label>选择需开通的企业能力（必选）</Label>
              <Description>提交后将立即为当前工作空间启用对应能力。</Description>
              <Checkbox value="sso">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  SSO 单点登录
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="audit">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  操作审计日志
                </Checkbox.Content>
              </Checkbox>
              <Checkbox value="api">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  OpenAPI 接入
                </Checkbox.Content>
              </Checkbox>
              <FieldError>{formError}</FieldError>
            </CheckboxGroup>

            <Button type="submit" variant="primary" size="sm">
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function DescriptionShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgHost, setPgHost] = useState<"textfield" | "group" | "standalone">("textfield");
  const [pgShowError, setPgShowError] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);

  const resetPlayground = () => {
    setPgHost("textfield");
    setPgShowError(false);
    setPgDisabled(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Description 描述</h2>
          <p className="docs-section-header__desc">
            为表单字段与交互控件提供辅助说明、输入格式提示与上下文引导的语义化描述基元，可独立使用或无缝嵌套在 <code>TextField</code>、<code>CheckboxGroup</code>、<code>RadioGroup</code>、<code>NumberField</code> 与 <code>SearchField</code> 中。
          </p>
        </div>
        <Badge tone="primary">Primitive</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换宿主组件场景与状态开关，实时观察 <code>Description</code> 在不同上下文中的排版层次。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            {pgHost === "textfield" && (
              <TextField
                fullWidth
                isDisabled={pgDisabled}
                isInvalid={pgShowError}
                style={{ width: 280, maxWidth: "100%" }}
              >
                <Label>工作邮箱</Label>
                <Input type="email" placeholder="name@company.com" />
                <Description>我们仅在必要安全事件发生时向此邮箱发送通知。</Description>
                <FieldError>请输入有效的企业邮箱地址。</FieldError>
              </TextField>
            )}

            {pgHost === "group" && (
              <CheckboxGroup
                name="pg-desc-group"
                defaultValue={["email"]}
                isDisabled={pgDisabled}
                isInvalid={pgShowError}
              >
                <Label>通知方式</Label>
                <Description>可同时启用多项通知渠道。</Description>
                <Checkbox value="email">
                  <Checkbox.Content>
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    邮件通知
                  </Checkbox.Content>
                  <Description>适用于日报汇总与安全审计提醒</Description>
                </Checkbox>
                <FieldError>请至少保留一种有效通知方式。</FieldError>
              </CheckboxGroup>
            )}

            {pgHost === "standalone" && (
              <div
                className="docs-demo-stage__stack"
                style={{
                  width: 300,
                  maxWidth: "100%",
                  opacity: pgDisabled ? "var(--opacity-disabled)" : undefined,
                }}
              >
                <Description>
                  独立使用的描述文本：默认采用 12px / 20px 次级文本规范，适用于模块补充说明或表单区块引导。
                </Description>
                {pgShowError && <FieldError>关联校验失败提示文案示例。</FieldError>}
              </div>
            )}
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">context</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="展示场景"
                  >
                    {(["textfield", "group", "standalone"] as const).map((host) => (
                      <button
                        key={host}
                        type="button"
                        className={
                          pgHost === host
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgHost(host)}
                      >
                        {host === "textfield" ? "输入框" : host === "group" ? "选项组" : "独立"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgShowError}
                    className="docs-playground__switch"
                    onClick={() => setPgShowError((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认（搭配 TextField） */}
      <Card title="1. 默认" extra={<Badge>TextField</Badge>}>
        <p className="docs-card-desc">
          置于 <code>TextField</code> 内部，在输入框下方提供清晰的格式约束或隐私提示。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <TextField name="desc-email" type="email" fullWidth>
              <Label>电子邮箱</Label>
              <Input placeholder="name@example.com" />
              <Description>我们不会向第三方共享您的邮箱地址。</Description>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 2. 搭配选项组 */}
      <Card title="2. 搭配选项组" extra={<Badge>CheckboxGroup · RadioGroup</Badge>}>
        <p className="docs-card-desc">
          支持作为整组说明文案，也可嵌套在单个 <code>Checkbox</code> 或 <code>Radio</code> 中自动与选项标题左对齐。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <RadioGroup name="desc-plan" defaultValue="pro">
              <Label>选择服务方案</Label>
              <Description>所有方案均支持随时升级或按月结算。</Description>
              <Radio value="starter">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  基础版
                </Radio.Content>
                <Description>适合个人开发者与轻量级原型项目</Description>
              </Radio>
              <Radio value="pro">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  专业版
                </Radio.Content>
                <Description>提供完整组件规范、Token 同步与团队协作支持</Description>
              </Radio>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* 3. 搭配数值与搜索组件 */}
      <Card title="3. 搭配数值与搜索组件" extra={<Badge>NumberField · SearchField</Badge>}>
        <p className="docs-card-desc">
          在 <code>NumberField</code> 与 <code>SearchField</code> 中补充边界范围与快捷操作指引。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <NumberField fullWidth defaultValue={16} minValue={1} maxValue={64}>
              <Label>并发数</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <Description>建议设置在 1 ~ 64 之间以平衡吞吐与成本。</Description>
            </NumberField>

            <SearchField fullWidth>
              <Label>快捷搜索</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="输入关键词..." />
                <SearchField.ClearButton />
              </SearchField.Group>
              <Description>按 Enter 提交检索，按 Esc 一键清空输入。</Description>
            </SearchField>
          </div>
        </div>
      </Card>

      {/* 4. 与错误提示共存 */}
      <Card title="4. 与错误提示共存" extra={<Badge tone="danger">Description · FieldError</Badge>}>
        <p className="docs-card-desc">
          当表单校验失败时，<code>Description</code> 保持中性次级色提供常态指引，<code>FieldError</code> 以危险色高亮呈现错误原因。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <TextField name="desc-slug" fullWidth isRequired isInvalid defaultValue="My Workspace!">
              <Label>工作空间标识</Label>
              <Input />
              <Description>仅允许小写英文字母、数字与连字符（-）。</Description>
              <FieldError>检测到非法字符或大写字母，请修改后重试。</FieldError>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 5. 富文本与自定义样式 */}
      <Card title="5. 富文本与自定义样式" extra={<Badge>ReactNode · className</Badge>}>
        <p className="docs-card-desc">
          <code>children</code> 支持传入行内代码或富文本节点，同时支持通过 <code>className</code> / <code>style</code> 按需微调样式。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField name="desc-token" fullWidth>
              <Label>自定义 CSS 变量前缀</Label>
              <Input defaultValue="nd" />
              <Description>
                生成的变量将形如 <code>--nd-color-primary</code>，修改后需重新构建 <code>@next-design/tokens</code>。
              </Description>
            </TextField>
          </div>
        </div>
      </Card>
    </div>
  );
}

function FieldErrorShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgContext, setPgContext] = useState<"textfield" | "group" | "standalone">("textfield");
  const [pgInvalid, setPgInvalid] = useState(true);
  const [pgWithIcon, setPgWithIcon] = useState(false);

  const resetPlayground = () => {
    setPgContext("textfield");
    setPgInvalid(true);
    setPgWithIcon(false);
  };

  // 实时校验示例状态
  const [username, setUsername] = useState("ab");
  const isUsernameInvalid = username.trim().length < 3;

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">FieldError 错误信息</h2>
          <p className="docs-section-header__desc">
            专用于表单字段的校验错误提示组件，自动绑定父级 <code>TextField</code>、<code>CheckboxGroup</code>、<code>RadioGroup</code>、<code>NumberField</code> 与 <code>SearchField</code> 的 <code>isInvalid</code> 上下文状态，校验失败时自动展示带有 <code>role=&quot;alert&quot;</code> 的危险色提示。
          </p>
        </div>
        <Badge tone="primary">Primitive</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换宿主表单容器、<code>isInvalid</code> 状态与前置图标，体验 <code>FieldError</code> 的自动显隐联动。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            {pgContext === "textfield" && (
              <TextField
                fullWidth
                isRequired
                isInvalid={pgInvalid}
                defaultValue="invalid@"
                style={{ width: 280, maxWidth: "100%" }}
              >
                <Label>企业邮箱</Label>
                <Input type="email" placeholder="name@company.com" />
                <FieldError>
                  {pgWithIcon && <CircleX size={14} aria-hidden="true" />}
                  请输入有效的企业邮箱地址。
                </FieldError>
              </TextField>
            )}

            {pgContext === "group" && (
              <CheckboxGroup
                name="pg-fe-group"
                isRequired
                isInvalid={pgInvalid}
              >
                <Label>权限范围</Label>
                <Checkbox value="read">
                  <Checkbox.Content>
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    读取权限
                  </Checkbox.Content>
                </Checkbox>
                <Checkbox value="write">
                  <Checkbox.Content>
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    写入权限
                  </Checkbox.Content>
                </Checkbox>
                <FieldError>
                  {pgWithIcon && <CircleX size={14} aria-hidden="true" />}
                  请至少选择一项权限范围。
                </FieldError>
              </CheckboxGroup>
            )}

            {pgContext === "standalone" && (
              <div className="docs-demo-stage__center-stack">
                {pgInvalid ? (
                  <FieldError>
                    {pgWithIcon && <CircleX size={14} aria-hidden="true" />}
                    独立使用的错误提示：输入内容不符合校验规则。
                  </FieldError>
                ) : (
                  <Badge tone="success">当前校验通过，无错误提示</Badge>
                )}
              </div>
            )}
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">context</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="展示场景"
                  >
                    {(["textfield", "group", "standalone"] as const).map((ctx) => (
                      <button
                        key={ctx}
                        type="button"
                        className={
                          pgContext === ctx
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgContext(ctx)}
                      >
                        {ctx === "textfield" ? "输入框" : ctx === "group" ? "选项组" : "独立"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">withIcon</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 withIcon"
                    aria-checked={pgWithIcon}
                    className="docs-playground__switch"
                    onClick={() => setPgWithIcon((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认（搭配 TextField） */}
      <Card title="1. 默认" extra={<Badge tone="danger">TextField · isInvalid</Badge>}>
        <p className="docs-card-desc">
          在 <code>TextField</code> 内部，<code>FieldError</code> 自动读取父级 <code>isInvalid</code> 状态决定是否渲染，无需额外手写条件判断。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <TextField fullWidth isRequired isInvalid defaultValue="ab">
              <Label>用户名</Label>
              <Input placeholder="请输入用户名" />
              <FieldError>用户名长度至少需要 3 个字符。</FieldError>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 2. 实时校验联动 */}
      <Card title="2. 实时校验联动" extra={<Badge tone="primary">Dynamic Validation</Badge>}>
        <p className="docs-card-desc">
          输入 3 个及以上字符后，<code>TextField</code> 的 <code>isInvalid</code> 变为 <code>false</code>，<code>FieldError</code> 自动隐藏。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 300 }}>
            <TextField
              fullWidth
              isRequired
              isInvalid={isUsernameInvalid}
              value={username}
              onChange={setUsername}
            >
              <Label>项目代号</Label>
              <Input placeholder="至少输入 3 个字符..." />
              <FieldError>项目代号不能少于 3 个字符。</FieldError>
            </TextField>
            <Badge tone={isUsernameInvalid ? "danger" : "success"}>
              {isUsernameInvalid ? "校验未通过" : "校验通过"}
            </Badge>
          </div>
        </div>
      </Card>

      {/* 3. 搭配选项组与数值组件 */}
      <Card title="3. 搭配选项组与数值组件" extra={<Badge>RadioGroup · NumberField</Badge>}>
        <p className="docs-card-desc">
          同样自动感知 <code>CheckboxGroup</code>、<code>RadioGroup</code>、<code>NumberField</code> 与 <code>SearchField</code> 的 <code>isInvalid</code> 状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <RadioGroup name="fe-billing" isRequired isInvalid>
              <Label>计费方式</Label>
              <Radio value="monthly">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  按月付费
                </Radio.Content>
              </Radio>
              <Radio value="yearly">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  按年付费
                </Radio.Content>
              </Radio>
              <FieldError>请选择一种计费方式。</FieldError>
            </RadioGroup>

            <NumberField fullWidth isRequired isInvalid defaultValue={50} minValue={0}>
              <Label>最低配额（≥ 100）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <FieldError>配额数值不能低于 100。</FieldError>
            </NumberField>
          </div>
        </div>
      </Card>

      {/* 4. 带图标提示 */}
      <Card title="4. 带图标提示" extra={<Badge>With Icon</Badge>}>
        <p className="docs-card-desc">
          支持在 <code>FieldError</code> 内前置 <code>lucide-react</code> 警示图标，强化错误视觉辨识度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField fullWidth isInvalid defaultValue="sk_expired_001">
              <Label>API 密钥</Label>
              <Input />
              <FieldError>
                <CircleX size={14} aria-hidden="true" />
                密钥已失效，请重新生成有效凭证。
              </FieldError>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 5. 与 Description 共存 */}
      <Card title="5. 与 Description 共存" extra={<Badge>Description · FieldError</Badge>}>
        <p className="docs-card-desc">
          <code>Description</code> 提供常态格式指引，<code>FieldError</code> 仅在 <code>isInvalid</code> 时以危险色高亮呈现错误原因。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField fullWidth isRequired isInvalid defaultValue="http://insecure.local">
              <Label>Webhook 地址</Label>
              <Input />
              <Description>用于接收构建完成与告警推送事件。</Description>
              <FieldError>仅支持 HTTPS 协议的安全回调地址。</FieldError>
            </TextField>
          </div>
        </div>
      </Card>
    </div>
  );
}

function FieldsetShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgShowActions, setPgShowActions] = useState(true);
  const [pgSaved, setPgSaved] = useState(false);

  const resetPlayground = () => {
    setPgDisabled(false);
    setPgShowActions(true);
    setPgSaved(false);
  };

  // 多字段集表单状态
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleMultiFieldsetSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("displayName") ?? "").trim() || "未填写";
    const channels = formData.getAll("notify").map(String);
    setFormResult(
      `已保存配置：昵称=${name}，通知渠道=[${channels.length > 0 ? channels.join(", ") : "无"}]`,
    );
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Fieldset 字段集</h2>
          <p className="docs-section-header__desc">
            用于将语义相关的表单控件、分组标题、说明与操作栏组织在一起的复合容器（<code>Fieldset.Legend</code>、<code>Fieldset.Group</code>、<code>Fieldset.Actions</code>），支持通过 <code>disabled</code> 一次性禁用整组字段与操作。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换整组禁用与操作栏显隐，直接在左侧预览区体验垂直分组表单交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Fieldset
              disabled={pgDisabled}
              style={{ width: "100%", maxWidth: 360 }}
            >
              <Fieldset.Legend>个人资料设置</Fieldset.Legend>
              <Description>更新您在工作空间中对外展示的基本信息。</Description>
              <Fieldset.Group>
                <TextField fullWidth name="pg-name">
                  <Label>姓名</Label>
                  <Input defaultValue="张明" placeholder="请输入姓名" />
                </TextField>
                <TextField fullWidth name="pg-email" type="email">
                  <Label>邮箱</Label>
                  <Input defaultValue="zhangming@company.com" placeholder="name@company.com" />
                </TextField>
              </Fieldset.Group>
              {pgShowActions && (
                <Fieldset.Actions>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => setPgSaved(true)}
                  >
                    保存更改
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setPgSaved(false)}
                  >
                    取消
                  </Button>
                  {pgSaved && <Badge tone="success">已保存</Badge>}
                </Fieldset.Actions>
              )}
            </Fieldset>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">disabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 disabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">actions</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换操作栏显示"
                    aria-checked={pgShowActions}
                    className="docs-playground__switch"
                    onClick={() => setPgShowActions((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Legend · Group · Actions</Badge>}>
        <p className="docs-card-desc">
          组合 <code>Fieldset.Legend</code>、<code>Description</code>、<code>Fieldset.Group</code> 与 <code>Fieldset.Actions</code> 构建结构清晰的设置区块。
        </p>
        <div className="docs-demo-stage">
          <Fieldset style={{ width: "100%", maxWidth: 420 }}>
            <Fieldset.Legend>个人资料</Fieldset.Legend>
            <Description>填写基础账号信息与个人简介。</Description>
            <Fieldset.Group>
              <TextField fullWidth name="profile-name">
                <Label>姓名</Label>
                <Input placeholder="请输入您的姓名" />
              </TextField>
              <TextField fullWidth name="profile-email" type="email">
                <Label>联系邮箱</Label>
                <Input placeholder="name@example.com" />
              </TextField>
              <TextField fullWidth name="profile-bio">
                <Label>个人简介</Label>
                <TextArea rows={3} placeholder="简要介绍您的专业方向..." />
              </TextField>
            </Fieldset.Group>
            <Fieldset.Actions>
              <Button size="sm" variant="primary">
                保存设置
              </Button>
              <Button size="sm" variant="outline">
                取消
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </div>
      </Card>

      {/* 2. 整组禁用 */}
      <Card title="2. 整组禁用" extra={<Badge>disabled</Badge>}>
        <p className="docs-card-desc">
          在 <code>Fieldset</code> 上设置 <code>disabled</code>，可一次性禁用内部所有输入控件与操作按钮。
        </p>
        <div className="docs-demo-stage">
          <Fieldset disabled style={{ width: "100%", maxWidth: 420 }}>
            <Fieldset.Legend>安全策略（已锁定）</Fieldset.Legend>
            <Description>当前安全策略由企业管理员统一管理，暂不支持个人修改。</Description>
            <Fieldset.Group>
              <TextField fullWidth name="sso-domain">
                <Label>SSO 登录域名</Label>
                <Input defaultValue="sso.company.com" />
              </TextField>
              <Checkbox defaultSelected name="enforce-2fa" value="on">
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  强制开启两步验证（2FA）
                </Checkbox.Content>
              </Checkbox>
            </Fieldset.Group>
            <Fieldset.Actions>
              <Button size="sm" variant="primary">
                更新策略
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </div>
      </Card>

      {/* 3. 多字段集表单集成 */}
      <Card title="3. 多字段集表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          在同一个 <code>&lt;form&gt;</code> 中组合多个 <code>Fieldset</code> 清晰划分不同业务区块，统一提交表单数据。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            style={{ width: "100%", maxWidth: 440, gap: "var(--spacing-lg)" }}
            onSubmit={handleMultiFieldsetSubmit}
          >
            <Fieldset style={{ width: "100%" }}>
              <Fieldset.Legend>账号信息</Fieldset.Legend>
              <Fieldset.Group>
                <TextField fullWidth name="displayName" defaultValue="Antigravity">
                  <Label>显示昵称</Label>
                  <Input placeholder="请输入显示昵称" />
                </TextField>
              </Fieldset.Group>
            </Fieldset>

            <Fieldset style={{ width: "100%" }}>
              <Fieldset.Legend>通知偏好</Fieldset.Legend>
              <Fieldset.Group>
                <CheckboxGroup name="notify" defaultValue={["email"]}>
                  <Checkbox value="email">
                    <Checkbox.Content>
                      <Checkbox.Control>
                        <Checkbox.Indicator />
                      </Checkbox.Control>
                      邮件提醒
                    </Checkbox.Content>
                  </Checkbox>
                  <Checkbox value="webhook">
                    <Checkbox.Content>
                      <Checkbox.Control>
                        <Checkbox.Indicator />
                      </Checkbox.Control>
                      Webhook 推送
                    </Checkbox.Content>
                  </Checkbox>
                </CheckboxGroup>
              </Fieldset.Group>
              <Fieldset.Actions>
                <Button type="submit" size="sm" variant="primary">
                  保存全部配置
                </Button>
              </Fieldset.Actions>
            </Fieldset>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function FormShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgBehavior, setPgBehavior] = useState<"native" | "aria">("native");
  const [pgServerError, setPgServerError] = useState(false);
  const [pgSubmitted, setPgSubmitted] = useState<string | null>(null);

  const resetPlayground = () => {
    setPgBehavior("native");
    setPgServerError(false);
    setPgSubmitted(null);
  };

  // 服务端 / 自定义校验示例状态
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);

  const handleServerSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = String(formData.get("username") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    const nextErrors: Record<string, string> = {};
    if (!username) {
      nextErrors.username = "请输入用户名";
    } else if (username.toLowerCase() === "admin") {
      nextErrors.username = "该用户名已被系统保留，请更换其他名称";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "请输入有效的企业邮箱地址";
    }

    if (Object.keys(nextErrors).length > 0) {
      setServerErrors(nextErrors);
      setServerSuccess(null);
      return;
    }

    setServerErrors({});
    setServerSuccess(`校验通过：username=${username}，email=${email}`);
  };

  // 原生提交示例状态
  const [nativeResult, setNativeResult] = useState<string | null>(null);

  // 表单重置示例状态
  const [resetLog, setResetLog] = useState<string | null>(null);

  // 综合表单示例状态
  const [fullFormResult, setFullFormResult] = useState<string | null>(null);

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Form 表单</h2>
          <p className="docs-section-header__desc">
            统一管理表单提交、重置与校验行为的表单容器组件，支持原生 HTML（<code>native</code>）与 ARIA 自定义（<code>aria</code>）校验模式，并通过 <code>validationErrors</code> 将错误信息按字段 <code>name</code> 自动分发给 <code>TextField</code> 与 <code>FieldError</code>。
          </p>
        </div>
        <Badge tone="primary">Form</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换校验模式或模拟服务端 <code>validationErrors</code> 注入，在左侧填写并提交表单体验联动效果。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Form
              validationBehavior={pgBehavior}
              validationErrors={
                pgServerError
                  ? {
                      pgUsername: "服务端校验失败：该用户名已存在",
                      pgEmail: "服务端校验失败：邮箱域名不在企业白名单中",
                    }
                  : undefined
              }
              style={{ width: "100%", maxWidth: 340 }}
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                setPgSubmitted(
                  `提交成功：${String(data.get("pgUsername") ?? "")} (${String(data.get("pgEmail") ?? "")})`,
                );
              }}
              onReset={() => {
                setPgServerError(false);
                setPgSubmitted(null);
              }}
            >
              <TextField name="pgUsername" fullWidth isRequired>
                <Label>用户名</Label>
                <Input placeholder="请输入用户名" />
                <FieldError />
              </TextField>

              <TextField name="pgEmail" type="email" fullWidth isRequired>
                <Label>企业邮箱</Label>
                <Input placeholder="name@company.com" />
                <FieldError />
              </TextField>

              <div className="docs-row">
                <Button type="submit" size="sm" variant="primary">
                  提交
                </Button>
                <Button type="reset" size="sm" variant="outline">
                  重置
                </Button>
              </div>

              {pgSubmitted && <Badge tone="success">{pgSubmitted}</Badge>}
            </Form>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">validationBehavior</span>
                  <div className="docs-playground__segmented" role="group" aria-label="校验模式">
                    <button
                      type="button"
                      className={
                        pgBehavior === "native"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgBehavior("native")}
                    >
                      native
                    </button>
                    <button
                      type="button"
                      className={
                        pgBehavior === "aria"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgBehavior("aria")}
                    >
                      aria
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">validationErrors</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换服务端错误注入"
                    aria-checked={pgServerError}
                    className="docs-playground__switch"
                    onClick={() => {
                      setPgServerError((prev) => !prev);
                      setPgSubmitted(null);
                    }}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>validationBehavior=&quot;native&quot;</Badge>}>
        <p className="docs-card-desc">
          默认启用原生 HTML 表单校验，提交前自动检查必填项与邮箱格式，通过后收集 <code>FormData</code>。
        </p>
        <div className="docs-demo-stage">
          <Form
            style={{ width: "100%", maxWidth: 340 }}
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              setNativeResult(`提交成功：email=${String(data.get("email") ?? "")}`);
            }}
          >
            <TextField name="email" type="email" fullWidth isRequired>
              <Label>登录邮箱</Label>
              <Input placeholder="name@company.com" />
              <Description>请输入您注册的企业邮箱。</Description>
            </TextField>

            <Button type="submit" size="sm" variant="primary" style={{ alignSelf: "flex-start" }}>
              继续
            </Button>

            {nativeResult && <Badge tone="success">{nativeResult}</Badge>}
          </Form>
        </div>
      </Card>

      {/* 2. 服务端与自定义校验 */}
      <Card title="2. 服务端与自定义校验" extra={<Badge tone="danger">validationErrors</Badge>}>
        <p className="docs-card-desc">
          设置 <code>validationBehavior=&quot;aria&quot;</code> 并传入 <code>validationErrors</code>，按字段 <code>name</code> 自动标红输入框并渲染 <code>&lt;FieldError /&gt;</code>（可尝试输入 <code>admin</code> 触发保留词校验）。
        </p>
        <div className="docs-demo-stage">
          <Form
            validationBehavior="aria"
            validationErrors={serverErrors}
            style={{ width: "100%", maxWidth: 340 }}
            onSubmit={handleServerSubmit}
          >
            <TextField name="username" fullWidth isRequired defaultValue="admin">
              <Label>用户名</Label>
              <Input placeholder="输入用户名（admin 将触发冲突）" />
              <FieldError />
            </TextField>

            <TextField name="email" type="email" fullWidth isRequired>
              <Label>企业邮箱</Label>
              <Input placeholder="name@company.com" />
              <FieldError />
            </TextField>

            <Button type="submit" size="sm" variant="primary" style={{ alignSelf: "flex-start" }}>
              提交校验
            </Button>

            {serverSuccess && <Badge tone="success">{serverSuccess}</Badge>}
          </Form>
        </div>
      </Card>

      {/* 3. 表单重置 */}
      <Card title="3. 表单重置" extra={<Badge>onReset</Badge>}>
        <p className="docs-card-desc">
          配合原生 <code>type=&quot;reset&quot;</code> 按钮一键恢复表单初始值并触发 <code>onReset</code> 回调。
        </p>
        <div className="docs-demo-stage">
          <Form
            style={{ width: "100%", maxWidth: 340 }}
            onSubmit={(e) => {
              e.preventDefault();
              setResetLog("表单已提交");
            }}
            onReset={() => {
              setResetLog("表单已重置为初始默认值");
            }}
          >
            <TextField name="workspace" fullWidth defaultValue="New Design Team">
              <Label>工作空间名称</Label>
              <Input placeholder="输入工作空间名称" />
            </TextField>

            <div className="docs-row">
              <Button type="submit" size="sm" variant="primary">
                保存
              </Button>
              <Button type="reset" size="sm" variant="outline">
                重置默认值
              </Button>
            </div>

            {resetLog && <Badge tone="primary">{resetLog}</Badge>}
          </Form>
        </div>
      </Card>

      {/* 4. 综合表单（结合 Fieldset） */}
      <Card title="4. 综合表单" extra={<Badge>Form · Fieldset</Badge>}>
        <p className="docs-card-desc">
          结合 <code>Fieldset</code>、<code>TextField</code>、<code>NumberField</code> 与 <code>Checkbox</code> 构建完整的企业级配置表单。
        </p>
        <div className="docs-demo-stage">
          <Form
            style={{ width: "100%", maxWidth: 400 }}
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              setFullFormResult(
                `创建成功：项目=${String(data.get("project") ?? "")}，配额=${String(data.get("seats") ?? "")}`,
              );
            }}
            onReset={() => setFullFormResult(null)}
          >
            <Fieldset>
              <Fieldset.Legend>新建项目空间</Fieldset.Legend>
              <Description>配置项目基础信息与初始成员席位。</Description>
              <Fieldset.Group>
                <TextField name="project" fullWidth isRequired defaultValue="Design System 2.0">
                  <Label>项目名称</Label>
                  <Input placeholder="请输入项目名称" />
                </TextField>

                <NumberField name="seats" fullWidth defaultValue={10} minValue={1} maxValue={100}>
                  <Label>成员席位</Label>
                  <NumberField.Group>
                    <NumberField.DecrementButton />
                    <NumberField.Input />
                    <NumberField.IncrementButton />
                  </NumberField.Group>
                </NumberField>

                <Checkbox name="auditLog" value="enabled" defaultSelected>
                  <Checkbox.Content>
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    开启操作审计日志
                  </Checkbox.Content>
                </Checkbox>
              </Fieldset.Group>
              <Fieldset.Actions>
                <Button type="submit" size="sm" variant="primary">
                  立即创建
                </Button>
                <Button type="reset" size="sm" variant="outline">
                  重置
                </Button>
              </Fieldset.Actions>
            </Fieldset>

            {fullFormResult && <Badge tone="success">{fullFormResult}</Badge>}
          </Form>
        </div>
      </Card>
    </div>
  );
}

function InputShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState("");
  const [pgType, setPgType] = useState<"text" | "password">("text");
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgValue("");
    setPgType("text");
    setPgFullWidth(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控输入状态
  const [projectName, setProjectName] = useState("New Design System");

  // 表单集成状态
  const [formEmail, setFormEmail] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleInputFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = formEmail.trim();
    if (!trimmed) {
      setFormError("请输入企业邮箱地址");
      setFormResult(null);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFormError("邮箱格式不正确，请输入有效的邮箱地址");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    setFormError(null);
    setFormResult(`提交成功：email=${String(formData.get("email") ?? "")}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Input 输入框</h2>
          <p className="docs-section-header__desc">
            轻量级单行文本输入基元组件，完整支持原生 HTML 输入属性，可独立使用或嵌套在 <code>TextField</code> 中配合标签、描述与错误提示构建完整表单字段。
          </p>
        </div>
        <Badge tone="primary">Primitive</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换输入类型与状态，直接在左侧预览区键入内容体验交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Input
              type={pgType}
              value={pgValue}
              onChange={(e) => setPgValue(e.target.value)}
              fullWidth={pgFullWidth}
              disabled={pgDisabled}
              readOnly={pgReadOnly}
              aria-invalid={pgInvalid || undefined}
              placeholder={pgType === "password" ? "请输入密码" : "请输入内容..."}
              aria-label="交互预览输入框"
              style={pgFullWidth ? undefined : { width: 260, maxWidth: "100%" }}
            />
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">type</span>
                  <div className="docs-playground__segmented" role="group" aria-label="输入类型">
                    <button
                      type="button"
                      className={
                        pgType === "text"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgType("text")}
                    >
                      text
                    </button>
                    <button
                      type="button"
                      className={
                        pgType === "password"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgType("password")}
                    >
                      password
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">disabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 disabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">readOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 readOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">aria-invalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 aria-invalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          单独使用 <code>Input</code> 原语，支持占位提示与 <code>defaultValue</code> 非受控默认值（建议配合 <code>aria-label</code> 保障无障碍访问）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <Input fullWidth placeholder="请输入您的姓名" aria-label="姓名" />
            <Input
              fullWidth
              defaultValue="New Design System"
              aria-label="默认项目名"
            />
          </div>
        </div>
      </Card>

      {/* 2. 输入类型 */}
      <Card title="2. 输入类型" extra={<Badge>text · email · password · number</Badge>}>
        <p className="docs-card-desc">
          完整继承原生 HTML <code>type</code> 属性，适配文本、邮箱、密码、数字等常见输入场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>文本（text）</Label>
              <Input fullWidth type="text" placeholder="请输入用户名" aria-label="文本输入框" />
            </div>

            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>邮箱（email）</Label>
              <Input fullWidth type="email" placeholder="name@example.com" aria-label="邮箱输入框" />
            </div>

            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>密码（password）</Label>
              <Input fullWidth type="password" placeholder="请输入密码" aria-label="密码输入框" />
            </div>

            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>数字（number）</Label>
              <Input fullWidth type="number" placeholder="请输入数字，如 100" aria-label="数字输入框" />
            </div>
          </div>
        </div>
      </Card>

      {/* 3. 全宽 */}
      <Card title="3. 全宽" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          设置 <code>fullWidth</code> 使输入框自动撑满父容器宽度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 440 }}>
            <Input fullWidth placeholder="全宽输入框（占满父容器）" aria-label="全宽输入框" />
          </div>
        </div>
      </Card>

      {/* 4. 禁用与只读 */}
      <Card title="4. 禁用与只读" extra={<Badge>disabled · readOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>disabled</code> 禁止交互，或通过 <code>readOnly</code> 锁定内容保持可读可复制。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>禁用状态（disabled）</Label>
              <Input fullWidth disabled defaultValue="禁用状态（不可交互）" aria-label="禁用输入框" />
            </div>

            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>只读状态（readOnly）</Label>
              <Input fullWidth readOnly defaultValue="只读内容（可复制，不可编辑）" aria-label="只读输入框" />
            </div>
          </div>
        </div>
      </Card>

      {/* 5. 无效 */}
      <Card title="5. 无效" extra={<Badge tone="danger">aria-invalid</Badge>}>
        <p className="docs-card-desc">
          通过 <code>aria-invalid</code> 呈现校验失败态（危险色边框与聚焦环），可搭配 <code>FieldError</code> 说明错误原因。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>邮箱地址</Label>
              <Input
                fullWidth
                aria-invalid
                defaultValue="invalid-email@"
                aria-label="错误状态输入框"
              />
              <FieldError>请输入有效的邮箱格式，例如 name@company.com。</FieldError>
            </div>
          </div>
        </div>
      </Card>

      {/* 6. 受控 */}
      <Card title="6. 受控" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控管理输入内容，并支持外部程序化填充或清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 280 }}>
            <Input
              fullWidth
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="输入项目名称"
              aria-label="项目名称"
            />
            <Badge tone="primary">
              当前值：{projectName || "（空）"} · {projectName.length} 字符
            </Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProjectName("New Design System")}
              >
                填入示例
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setProjectName("")}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>TextField · Form</Badge>}>
        <p className="docs-card-desc">
          推荐将 <code>Input</code> 嵌套在 <code>TextField</code> 中，搭配 <code>Label</code>、<code>Description</code> 与 <code>FieldError</code> 接入原生表单校验与提交。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            style={{ width: 320 }}
            onSubmit={handleInputFormSubmit}
            noValidate
          >
            <TextField
              name="email"
              type="email"
              fullWidth
              isRequired
              isInvalid={Boolean(formError)}
              value={formEmail}
              onChange={(val) => {
                setFormEmail(val);
                if (formError) setFormError(null);
              }}
            >
              <Label>企业邮箱</Label>
              <Input placeholder="name@company.com" />
              <Description>用于接收系统通知与账号安全验证邮件。</Description>
              <FieldError>{formError}</FieldError>
            </TextField>

            <Button type="submit" variant="primary" size="sm">
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function InputGroupShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState("");
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);

  const resetPlayground = () => {
    setPgValue("");
    setPgFullWidth(false);
    setPgDisabled(false);
    setPgInvalid(false);
    setPgRequired(false);
  };

  // 交互后缀状态
  const [showPwd, setShowPwd] = useState(false);
  const [copied, setCopied] = useState(false);

  // 无效实时校验状态
  const [domain, setDomain] = useState("invalid domain");
  const isDomainInvalid = domain.trim().length === 0 || domain.includes(" ");

  // 表单集成状态
  const [formDomain, setFormDomain] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleGroupFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = formDomain.trim();
    if (!trimmed) {
      setFormError("请输入工作空间子域名");
      setFormResult(null);
      return;
    }
    if (!/^[a-z0-9-]+$/i.test(trimmed)) {
      setFormError("子域名仅支持字母、数字与连字符（-）");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    const val = String(formData.get("workspaceDomain") ?? "");
    setFormError(null);
    setFormResult(`提交成功：https://${val}.next-design.dev`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">InputGroup 输入框组</h2>
          <p className="docs-section-header__desc">
            将单行输入框（<code>InputGroup.Input</code>）与前缀、后缀装饰元素（图标、文本、操作按钮或加载指示器）组合成统一容器，支持嵌套在 <code>TextField</code> 中与标签、描述及校验状态无缝联动。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换宽度与状态开关，直接在左侧预览区体验输入框组交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <TextField
              fullWidth={pgFullWidth}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              isRequired={pgRequired}
              value={pgValue}
              onChange={setPgValue}
              style={pgFullWidth ? undefined : { width: 300, maxWidth: "100%" }}
            >
              <Label>站点域名</Label>
              <InputGroup fullWidth={pgFullWidth}>
                <InputGroup.Prefix>https://</InputGroup.Prefix>
                <InputGroup.Input placeholder="next-design" />
                <InputGroup.Suffix>.dev</InputGroup.Suffix>
              </InputGroup>
              <FieldError>输入内容不符合规范，请检查后重试。</FieldError>
            </TextField>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Prefix · Input · Suffix</Badge>}>
        <p className="docs-card-desc">
          在 <code>TextField</code> 中组合 <code>Label</code> 与 <code>InputGroup</code>，支持图标或文本前后缀。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField fullWidth>
              <Label>邮箱地址</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Mail size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input placeholder="username" />
                <InputGroup.Suffix>@example.com</InputGroup.Suffix>
              </InputGroup>
            </TextField>

            <TextField fullWidth>
              <Label>站点域名</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>https://</InputGroup.Prefix>
                <InputGroup.Input placeholder="next-design" />
                <InputGroup.Suffix>.com</InputGroup.Suffix>
              </InputGroup>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 2. 输入类型 */}
      <Card title="2. 输入类型" extra={<Badge>text · email · password · number</Badge>}>
        <p className="docs-card-desc">
          <code>InputGroup.Input</code> 完整支持原生 <code>text</code>、<code>email</code>、<code>password</code>、<code>number</code> 等输入类型，并可按语义搭配前后缀。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField fullWidth>
              <Label>文本（text）</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <User size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input type="text" placeholder="请输入用户名" />
              </InputGroup>
            </TextField>

            <TextField fullWidth>
              <Label>邮箱（email）</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Mail size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input type="email" placeholder="name" />
                <InputGroup.Suffix>@company.com</InputGroup.Suffix>
              </InputGroup>
            </TextField>

            <TextField fullWidth>
              <Label>密码（password）</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Lock size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input type="password" placeholder="请输入登录密码" />
              </InputGroup>
            </TextField>

            <TextField fullWidth>
              <Label>数字（number）</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>¥</InputGroup.Prefix>
                <InputGroup.Input type="number" placeholder="请输入金额，如 100" />
                <InputGroup.Suffix>元</InputGroup.Suffix>
              </InputGroup>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 3. 交互后缀与加载态 */}
      <Card title="3. 交互后缀与加载态" extra={<Badge>Actions · Loading</Badge>}>
        <p className="docs-card-desc">
          在 <code>InputGroup.Suffix</code> 中放置交互按钮或加载指示器，适用于密码显隐、一键复制与异步搜索场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField fullWidth>
              <Label>安全密码</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Lock size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  type={showPwd ? "text" : "password"}
                  defaultValue="next-design-token"
                />
                <InputGroup.Suffix>
                  <button
                    type="button"
                    aria-label={showPwd ? "隐藏密码" : "显示密码"}
                    onClick={() => setShowPwd((v) => !v)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: 0,
                      border: "none",
                      background: "transparent",
                      color: "inherit",
                      cursor: "pointer",
                    }}
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </InputGroup.Suffix>
              </InputGroup>
            </TextField>

            <TextField fullWidth>
              <Label>共享链接</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Globe size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  readOnly
                  defaultValue="https://next-design.dev"
                />
                <InputGroup.Suffix>
                  <button
                    type="button"
                    aria-label={copied ? "已复制" : "复制链接"}
                    onClick={() => setCopied((v) => !v)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: 0,
                      border: "none",
                      background: "transparent",
                      color: copied ? "var(--color-functional-success-default)" : "inherit",
                      cursor: "pointer",
                    }}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </InputGroup.Suffix>
              </InputGroup>
            </TextField>

            <TextField fullWidth>
              <Label>异步搜索</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Search size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input
                  defaultValue="Design Token"
                  placeholder="输入关键词..."
                />
                <InputGroup.Suffix aria-label="加载中">
                  <Loader2 size={16} className="nd-input-group__spinner" aria-hidden="true" />
                </InputGroup.Suffix>
              </InputGroup>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 4. 全宽 */}
      <Card title="4. 全宽" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 使输入框组撑满父容器宽度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 440 }}>
            <InputGroup fullWidth>
              <InputGroup.Prefix>
                <Search size={16} aria-hidden="true" />
              </InputGroup.Prefix>
              <InputGroup.Input placeholder="搜索组件、Token 或文档..." aria-label="通栏输入框组" />
              <InputGroup.Suffix>⌘K</InputGroup.Suffix>
            </InputGroup>
          </div>
        </div>
      </Card>

      {/* 5. 禁用 */}
      <Card title="5. 禁用" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          通过父级 <code>TextField</code> 或 <code>InputGroup</code> 的 <code>isDisabled</code> 属性禁用整组交互。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField fullWidth isDisabled>
              <Label>锁定邮箱</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Mail size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input defaultValue="locked@example.com" />
              </InputGroup>
              <Description>企业统一认证账号暂不支持手动修改。</Description>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 6. 无效 */}
      <Card title="6. 无效" extra={<Badge tone="danger">isInvalid · FieldError</Badge>}>
        <p className="docs-card-desc">
          结合 <code>isInvalid</code> 与 <code>FieldError</code> 实时反馈输入校验错误；移除空格后自动恢复正常态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 340 }}>
            <TextField
              fullWidth
              isRequired
              isInvalid={isDomainInvalid}
              value={domain}
              onChange={setDomain}
            >
              <Label>自定义子域名</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>https://</InputGroup.Prefix>
                <InputGroup.Input placeholder="my-workspace" />
                <InputGroup.Suffix>.next-design.dev</InputGroup.Suffix>
              </InputGroup>
              <FieldError>子域名不能为空且不能包含空格。</FieldError>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>TextField · Form</Badge>}>
        <p className="docs-card-desc">
          在原生 <code>&lt;form&gt;</code> 中组合 <code>TextField</code> 与 <code>InputGroup</code>，完成必填约束、格式校验与表单提交。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            style={{ width: 340 }}
            onSubmit={handleGroupFormSubmit}
            noValidate
          >
            <TextField
              name="workspaceDomain"
              fullWidth
              isRequired
              isInvalid={Boolean(formError)}
              value={formDomain}
              onChange={(val) => {
                setFormDomain(val);
                if (formError) setFormError(null);
              }}
            >
              <Label>工作空间域名</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>https://</InputGroup.Prefix>
                <InputGroup.Input placeholder="team-alpha" />
                <InputGroup.Suffix>.next-design.dev</InputGroup.Suffix>
              </InputGroup>
              <Description>仅支持英文字母、数字与连字符（-）。</Description>
              <FieldError>{formError}</FieldError>
            </TextField>

            <Button type="submit" variant="primary" size="sm">
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function InputOTPShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState("");
  const [pgSize, setPgSize] = useState<"sm" | "md" | "lg">("md");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);

  const resetPlayground = () => {
    setPgValue("");
    setPgSize("md");
    setPgDisabled(false);
    setPgInvalid(false);
    setPgReadOnly(false);
  };

  // 受控与完成回调状态
  const [otpValue, setOtpValue] = useState("");
  const [completedCode, setCompletedCode] = useState<string | null>(null);

  // 表单集成状态
  const [formCode, setFormCode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleOtpFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (formCode.length < 6) {
      setFormError("请输入完整的 6 位数字验证码");
      setFormResult(null);
      return;
    }
    if (formCode !== "123456") {
      setFormError("验证码错误，请输入测试验证码 123456");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    setFormError(null);
    setFormResult(`验证成功：code=${String(formData.get("otp") ?? formCode)}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">InputOTP 一次性密码</h2>
          <p className="docs-section-header__desc">
            用于短信验证码、邮箱确认与双因素安全认证的一次性密码输入组件，采用复合子组件结构（<code>InputOTP.Group</code>、<code>InputOTP.Slot</code>、<code>InputOTP.Separator</code>），支持分组排版、正则字符约束、粘贴填充与 <code>onComplete</code> 完成回调。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换尺寸与状态开关，直接在左侧预览区键入或粘贴 6 位数字体验交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div className="docs-demo-stage__center-stack">
              <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
                <Label>验证您的账号</Label>
                <Description>我们已向 a****@company.com 发送了 6 位验证码</Description>
              </div>
              <InputOTP
                maxLength={6}
                size={pgSize}
                pattern={REGEXP_ONLY_DIGITS}
                value={pgValue}
                onChange={setPgValue}
                isDisabled={pgDisabled}
                isInvalid={pgInvalid}
                isReadOnly={pgReadOnly}
                aria-label="交互预览 6 位验证码"
              >
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                </InputOTP.Group>
                <InputOTP.Separator />
                <InputOTP.Group>
                  <InputOTP.Slot index={3} />
                  <InputOTP.Slot index={4} />
                  <InputOTP.Slot index={5} />
                </InputOTP.Group>
              </InputOTP>
              {pgInvalid && <FieldError>验证码无效或已过期，请重新输入。</FieldError>}
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="验证码尺寸"
                  >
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Group · Slot · Separator</Badge>}>
        <p className="docs-card-desc">
          通过 <code>InputOTP.Group</code> 与 <code>InputOTP.Separator</code> 将 6 位验证码分为 3+3 两组，支持键盘方向键移动与一键粘贴。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>输入安全验证码</Label>
              <Description>已发送 6 位一次性验证码至您的绑定手机</Description>
            </div>
            <InputOTP maxLength={6} aria-label="基础 6 位验证码">
              <InputOTP.Group>
                <InputOTP.Slot index={0} />
                <InputOTP.Slot index={1} />
                <InputOTP.Slot index={2} />
              </InputOTP.Group>
              <InputOTP.Separator />
              <InputOTP.Group>
                <InputOTP.Slot index={3} />
                <InputOTP.Slot index={4} />
                <InputOTP.Slot index={5} />
              </InputOTP.Group>
            </InputOTP>
          </div>
        </div>
      </Card>

      {/* 2. 尺寸 */}
      <Card title="2. 尺寸" extra={<Badge>sm · md · lg</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>（32×32px）、<code>md</code>（36×36px）、<code>lg</code>（40×40px）三种尺寸，严格对齐控件高度 Token。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Description>小号（sm · 32px）</Description>
              <InputOTP maxLength={4} size="sm" defaultValue="1234" aria-label="小号验证码">
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                  <InputOTP.Slot index={3} />
                </InputOTP.Group>
              </InputOTP>
            </div>

            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Description>中号（md · 36px，默认）</Description>
              <InputOTP maxLength={4} size="md" defaultValue="1234" aria-label="中号验证码">
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                  <InputOTP.Slot index={3} />
                </InputOTP.Group>
              </InputOTP>
            </div>

            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Description>大号（lg · 40px）</Description>
              <InputOTP maxLength={4} size="lg" defaultValue="1234" aria-label="大号验证码">
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                  <InputOTP.Slot index={3} />
                </InputOTP.Group>
              </InputOTP>
            </div>
          </div>
        </div>
      </Card>

      {/* 3. 字符模式限制 */}
      <Card title="3. 字符模式限制" extra={<Badge>pattern</Badge>}>
        <p className="docs-card-desc">
          通过 <code>pattern</code> 限制允许输入的字符类型，内置纯数字（<code>REGEXP_ONLY_DIGITS</code>）与字母数字混合（<code>REGEXP_ONLY_DIGITS_AND_CHARS</code>）正则常量。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>仅允许数字（REGEXP_ONLY_DIGITS）</Label>
              <InputOTP
                maxLength={4}
                pattern={REGEXP_ONLY_DIGITS}
                defaultValue="42"
                aria-label="纯数字验证码"
              >
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                  <InputOTP.Slot index={3} />
                </InputOTP.Group>
              </InputOTP>
            </div>

            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>字母与数字（REGEXP_ONLY_DIGITS_AND_CHARS）</Label>
              <InputOTP
                maxLength={4}
                pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
                defaultValue="A9"
                aria-label="字母数字验证码"
              >
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                  <InputOTP.Slot index={3} />
                </InputOTP.Group>
              </InputOTP>
            </div>
          </div>
        </div>
      </Card>

      {/* 4. 禁用与只读 */}
      <Card title="4. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用输入交互，或通过 <code>isReadOnly</code> 锁定已填充内容禁止修改。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>禁用状态（isDisabled）</Label>
              <InputOTP maxLength={4} isDisabled defaultValue="00" aria-label="禁用状态验证码">
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                  <InputOTP.Slot index={3} />
                </InputOTP.Group>
              </InputOTP>
              <Description>验证码校验当前已暂停。</Description>
            </div>

            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>只读状态（isReadOnly）</Label>
              <InputOTP maxLength={4} isReadOnly defaultValue="4829" aria-label="只读状态验证码">
                <InputOTP.Group>
                  <InputOTP.Slot index={0} />
                  <InputOTP.Slot index={1} />
                  <InputOTP.Slot index={2} />
                  <InputOTP.Slot index={3} />
                </InputOTP.Group>
              </InputOTP>
            </div>
          </div>
        </div>
      </Card>

      {/* 5. 无效 */}
      <Card title="5. 无效" extra={<Badge tone="danger">isInvalid</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isInvalid</code> 呈现危险校验失败态，可搭配 <code>FieldError</code> 提示错误原因。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Label>安全验证码</Label>
            <InputOTP maxLength={4} isInvalid defaultValue="99" aria-label="错误状态验证码">
              <InputOTP.Group>
                <InputOTP.Slot index={0} />
                <InputOTP.Slot index={1} />
                <InputOTP.Slot index={2} />
                <InputOTP.Slot index={3} />
              </InputOTP.Group>
            </InputOTP>
            <FieldError>验证码无效或已过期，请重新获取。</FieldError>
          </div>
        </div>
      </Card>

      {/* 6. 受控与完成回调 */}
      <Card title="6. 受控与完成回调" extra={<Badge tone="primary">value · onComplete</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控管理输入值，填满 6 位数字后自动触发 <code>onComplete</code> 回调。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <InputOTP
              maxLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              value={otpValue}
              onChange={(val) => {
                setOtpValue(val);
                if (val.length < 6) setCompletedCode(null);
              }}
              onComplete={(code) => setCompletedCode(code)}
              aria-label="受控数字验证码"
            >
              <InputOTP.Group>
                <InputOTP.Slot index={0} />
                <InputOTP.Slot index={1} />
                <InputOTP.Slot index={2} />
              </InputOTP.Group>
              <InputOTP.Separator />
              <InputOTP.Group>
                <InputOTP.Slot index={3} />
                <InputOTP.Slot index={4} />
                <InputOTP.Slot index={5} />
              </InputOTP.Group>
            </InputOTP>

            <div className="docs-row">
              <Badge>当前值：{otpValue || "（空）"}</Badge>
              <Badge tone={completedCode ? "success" : "neutral"}>
                {completedCode ? `已完成：${completedCode}` : "等待填满 6 位数字"}
              </Badge>
            </div>

            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setOtpValue("654321");
                  setCompletedCode("654321");
                }}
              >
                填入示例
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setOtpValue("");
                  setCompletedCode(null);
                }}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          结合原生 <code>&lt;form&gt;</code> 完成 6 位验证码必填与核验流程（测试验证码为 <code>123456</code>）。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__center-stack"
            onSubmit={handleOtpFormSubmit}
            noValidate
          >
            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>两步验证（2FA）</Label>
              <Description>请输入身份验证器中的 6 位数字（示例：123456）</Description>
            </div>

            <InputOTP
              name="otp"
              maxLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              isRequired
              isInvalid={Boolean(formError)}
              value={formCode}
              onChange={(val) => {
                setFormCode(val);
                if (formError) setFormError(null);
                if (formResult) setFormResult(null);
              }}
              aria-label="两步验证 6 位验证码"
            >
              <InputOTP.Group>
                <InputOTP.Slot index={0} />
                <InputOTP.Slot index={1} />
                <InputOTP.Slot index={2} />
              </InputOTP.Group>
              <InputOTP.Separator />
              <InputOTP.Group>
                <InputOTP.Slot index={3} />
                <InputOTP.Slot index={4} />
                <InputOTP.Slot index={5} />
              </InputOTP.Group>
            </InputOTP>

            {formError && <FieldError>{formError}</FieldError>}

            <Button type="submit" variant="primary" size="sm">
              验证并提交
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function NumberFieldShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgFormat, setPgFormat] = useState<"decimal" | "currency" | "percent">("decimal");
  const [pgValue, setPgValue] = useState<number>(50);
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);

  const handlePgFormatChange = (nextFormat: "decimal" | "currency" | "percent") => {
    setPgFormat(nextFormat);
    if (nextFormat === "percent") {
      setPgValue(0.25);
    } else if (nextFormat === "currency") {
      setPgValue(199);
    } else {
      setPgValue(50);
    }
  };

  const resetPlayground = () => {
    setPgFormat("decimal");
    setPgValue(50);
    setPgFullWidth(false);
    setPgDisabled(false);
    setPgInvalid(false);
    setPgReadOnly(false);
    setPgRequired(false);
  };

  const pgFormatOptions: Intl.NumberFormatOptions | undefined =
    pgFormat === "currency"
      ? { style: "currency", currency: "CNY" }
      : pgFormat === "percent"
        ? { style: "percent" }
        : undefined;

  // 受控模式状态
  const [quantity, setQuantity] = useState<number>(10);

  // 无效校验状态
  const [budget, setBudget] = useState<number>(50);
  const isBudgetInvalid = Number.isNaN(budget) || budget < 100;

  // 表单集成状态
  const [formQuota, setFormQuota] = useState<number>(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleNumberFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (Number.isNaN(formQuota) || formQuota < 1 || formQuota > 64) {
      setFormError("请输入 1 ~ 64 之间的有效并发配额");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    setFormError(null);
    setFormResult(`提交成功：quota=${String(formData.get("quota") ?? formQuota)}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">NumberField 数字输入框</h2>
          <p className="docs-section-header__desc">
            用于精确输入与调节数值的复合表单组件，支持增减步进按钮、键盘方向键（<code>↑ / ↓</code>）微调、范围与步长约束、<code>Intl.NumberFormat</code> 格式化及完整表单校验。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换格式化模式与状态开关，直接在左侧点击加减按钮或按方向键体验交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <NumberField
              value={pgValue}
              onChange={setPgValue}
              minValue={0}
              maxValue={pgFormat === "percent" ? 1 : undefined}
              step={pgFormat === "percent" ? 0.05 : pgFormat === "currency" ? 10 : 1}
              formatOptions={pgFormatOptions}
              fullWidth={pgFullWidth}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              isReadOnly={pgReadOnly}
              isRequired={pgRequired}
              style={pgFullWidth ? undefined : { width: 260, maxWidth: "100%" }}
            >
              <Label>
                {pgFormat === "currency"
                  ? "预算金额"
                  : pgFormat === "percent"
                    ? "折扣比例"
                    : "资源数量"}
              </Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <Description>支持点击步进按钮或聚焦后按 ↑ / ↓ 调节。</Description>
              <FieldError>当前数值不符合要求，请调整后重试。</FieldError>
            </NumberField>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">format</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="数值格式"
                  >
                    {(["decimal", "currency", "percent"] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        className={
                          pgFormat === fmt
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => handlePgFormatChange(fmt)}
                      >
                        {fmt === "decimal" ? "数字" : fmt === "currency" ? "货币" : "百分比"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          组合 <code>Label</code>、<code>NumberField.Group</code> 与 <code>Description</code>，支持点击加减按钮或聚焦后按键盘 <code>↑ / ↓</code> 步进。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <NumberField fullWidth defaultValue={1024} minValue={0}>
              <Label>数量</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <Description>输入或调节所需数量（最小值 0）。</Description>
            </NumberField>
          </div>
        </div>
      </Card>

      {/* 2. 步长与范围限制 */}
      <Card title="2. 步长与范围限制" extra={<Badge>minValue · maxValue · step</Badge>}>
        <p className="docs-card-desc">
          通过 <code>minValue</code>、<code>maxValue</code> 与 <code>step</code> 约束有效范围，到达边界时自动禁用对应增减按钮。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <NumberField fullWidth defaultValue={50} minValue={0} maxValue={100} step={5}>
              <Label>配额比例（0 ~ 100，步长 5）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <Description>超出范围时失焦将自动收敛到边界值。</Description>
            </NumberField>
          </div>
        </div>
      </Card>

      {/* 3. 数值格式化 */}
      <Card title="3. 数值格式化" extra={<Badge>formatOptions</Badge>}>
        <p className="docs-card-desc">
          通过 <code>formatOptions</code> 支持货币、百分比、固定小数位等国际化数值格式展示。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <NumberField
              fullWidth
              defaultValue={199}
              minValue={0}
              step={10}
              formatOptions={{ style: "currency", currency: "CNY" }}
            >
              <Label>人民币金额（CNY）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
            </NumberField>

            <NumberField
              fullWidth
              defaultValue={0.25}
              minValue={0}
              maxValue={1}
              step={0.05}
              formatOptions={{ style: "percent" }}
            >
              <Label>折扣比例（Percent）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
            </NumberField>

            <NumberField
              fullWidth
              defaultValue={12.5}
              minValue={0}
              step={0.5}
              formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            >
              <Label>固定两位小数</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
            </NumberField>
          </div>
        </div>
      </Card>

      {/* 4. 全宽 */}
      <Card title="4. 全宽" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 使数字输入框撑满父容器宽度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 440 }}>
            <NumberField fullWidth defaultValue={256} minValue={0} step={16}>
              <Label>内存上限（MB）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
            </NumberField>
          </div>
        </div>
      </Card>

      {/* 5. 禁用与只读 */}
      <Card title="5. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用整组交互，或通过 <code>isReadOnly</code> 锁定数值保持可读但不可更改。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <NumberField fullWidth isDisabled defaultValue={8}>
              <Label>禁用状态（isDisabled）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
            </NumberField>

            <NumberField fullWidth isReadOnly defaultValue={64}>
              <Label>只读状态（isReadOnly）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
            </NumberField>
          </div>
        </div>
      </Card>

      {/* 6. 无效 */}
      <Card title="6. 无效" extra={<Badge tone="danger">isInvalid · FieldError</Badge>}>
        <p className="docs-card-desc">
          结合 <code>isRequired</code>、<code>isInvalid</code> 与 <code>FieldError</code> 实时校验数值条件；调至 100 及以上自动恢复正常态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <NumberField
              fullWidth
              isRequired
              isInvalid={isBudgetInvalid}
              value={budget}
              onChange={setBudget}
              minValue={0}
              step={50}
            >
              <Label>最低预算（≥ 100）</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <FieldError>预算不能低于 100，请调高数值。</FieldError>
            </NumberField>
          </div>
        </div>
      </Card>

      {/* 7. 受控 */}
      <Card title="7. 受控" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控管理当前数值，支持外部程序化调节。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 280 }}>
            <NumberField
              fullWidth
              value={quantity}
              onChange={setQuantity}
              minValue={0}
              maxValue={99}
            >
              <Label>并发实例数</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
            </NumberField>

            <Badge tone="primary">
              当前值：{Number.isNaN(quantity) ? "（空）" : quantity}
            </Badge>

            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setQuantity((prev) => Math.min((Number.isNaN(prev) ? 0 : prev) + 10, 99))}
              >
                +10
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setQuantity(10)}
              >
                重置为 10
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 8. 表单集成 */}
      <Card title="8. 表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          在原生 <code>&lt;form&gt;</code> 中结合 <code>name</code>、<code>isRequired</code> 与 <code>FieldError</code> 完成数值范围校验与提交。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            style={{ width: 300 }}
            onSubmit={handleNumberFormSubmit}
            noValidate
          >
            <NumberField
              name="quota"
              fullWidth
              isRequired
              isInvalid={Boolean(formError)}
              value={formQuota}
              onChange={(val) => {
                setFormQuota(val);
                if (formError) setFormError(null);
              }}
              minValue={0}
              maxValue={64}
              step={1}
            >
              <Label>工作空间并发配额</Label>
              <NumberField.Group>
                <NumberField.DecrementButton />
                <NumberField.Input />
                <NumberField.IncrementButton />
              </NumberField.Group>
              <Description>有效范围：1 ~ 64 个并发任务。</Description>
              <FieldError>{formError}</FieldError>
            </NumberField>

            <Button type="submit" variant="primary" size="sm">
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function LabelShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgRequired(false);
    setPgDisabled(false);
    setPgInvalid(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Label 标签</h2>
          <p className="docs-section-header__desc">
            为表单控件提供语义化与无障碍关联的标签基元，支持通过 <code>htmlFor</code> 手动绑定，或在 <code>TextField</code>、<code>NumberField</code>、<code>CheckboxGroup</code>、<code>RadioGroup</code> 等容器内自动继承关联与状态。
          </p>
        </div>
        <Badge tone="primary">Primitive</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧开关实时切换标签状态，点击左侧标签文字可自动聚焦关联输入框。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div className="docs-demo-stage__stack" style={{ width: 260, gap: "var(--spacing-xs)" }}>
              <Label
                htmlFor="pg-label-input"
                isRequired={pgRequired}
                isDisabled={pgDisabled}
                isInvalid={pgInvalid}
              >
                企业邮箱
              </Label>
              <Input
                id="pg-label-input"
                fullWidth
                type="email"
                placeholder="name@company.com"
                required={pgRequired}
                disabled={pgDisabled}
                aria-invalid={pgInvalid || undefined}
              />
              {pgInvalid && <FieldError>请输入有效的企业邮箱地址。</FieldError>}
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>htmlFor</Badge>}>
        <p className="docs-card-desc">
          通过 <code>htmlFor</code> 与表单控件的 <code>id</code> 关联，点击标签即可自动聚焦对应输入框。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280, gap: "var(--spacing-xs)" }}>
            <Label htmlFor="label-demo-name">姓名</Label>
            <Input
              id="label-demo-name"
              fullWidth
              type="text"
              placeholder="点击上方标签可聚焦"
            />
          </div>
        </div>
      </Card>

      {/* 2. 必填标识 */}
      <Card title="2. 必填标识" extra={<Badge>isRequired</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isRequired</code> 在标签右侧显示危险色必填星号（<code>--color-functional-danger-default</code>）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280, gap: "var(--spacing-xs)" }}>
            <Label htmlFor="label-demo-email" isRequired>
              邮箱地址
            </Label>
            <Input
              id="label-demo-email"
              fullWidth
              type="email"
              placeholder="name@example.com"
              required
            />
          </div>
        </div>
      </Card>

      {/* 3. 禁用状态 */}
      <Card title="3. 禁用状态" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isDisabled</code> 呈现禁用态透明度（<code>--opacity-disabled</code>）与禁用光标。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280, gap: "var(--spacing-xs)" }}>
            <Label htmlFor="label-demo-disabled" isDisabled>
              用户名（已禁用）
            </Label>
            <Input
              id="label-demo-disabled"
              fullWidth
              disabled
              defaultValue="readonly_user"
            />
          </div>
        </div>
      </Card>

      {/* 4. 无效状态 */}
      <Card title="4. 无效状态" extra={<Badge tone="danger">isInvalid</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isInvalid</code> 将标签文本切换为危险色，用于标识校验失败的表单项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280, gap: "var(--spacing-xs)" }}>
            <Label htmlFor="label-demo-invalid" isRequired isInvalid>
              访问密码
            </Label>
            <Input
              id="label-demo-invalid"
              fullWidth
              type="password"
              aria-invalid
              defaultValue="123"
            />
            <FieldError>密码长度至少为 8 位字符。</FieldError>
          </div>
        </div>
      </Card>

      {/* 5. 容器自动联动 */}
      <Card title="5. 容器自动联动" extra={<Badge>TextField</Badge>}>
        <p className="docs-card-desc">
          置于 <code>TextField</code> 内部时无需手动传递 <code>htmlFor</code> 与状态属性，自动完成无障碍绑定与必填状态同步。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <TextField fullWidth isRequired type="email">
              <Label>工作邮箱</Label>
              <Input placeholder="you@company.com" />
              <Description>标签自动与下方输入框绑定，点击标签即可聚焦。</Description>
            </TextField>
          </div>
        </div>
      </Card>
    </div>
  );
}

function RadioGroupShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState("pro");
  const [pgOrientation, setPgOrientation] = useState<"vertical" | "horizontal">("vertical");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);

  const resetPlayground = () => {
    setPgValue("pro");
    setPgOrientation("vertical");
    setPgDisabled(false);
    setPgInvalid(false);
    setPgReadOnly(false);
    setPgRequired(false);
  };

  // 受控示例状态
  const [selectedRegion, setSelectedRegion] = useState("cn-east");

  // 无效校验示例状态
  const [requiredBilling, setRequiredBilling] = useState<string | undefined>(undefined);
  const isBillingInvalid = !requiredBilling;

  // 表单集成示例状态
  const [formPlan, setFormPlan] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleRadioFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formPlan) {
      setFormError("请先选择一个部署方案后再提交");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    setFormError(null);
    setFormResult(`提交成功：deployPlan=${String(formData.get("deployPlan") ?? formPlan)}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">RadioGroup 单选框组</h2>
          <p className="docs-section-header__desc">
            允许用户在一组互斥选项中仅选择一项，采用复合子组件结构（<code>RadioGroup</code>、<code>Radio</code>、<code>Radio.Content</code>、<code>Radio.Control</code>、<code>Radio.Indicator</code>），统一管理单选值、排列方向、禁用、只读与表单校验状态。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换排列方向与状态开关，直接在左侧预览区体验单选交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <RadioGroup
              name="pg-plan"
              value={pgValue}
              onChange={setPgValue}
              orientation={pgOrientation}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              isReadOnly={pgReadOnly}
              isRequired={pgRequired}
            >
              <Label>订阅方案</Label>
              <Description>选择最适合当前团队规模的方案。</Description>
              <Radio value="starter">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  入门版
                </Radio.Content>
              </Radio>
              <Radio value="pro">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  专业版
                </Radio.Content>
              </Radio>
              <Radio value="enterprise">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  企业版
                </Radio.Content>
              </Radio>
              <FieldError>请选择一个有效的订阅方案。</FieldError>
            </RadioGroup>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">orientation</span>
                  <div className="docs-playground__segmented" role="group" aria-label="排列方向">
                    <button
                      type="button"
                      className={
                        pgOrientation === "vertical"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("vertical")}
                    >
                      vertical
                    </button>
                    <button
                      type="button"
                      className={
                        pgOrientation === "horizontal"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgOrientation("horizontal")}
                    >
                      horizontal
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认垂直排列，通过 <code>defaultValue</code> 设置初始选中项，支持为整组与单个选项配置 <code>Description</code>。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <RadioGroup name="subscription-plan" defaultValue="pro">
              <Label>订阅方案</Label>
              <Description>选择最适合当前团队规模的方案。</Description>

              <Radio value="starter">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  入门版
                </Radio.Content>
                <Description>适合个人开发者与小型原型项目</Description>
              </Radio>

              <Radio value="pro">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  专业版
                </Radio.Content>
                <Description>包含完整组件库与团队协作支持</Description>
              </Radio>

              <Radio value="enterprise">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  企业版
                </Radio.Content>
              </Radio>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* 2. 水平布局 */}
      <Card title="2. 水平布局" extra={<Badge>orientation=&quot;horizontal&quot;</Badge>}>
        <p className="docs-card-desc">
          设置 <code>orientation=&quot;horizontal&quot;</code> 使单选项水平排布，标题与说明自动整行占位。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <RadioGroup name="deploy-env" orientation="horizontal" defaultValue="prod">
              <Label>部署环境</Label>
              <Description>选择本次发布的目标运行环境。</Description>
              <Radio value="dev">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  开发环境
                </Radio.Content>
              </Radio>
              <Radio value="staging">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  预发环境
                </Radio.Content>
              </Radio>
              <Radio value="prod">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  生产环境
                </Radio.Content>
              </Radio>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* 3. 禁用 */}
      <Card title="3. 禁用" extra={<Badge>isDisabled</Badge>}>
        <p className="docs-card-desc">
          支持通过 <code>isDisabled</code> 禁用整组选项，或在单个 <code>Radio</code> 上禁用特定选项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <RadioGroup name="disabled-radio" isDisabled defaultValue="locked">
              <Label>整组禁用（isDisabled）</Label>
              <Radio value="locked">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  已选禁用
                </Radio.Content>
              </Radio>
              <Radio value="other">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  未选禁用
                </Radio.Content>
              </Radio>
            </RadioGroup>

            <RadioGroup name="partial-disabled-radio" defaultValue="standard">
              <Label>单项禁用（Radio isDisabled）</Label>
              <Radio value="standard">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  标准节点（可选）
                </Radio.Content>
              </Radio>
              <Radio value="gpu" isDisabled>
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  GPU 节点（暂未开放）
                </Radio.Content>
              </Radio>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* 4. 只读 */}
      <Card title="4. 只读" extra={<Badge>isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isReadOnly</code> 锁定单选结果，保持清晰可读但禁止更改。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <RadioGroup name="readonly-radio" isReadOnly defaultValue="auto">
              <Label>更新策略（只读）</Label>
              <Description>当前策略由组织管理员统一配置。</Description>
              <Radio value="auto">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  自动更新
                </Radio.Content>
              </Radio>
              <Radio value="manual">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  手动更新
                </Radio.Content>
              </Radio>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* 5. 无效 */}
      <Card title="5. 无效" extra={<Badge tone="danger">isInvalid · FieldError</Badge>}>
        <p className="docs-card-desc">
          结合 <code>isRequired</code>、<code>isInvalid</code> 与 <code>FieldError</code>；选中任意计费周期后自动恢复正常态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack">
            <RadioGroup
              name="billing"
              isRequired
              isInvalid={isBillingInvalid}
              value={requiredBilling}
              onChange={setRequiredBilling}
            >
              <Label>计费周期</Label>
              <Radio value="monthly">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  按月付费
                </Radio.Content>
              </Radio>
              <Radio value="yearly">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  按年付费（享 8 折）
                </Radio.Content>
              </Radio>
              <FieldError>请选择一个计费周期。</FieldError>
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* 6. 受控 */}
      <Card title="6. 受控" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 实时同步选中项，支持外部按钮程序化切换。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <RadioGroup
              name="region"
              value={selectedRegion}
              onChange={setSelectedRegion}
            >
              <Label>服务区域</Label>
              <Radio value="cn-east">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  华东节点（上海）
                </Radio.Content>
              </Radio>
              <Radio value="cn-north">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  华北节点（北京）
                </Radio.Content>
              </Radio>
              <Radio value="cn-south">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  华南节点（深圳）
                </Radio.Content>
              </Radio>
            </RadioGroup>

            <Badge tone="primary">当前选中：{selectedRegion}</Badge>

            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelectedRegion("cn-north")}
              >
                切至华北
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSelectedRegion("cn-east")}
              >
                重置为华东
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          在原生 <code>&lt;form&gt;</code> 中通过 <code>name</code> 与 <code>isRequired</code> 完成单选必填校验与数据提交。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            onSubmit={handleRadioFormSubmit}
            noValidate
          >
            <RadioGroup
              name="deployPlan"
              isRequired
              isInvalid={Boolean(formError)}
              value={formPlan}
              onChange={(val) => {
                setFormPlan(val);
                if (formError) setFormError(null);
              }}
            >
              <Label>选择部署模式（必选）</Label>
              <Description>不同模式决定数据托管与网络隔离级别。</Description>
              <Radio value="saas">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  公有云 SaaS
                </Radio.Content>
              </Radio>
              <Radio value="vpc">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  专属 VPC 托管
                </Radio.Content>
              </Radio>
              <Radio value="on-premise">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  私有化本地部署
                </Radio.Content>
              </Radio>
              <FieldError>{formError}</FieldError>
            </RadioGroup>

            <Button type="submit" variant="primary" size="sm">
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function SearchFieldShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState("");
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgSubmitted, setPgSubmitted] = useState<string | null>(null);

  const resetPlayground = () => {
    setPgValue("");
    setPgFullWidth(false);
    setPgDisabled(false);
    setPgInvalid(false);
    setPgReadOnly(false);
    setPgRequired(false);
    setPgSubmitted(null);
  };

  // 受控与回调示例状态
  const [keyword, setKeyword] = useState("Design Token");
  const [submittedKeyword, setSubmittedKeyword] = useState<string | null>(null);
  const [clearCount, setClearCount] = useState(0);

  // 无效示例状态
  const [requiredQuery, setRequiredQuery] = useState("");
  const isQueryInvalid = requiredQuery.trim().length === 0;

  // 表单集成示例状态
  const [formQuery, setFormQuery] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleSearchFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = formQuery.trim();
    if (trimmed.length < 2) {
      setFormError("请至少输入 2 个字符后再执行检索");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    setFormError(null);
    setFormResult(`检索提交：query="${String(formData.get("query") ?? trimmed)}"`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">SearchField 搜索框</h2>
          <p className="docs-section-header__desc">
            专用于关键词检索的复合搜索框组件（<code>SearchField.Group</code>、<code>SearchField.SearchIcon</code>、<code>SearchField.Input</code>、<code>SearchField.ClearButton</code>），内置清空按钮自动显隐、<code>Enter</code> 提交与 <code>Esc</code> 清空。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时切换宽度与状态开关，在左侧输入内容后可按 <code>Enter</code> 提交或按 <code>Esc</code> 快速清空。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <SearchField
              value={pgValue}
              onChange={(val) => {
                setPgValue(val);
                if (!val) setPgSubmitted(null);
              }}
              onSubmit={(val) => setPgSubmitted(val)}
              onClear={() => setPgSubmitted(null)}
              fullWidth={pgFullWidth}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              isReadOnly={pgReadOnly}
              isRequired={pgRequired}
              style={pgFullWidth ? undefined : { width: 280, maxWidth: "100%" }}
            >
              <Label>搜索组件</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="输入关键词后按 Enter..." />
                <SearchField.ClearButton />
              </SearchField.Group>
              <Description>
                {pgSubmitted ? `已提交检索：${pgSubmitted}` : "支持 Enter 提交与 Esc 清空。"}
              </Description>
              <FieldError>请输入有效的检索关键词。</FieldError>
            </SearchField>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          输入内容后右侧自动出现 <code>SearchField.ClearButton</code>，点击或按 <code>Esc</code> 可快速清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <SearchField fullWidth defaultValue="Button">
              <Label>搜索组件</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="输入组件名..." />
                <SearchField.ClearButton />
              </SearchField.Group>
              <Description>支持按 Enter 提交搜索、按 Esc 清空关键词。</Description>
            </SearchField>
          </div>
        </div>
      </Card>

      {/* 2. 自定义图标与无图标 */}
      <Card title="2. 自定义图标与无图标" extra={<Badge>SearchIcon</Badge>}>
        <p className="docs-card-desc">
          可省略 <code>SearchField.SearchIcon</code> 不预留左侧空间，或在其中传入自定义 <code>lucide-react</code> 图标。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <SearchField fullWidth>
              <Label>无前缀图标</Label>
              <SearchField.Group>
                <SearchField.Input placeholder="直接输入关键词..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>

            <SearchField fullWidth>
              <Label>自定义筛选图标</Label>
              <SearchField.Group>
                <SearchField.SearchIcon>
                  <Filter size={16} />
                </SearchField.SearchIcon>
                <SearchField.Input placeholder="按条件筛选..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
          </div>
        </div>
      </Card>

      {/* 3. 全宽 */}
      <Card title="3. 全宽" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 使搜索框占满父容器宽度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 440 }}>
            <SearchField fullWidth>
              <Label>全局搜索</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="搜索文档、组件、设计 Token..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
          </div>
        </div>
      </Card>

      {/* 4. 禁用与只读 */}
      <Card title="4. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用搜索交互，或通过 <code>isReadOnly</code> 锁定检索词禁止修改与清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <SearchField fullWidth isDisabled defaultValue="禁用搜索">
              <Label>禁用状态（isDisabled）</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>

            <SearchField fullWidth isReadOnly defaultValue="只读检索词">
              <Label>只读状态（isReadOnly）</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
          </div>
        </div>
      </Card>

      {/* 5. 无效 */}
      <Card title="5. 无效" extra={<Badge tone="danger">isInvalid · FieldError</Badge>}>
        <p className="docs-card-desc">
          结合 <code>isRequired</code>、<code>isInvalid</code> 与 <code>FieldError</code>；输入关键词后自动恢复正常态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <SearchField
              fullWidth
              isRequired
              isInvalid={isQueryInvalid}
              value={requiredQuery}
              onChange={setRequiredQuery}
            >
              <Label>必填关键词</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="输入关键词以通过校验..." />
                <SearchField.ClearButton />
              </SearchField.Group>
              <FieldError>搜索关键词不能为空。</FieldError>
            </SearchField>
          </div>
        </div>
      </Card>

      {/* 6. 受控与交互回调 */}
      <Card title="6. 受控与交互回调" extra={<Badge tone="primary">onSubmit · onClear</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code>、<code>onChange</code>、<code>onSubmit</code> 与 <code>onClear</code> 监听搜索输入、回车提交与一键清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 320 }}>
            <SearchField
              fullWidth
              value={keyword}
              onChange={setKeyword}
              onSubmit={(val) => setSubmittedKeyword(val)}
              onClear={() => setClearCount((c) => c + 1)}
            >
              <Label>受控搜索</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="输入后按 Enter 提交..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>

            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Badge>当前输入：{keyword || "（空）"}</Badge>
              <Badge tone={submittedKeyword ? "success" : "neutral"}>
                最近提交：{submittedKeyword ?? "未提交"}
              </Badge>
              <Badge>清空次数：{clearCount}</Badge>
            </div>

            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setKeyword("SearchField")}
              >
                填入示例
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setKeyword("");
                  setSubmittedKeyword(null);
                }}
              >
                重置
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          在原生 <code>&lt;form&gt;</code> 中结合 <code>name</code>、<code>isRequired</code> 与 <code>FieldError</code> 完成搜索词长度校验与提交。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            style={{ width: 320 }}
            onSubmit={handleSearchFormSubmit}
            noValidate
          >
            <SearchField
              name="query"
              fullWidth
              isRequired
              isInvalid={Boolean(formError)}
              value={formQuery}
              onChange={(val) => {
                setFormQuery(val);
                if (formError) setFormError(null);
              }}
            >
              <Label>文档检索</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="至少输入 2 个字符..." />
                <SearchField.ClearButton />
              </SearchField.Group>
              <Description>点击下方按钮或按回车提交检索请求。</Description>
              <FieldError>{formError}</FieldError>
            </SearchField>

            <Button type="submit" variant="primary" size="sm">
              执行搜索
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function TextAreaShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState("");
  const [pgRows, setPgRows] = useState<2 | 3 | 5>(3);
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgValue("");
    setPgRows(3);
    setPgFullWidth(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控示例状态
  const [summary, setSummary] = useState("面向企业级 Web 产品的设计基础与组件标准。");

  // 表单集成状态
  const [feedback, setFeedback] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleTextAreaFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = feedback.trim();
    if (trimmed.length < 10) {
      setFormError("意见内容不能少于 10 个字符，请补充说明");
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    const val = String(formData.get("feedback") ?? trimmed);
    setFormError(null);
    setFormResult(`提交成功：已收到 ${val.length} 字反馈内容`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">TextArea 多行文本框</h2>
          <p className="docs-section-header__desc">
            轻量级多行文本输入基元组件，完整支持原生 HTML <code>&lt;textarea&gt;</code> 属性，支持行数控制、拖拽调整高度与通栏宽度，可独立使用或嵌套在 <code>TextField</code> 中联动标签与校验提示。
          </p>
        </div>
        <Badge tone="primary">Primitive</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板实时调整行数与状态开关，直接在左侧输入多行内容体验交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div
              className="docs-demo-stage__stack"
              style={
                pgFullWidth
                  ? { width: "100%", gap: "var(--spacing-xs)" }
                  : { width: 300, maxWidth: "100%", gap: "var(--spacing-xs)" }
              }
            >
              <Label
                htmlFor="pg-textarea"
                isDisabled={pgDisabled}
                isInvalid={pgInvalid}
              >
                产品描述
              </Label>
              <TextArea
                id="pg-textarea"
                rows={pgRows}
                value={pgValue}
                onChange={(e) => setPgValue(e.target.value)}
                fullWidth={pgFullWidth}
                disabled={pgDisabled}
                readOnly={pgReadOnly}
                aria-invalid={pgInvalid || undefined}
                placeholder="请输入多行描述内容..."
              />
              {pgInvalid && <FieldError>描述内容不符合规范，请检查后重试。</FieldError>}
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">rows</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="可见行数"
                  >
                    {([2, 3, 5] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        className={
                          pgRows === r
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgRows(r)}
                      >
                        {r} 行
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">disabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 disabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">readOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 readOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">aria-invalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 aria-invalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          单独使用 <code>TextArea</code> 原语，支持占位提示与 <code>defaultValue</code> 非受控初始内容。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextArea fullWidth placeholder="请输入您的备注说明..." aria-label="备注说明" />
            <TextArea
              fullWidth
              defaultValue="默认填充的多行内容，支持继续编辑或换行。"
              aria-label="默认多行内容"
            />
          </div>
        </div>
      </Card>

      {/* 2. 行数与尺寸调整 */}
      <Card title="2. 行数与尺寸调整" extra={<Badge>rows · resize</Badge>}>
        <p className="docs-card-desc">
          默认 <code>rows={"{3}"}</code> 并支持垂直拖拽调整高度；可通过 <code>rows</code> 指定初始行数或通过样式禁用拖拽。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>默认 3 行（可垂直拖拽）</Label>
              <TextArea fullWidth rows={3} placeholder="拖动右下角可调整高度..." aria-label="默认 3 行多行文本框" />
            </div>

            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>5 行（rows=5）</Label>
              <TextArea fullWidth rows={5} placeholder="初始展示 5 行内容..." aria-label="5 行多行文本框" />
            </div>

            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>固定尺寸（禁止拖拽）</Label>
              <TextArea
                fullWidth
                rows={3}
                style={{ resize: "none" }}
                placeholder="固定高度不可拖拽..."
                aria-label="固定尺寸多行文本框"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* 3. 全宽 */}
      <Card title="3. 全宽" extra={<Badge>fullWidth</Badge>}>
        <p className="docs-card-desc">
          启用 <code>fullWidth</code> 使多行文本框自动撑满父容器宽度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 460 }}>
            <TextArea fullWidth placeholder="宽度充满父容器的多行文本框..." aria-label="通栏多行文本框" />
          </div>
        </div>
      </Card>

      {/* 4. 禁用与只读 */}
      <Card title="4. 禁用与只读" extra={<Badge>disabled · readOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>disabled</code> 禁用交互，或通过 <code>readOnly</code> 锁定多行文本保持可读可复制。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>禁用状态（disabled）</Label>
              <TextArea fullWidth disabled defaultValue="禁用状态，不可交互。" aria-label="禁用多行文本框" />
            </div>

            <div className="docs-col" style={{ width: "100%", gap: "var(--spacing-xs)" }}>
              <Label>只读状态（readOnly）</Label>
              <TextArea fullWidth readOnly defaultValue="只读多行内容，可选中复制但不可编辑。" aria-label="只读多行文本框" />
            </div>
          </div>
        </div>
      </Card>

      {/* 5. 无效 */}
      <Card title="5. 无效" extra={<Badge tone="danger">aria-invalid</Badge>}>
        <p className="docs-card-desc">
          通过 <code>aria-invalid</code> 呈现危险校验失败态，并可搭配 <code>FieldError</code> 说明错误原因。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320, gap: "var(--spacing-xs)" }}>
            <Label isRequired isInvalid>变更说明</Label>
            <TextArea
              fullWidth
              aria-invalid
              defaultValue="简短文本"
              aria-label="错误多行文本框"
            />
            <FieldError>变更说明不能少于 10 个字符。</FieldError>
          </div>
        </div>
      </Card>

      {/* 6. 受控 */}
      <Card title="6. 受控" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 实时同步输入内容与字数统计，支持快捷填充与清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 340 }}>
            <TextArea
              fullWidth
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="请输入项目简介..."
              aria-label="受控多行文本框"
            />
            <Badge tone="primary">当前字数：{summary.length} / 200 字符</Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSummary("面向企业级 Web 产品的设计基础与组件标准。")}
              >
                填入示例
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSummary("")}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>TextField · Form</Badge>}>
        <p className="docs-card-desc">
          推荐将 <code>TextArea</code> 嵌套在 <code>TextField</code> 中，搭配 <code>Label</code>、<code>Description</code> 与 <code>FieldError</code> 完成原生表单校验与提交。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            style={{ width: 340 }}
            onSubmit={handleTextAreaFormSubmit}
            noValidate
          >
            <TextField
              name="feedback"
              fullWidth
              isRequired
              isInvalid={Boolean(formError)}
              value={feedback}
              onChange={(val) => {
                setFeedback(val);
                if (formError) setFormError(null);
              }}
            >
              <Label>使用反馈</Label>
              <TextArea rows={4} placeholder="请详细描述您的使用体验或优化建议（至少 10 字）..." />
              <Description>您的反馈将帮助我们持续完善设计系统体验。</Description>
              <FieldError>{formError}</FieldError>
            </TextField>

            <Button type="submit" variant="primary" size="sm">
              提交反馈
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function TextFieldShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgControl, setPgControl] = useState<"input" | "textarea">("input");
  const [pgValue, setPgValue] = useState("");
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgControl("input");
    setPgValue("");
    setPgFullWidth(false);
    setPgRequired(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 实时校验状态
  const [email, setEmail] = useState("invalid-email");
  const isEmailInvalid = !email.includes("@");

  // 受控示例状态
  const [nickname, setNickname] = useState("Antigravity");

  // 表单集成状态
  const [formUser, setFormUser] = useState("");
  const [formMail, setFormMail] = useState("");
  const [formErrors, setFormErrors] = useState<{ user?: string; mail?: string }>({});
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleTextFieldFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { user?: string; mail?: string } = {};
    if (formUser.trim().length < 3) {
      nextErrors.user = "用户名至少需要 3 个字符";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formMail.trim())) {
      nextErrors.mail = "请输入有效的企业邮箱地址";
    }
    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      setFormResult(null);
      return;
    }
    const formData = new FormData(event.currentTarget);
    setFormErrors({});
    setFormResult(
      `提交成功：username=${String(formData.get("username") ?? "")}，email=${String(formData.get("email") ?? "")}`,
    );
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">TextField 文本输入框</h2>
          <p className="docs-section-header__desc">
            完整的表单文本字段容器，自动串联 <code>Label</code>、<code>Input</code>（或 <code>TextArea</code> / <code>InputGroup</code>）、<code>Description</code> 与 <code>FieldError</code>，统一管理无障碍关联、必填标识、禁用、只读与内联校验状态。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换内部输入控件与状态开关，点击左侧标签可自动聚焦输入框体验无障碍联动。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <TextField
              name="pg-field"
              value={pgValue}
              onChange={setPgValue}
              fullWidth={pgFullWidth}
              isRequired={pgRequired}
              isDisabled={pgDisabled}
              isReadOnly={pgReadOnly}
              isInvalid={pgInvalid}
              style={pgFullWidth ? undefined : { width: 280, maxWidth: "100%" }}
            >
              <Label>{pgControl === "input" ? "工作邮箱" : "项目说明"}</Label>
              {pgControl === "input" ? (
                <Input placeholder="name@company.com" />
              ) : (
                <TextArea rows={3} placeholder="请输入项目背景与目标..." />
              )}
              <Description>
                {pgControl === "input"
                  ? "用于接收系统通知与安全验证邮件。"
                  : "支持多行输入与垂直拖拽调整高度。"}
              </Description>
              <FieldError>当前字段校验未通过，请检查输入内容。</FieldError>
            </TextField>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">control</span>
                  <div className="docs-playground__segmented" role="group" aria-label="内部控件">
                    <button
                      type="button"
                      className={
                        pgControl === "input"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgControl("input")}
                    >
                      Input
                    </button>
                    <button
                      type="button"
                      className={
                        pgControl === "textarea"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgControl("textarea")}
                    >
                      TextArea
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认与带描述 */}
      <Card title="1. 默认与带描述" extra={<Badge>Label · Input · Description</Badge>}>
        <p className="docs-card-desc">
          组合 <code>Label</code>、<code>Input</code> 与 <code>Description</code> 构建标准表单字段，自动建立无障碍关联。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <TextField name="username" fullWidth>
              <Label>用户名</Label>
              <Input placeholder="请输入用户名" />
              <Description>支持中英文、数字与下划线，长度 3~20 位。</Description>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 2. 必填与全宽 */}
      <Card title="2. 必填与全宽" extra={<Badge>isRequired · fullWidth</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isRequired</code> 自动为 <code>Label</code> 添加必填星号，启用 <code>fullWidth</code> 使字段撑满父容器宽度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: 440 }}>
            <TextField name="company" isRequired fullWidth>
              <Label>企业名称</Label>
              <Input placeholder="请输入完整的企业全称..." />
              <Description>该字段为必填项，提交时将进行非空检查。</Description>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 3. 禁用与只读 */}
      <Card title="3. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 同步禁用标签与输入框，或通过 <code>isReadOnly</code> 锁定字段值保持可读可复制。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 300 }}>
            <TextField name="org-id" fullWidth isDisabled defaultValue="ORG-2026-001">
              <Label>组织编号（isDisabled）</Label>
              <Input />
              <Description>系统自动生成，不可修改。</Description>
            </TextField>

            <TextField name="tenant-key" fullWidth isReadOnly defaultValue="tenant_prod_88a9">
              <Label>租户标识（isReadOnly）</Label>
              <Input />
              <Description>支持选中复制，不可编辑。</Description>
            </TextField>
          </div>
        </div>
      </Card>

      {/* 4. 无效与实时校验 */}
      <Card title="4. 无效与实时校验" extra={<Badge tone="danger">isInvalid · FieldError</Badge>}>
        <p className="docs-card-desc">
          输入包含 <code>@</code> 的有效邮箱后自动消除错误态与 <code>FieldError</code> 提示。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 320 }}>
            <TextField
              name="email-check"
              type="email"
              fullWidth
              isRequired
              isInvalid={isEmailInvalid}
              value={email}
              onChange={setEmail}
            >
              <Label>工作邮箱</Label>
              <Input placeholder="name@example.com" />
              <Description>用于接收系统告警与安全验证邮件。</Description>
              <FieldError>请输入包含 @ 的有效邮箱地址。</FieldError>
            </TextField>
            <Badge tone={isEmailInvalid ? "danger" : "success"}>
              {isEmailInvalid ? "校验未通过" : "校验通过"}
            </Badge>
          </div>
        </div>
      </Card>

      {/* 5. 组合扩展（TextArea / InputGroup） */}
      <Card title="5. 组合扩展" extra={<Badge>TextArea · InputGroup</Badge>}>
        <p className="docs-card-desc">
          <code>TextField</code> 同样可无缝包裹 <code>InputGroup</code> 或 <code>TextArea</code>，自动共享标签绑定与校验状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <TextField name="contact-email" fullWidth>
              <Label>联系邮箱（搭配 InputGroup）</Label>
              <InputGroup fullWidth>
                <InputGroup.Prefix>
                  <Mail size={16} aria-hidden="true" />
                </InputGroup.Prefix>
                <InputGroup.Input placeholder="contact@company.com" />
              </InputGroup>
            </TextField>

            <TextField name="bio" fullWidth>
              <Label>团队简介（搭配 TextArea）</Label>
              <TextArea rows={3} placeholder="简要介绍团队职责与业务方向..." />
            </TextField>
          </div>
        </div>
      </Card>

      {/* 6. 受控 */}
      <Card title="6. 受控" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 由外部状态受控管理字段值，支持程序化填充或清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 300 }}>
            <TextField name="nickname" fullWidth value={nickname} onChange={setNickname}>
              <Label>显示名称</Label>
              <Input placeholder="请输入显示名称" />
            </TextField>
            <Badge tone="primary">当前值：{nickname || "（空）"}</Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setNickname("Antigravity")}
              >
                填入示例
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setNickname("")}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          在原生 <code>&lt;form&gt;</code> 中组合多个 <code>TextField</code> 完成多字段必填与格式校验提交。
        </p>
        <div className="docs-demo-stage">
          <form
            className="docs-demo-stage__stack"
            style={{ width: 320 }}
            onSubmit={handleTextFieldFormSubmit}
            noValidate
          >
            <TextField
              name="username"
              fullWidth
              isRequired
              isInvalid={Boolean(formErrors.user)}
              value={formUser}
              onChange={(val) => {
                setFormUser(val);
                if (formErrors.user) setFormErrors((prev) => ({ ...prev, user: undefined }));
              }}
            >
              <Label>用户名</Label>
              <Input placeholder="至少 3 个字符" />
              <FieldError>{formErrors.user}</FieldError>
            </TextField>

            <TextField
              name="email"
              type="email"
              fullWidth
              isRequired
              isInvalid={Boolean(formErrors.mail)}
              value={formMail}
              onChange={(val) => {
                setFormMail(val);
                if (formErrors.mail) setFormErrors((prev) => ({ ...prev, mail: undefined }));
              }}
            >
              <Label>企业邮箱</Label>
              <Input placeholder="name@company.com" />
              <FieldError>{formErrors.mail}</FieldError>
            </TextField>

            <Button type="submit" variant="primary" size="sm">
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </form>
        </div>
      </Card>
    </div>
  );
}

function CalendarShowcase() {
  const today = useMemo(() => getTodayCalendarDate(), []);
  const minBound = "2026-12-05";
  const maxBound = "2026-12-25";
  const eventDays = useMemo(() => new Set(["2026-12-08", "2026-12-13", "2026-12-18", "2026-12-24"]), []);

  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState<string | null>(today);
  const [pgFirstDay, setPgFirstDay] = useState<"sun" | "mon">("sun");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgValue(today);
    setPgFirstDay("sun");
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控示例状态
  const [controlledDate, setControlledDate] = useState<string>("2026-12-15");

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Calendar 日历</h2>
          <p className="docs-section-header__desc">
            用于浏览月份与选择日期的复合日历组件（<code>Calendar.Header</code>、<code>Calendar.Heading</code>、<code>Calendar.NavButton</code>、<code>Calendar.Grid</code>、<code>Calendar.Cell</code>、<code>Calendar.CellIndicator</code>），支持点击标题快捷选年、范围约束、不可用日期与自定义事件标记。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          通过右侧属性面板切换周起始日与交互状态，点击左侧日历日期或顶部年月标题体验完整交互。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div className="docs-demo-stage__center-stack">
              <Calendar
                aria-label="交互预览日历"
                value={pgValue}
                onChange={setPgValue}
                firstDayOfWeek={pgFirstDay}
                isDisabled={pgDisabled}
                isReadOnly={pgReadOnly}
                isInvalid={pgInvalid}
                errorMessage="所选日期不在有效排期内，请重新选择。"
              />
              <Badge tone={pgInvalid ? "danger" : "primary"}>
                已选日期：{pgValue ?? "未选择"}
              </Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">firstDayOfWeek</span>
                  <div className="docs-playground__segmented" role="group" aria-label="周起始日">
                    <button
                      type="button"
                      className={
                        pgFirstDay === "sun"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("sun")}
                    >
                      周日
                    </button>
                    <button
                      type="button"
                      className={
                        pgFirstDay === "mon"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("mon")}
                    >
                      周一
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          开箱即用的单日历视图，自动标出今日日期，点击顶部年月标题可快速切换年份。
        </p>
        <div className="docs-demo-stage">
          <Calendar aria-label="默认日历" />
        </div>
      </Card>

      {/* 2. 默认值 */}
      <Card title="2. 默认值" extra={<Badge>defaultValue</Badge>}>
        <p className="docs-card-desc">
          通过 <code>defaultValue</code> 设置非受控初始选中日期（ISO 格式 <code>YYYY-MM-DD</code>）。
        </p>
        <div className="docs-demo-stage">
          <Calendar aria-label="默认选中日历" defaultValue="2026-12-20" />
        </div>
      </Card>

      {/* 3. 可选范围限制 */}
      <Card title="3. 可选范围限制" extra={<Badge>minValue · maxValue</Badge>}>
        <p className="docs-card-desc">
          设置 <code>minValue</code> 与 <code>maxValue</code>（本例为 2026-12-05 至 2026-12-25），超出范围的日期与翻月按钮自动禁用。
        </p>
        <div className="docs-demo-stage">
          <Calendar
            aria-label="范围受限日历"
            defaultValue="2026-12-13"
            minValue={minBound}
            maxValue={maxBound}
          />
        </div>
      </Card>

      {/* 4. 不可用日期 */}
      <Card title="4. 不可用日期" extra={<Badge>isDateUnavailable</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDateUnavailable</code> 按业务规则屏蔽特定日期（本例禁用所有周末日期并展示删除线）。
        </p>
        <div className="docs-demo-stage">
          <Calendar
            aria-label="工作日日历"
            defaultValue="2026-12-14"
            isDateUnavailable={isWeekendCalendarDate}
          />
        </div>
      </Card>

      {/* 5. 禁用与只读 */}
      <Card title="5. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用整组日历交互，或通过 <code>isReadOnly</code> 锁定已选日期仅支持浏览。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>禁用状态（isDisabled）</Label>
              <Calendar aria-label="禁用日历" defaultValue="2026-12-13" isDisabled />
            </div>

            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>只读状态（isReadOnly）</Label>
              <Calendar aria-label="只读日历" defaultValue="2026-12-13" isReadOnly />
            </div>
          </div>
        </div>
      </Card>

      {/* 6. 受控模式 */}
      <Card title="6. 受控模式" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 由外部状态受控管理当前选中日期，并支持快捷跳转。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Calendar
              aria-label="受控日历"
              value={controlledDate}
              onChange={setControlledDate}
            />
            <Badge tone="primary">当前选中：{controlledDate}</Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledDate(today)}
              >
                选中今天
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledDate("2026-12-25")}
              >
                切至 12-25
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 复合子组件与事件标记 */}
      <Card title="7. 复合子组件与事件标记" extra={<Badge>Calendar.CellIndicator</Badge>}>
        <p className="docs-card-desc">
          使用完整复合子组件结构自定义渲染每个日期单元格，并通过 <code>Calendar.CellIndicator</code> 为有日程安排的日期添加标记圆点。
        </p>
        <div className="docs-demo-stage">
          <Calendar aria-label="带事件标记的日历" defaultValue="2026-12-13">
            <Calendar.Header>
              <Calendar.Heading />
              <div className="nd-calendar__nav-group">
                <Calendar.NavButton slot="previous" />
                <Calendar.NavButton slot="next" />
              </div>
            </Calendar.Header>
            <Calendar.Grid>
              <Calendar.GridHeader>
                {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
              </Calendar.GridHeader>
              <Calendar.GridBody>
                {(date) => (
                  <Calendar.Cell date={date}>
                    {date.day}
                    {eventDays.has(date.value) && <Calendar.CellIndicator />}
                  </Calendar.Cell>
                )}
              </Calendar.GridBody>
            </Calendar.Grid>
          </Calendar>
        </div>
      </Card>
    </div>
  );
}

function DateFieldShowcase() {
  const today = useMemo(() => getTodayCalendarDate(), []);

  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgGranularity, setPgGranularity] = useState<"day" | "minute">("day");
  const [pgValue, setPgValue] = useState<string | null>(today);
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const handleGranularityChange = (next: "day" | "minute") => {
    setPgGranularity(next);
    setPgValue(next === "minute" ? `${today}T09:30` : today);
  };

  const resetPlayground = () => {
    setPgGranularity("day");
    setPgValue(today);
    setPgFullWidth(false);
    setPgRequired(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控示例状态
  const [controlledDate, setControlledDate] = useState<string | null>("2026-12-15");

  // 表单集成状态
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleDateFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const val = String(formData.get("birthDate") ?? "").trim();
    if (!val) {
      setFormErrors({ birthDate: "请输入完整的出生日期（年 / 月 / 日）" });
      setFormResult(null);
      return;
    }
    setFormErrors({});
    setFormResult(`提交成功：birthDate=${val}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">DateField 日期字段</h2>
          <p className="docs-section-header__desc">
            分段式日期输入复合组件（<code>DateField.Group</code> / <code>DateInputGroup</code>、<code>DateField.Prefix</code>、<code>DateField.Input</code>、<code>DateField.Segment</code>、<code>DateField.Suffix</code>），支持键盘数字直输、<code>↑ / ↓</code> 步进与 <code>← / →</code> 分段切换，可与 <code>Label</code>、<code>Description</code>、<code>FieldError</code> 及 <code>Form</code> 无缝集成。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          点击左侧年/月/日分段后可直接输入数字或按方向键调节，通过右侧面板切换精度与状态开关。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div
              className="docs-demo-stage__center-stack"
              style={pgFullWidth ? { width: "100%" } : undefined}
            >
              <DateField
                granularity={pgGranularity}
                value={pgValue}
                onChange={setPgValue}
                fullWidth={pgFullWidth}
                isRequired={pgRequired}
                isDisabled={pgDisabled}
                isReadOnly={pgReadOnly}
                isInvalid={pgInvalid}
                style={pgFullWidth ? undefined : { width: 260, maxWidth: "100%" }}
              >
                <Label>{pgGranularity === "minute" ? "发布时间" : "计划日期"}</Label>
                <DateField.Group>
                  <DateField.Prefix>
                    <CalendarIcon size={15} aria-hidden="true" />
                  </DateField.Prefix>
                  <DateField.Input>
                    {(segment) => <DateField.Segment segment={segment} />}
                  </DateField.Input>
                </DateField.Group>
                <Description>支持键盘数字输入与 ↑ / ↓ / ← / → 导航。</Description>
                <FieldError>所填日期不符合要求，请重新检查。</FieldError>
              </DateField>
              <Badge tone="primary">当前值：{pgValue ?? "未填完"}</Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">granularity</span>
                  <div className="docs-playground__segmented" role="group" aria-label="时间精度">
                    <button
                      type="button"
                      className={
                        pgGranularity === "day"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => handleGranularityChange("day")}
                    >
                      day
                    </button>
                    <button
                      type="button"
                      className={
                        pgGranularity === "minute"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => handleGranularityChange("minute")}
                    >
                      minute
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          组合 <code>Label</code>、<code>DateField.Group</code>、<code>DateField.Input</code> 与 <code>Description</code> 构建标准分段日期输入框。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DateField fullWidth>
              <Label>出生日期</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
              </DateField.Group>
              <Description>按年 / 月 / 日依次输入，支持 Backspace 清空单段。</Description>
            </DateField>
          </div>
        </div>
      </Card>

      {/* 2. 带前缀与后缀图标 */}
      <Card title="2. 带前缀与后缀图标" extra={<Badge>Prefix · Suffix</Badge>}>
        <p className="docs-card-desc">
          通过 <code>DateField.Prefix</code> 与 <code>DateField.Suffix</code> 添加日历图标、时钟图标或时区说明。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DateField fullWidth defaultValue="2026-12-13">
              <Label>会议日期</Label>
              <DateField.Group>
                <DateField.Prefix>
                  <CalendarIcon size={15} aria-hidden="true" />
                </DateField.Prefix>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>UTC+8</DateField.Suffix>
              </DateField.Group>
            </DateField>
          </div>
        </div>
      </Card>

      {/* 3. 日期与时间精度 */}
      <Card title="3. 日期与时间精度" extra={<Badge>granularity=&quot;minute&quot;</Badge>}>
        <p className="docs-card-desc">
          设置 <code>granularity=&quot;minute&quot;</code> 扩展小时与分钟分段，适用于定时发布与排期场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DateField fullWidth granularity="minute" defaultValue="2026-12-13T18:30">
              <Label>定时发布时间</Label>
              <DateField.Group>
                <DateField.Prefix>
                  <Clock size={15} aria-hidden="true" />
                </DateField.Prefix>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
              </DateField.Group>
            </DateField>
          </div>
        </div>
      </Card>

      {/* 4. 范围限制与无效校验 */}
      <Card title="4. 范围限制与无效校验" extra={<Badge tone="danger">minValue · maxValue</Badge>}>
        <p className="docs-card-desc">
          设置 <code>minValue</code>（2026-12-01）与 <code>maxValue</code>（2026-12-31），超出有效范围时自动触发危险态与 <code>FieldError</code>。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DateField
              fullWidth
              isRequired
              defaultValue="2027-01-05"
              minValue="2026-12-01"
              maxValue="2026-12-31"
            >
              <Label>排期日期（仅限 2026 年 12 月）</Label>
              <DateField.Group>
                <DateField.Prefix>
                  <CalendarIcon size={15} aria-hidden="true" />
                </DateField.Prefix>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
              </DateField.Group>
              <FieldError>日期必须在 2026-12-01 至 2026-12-31 之间。</FieldError>
            </DateField>
          </div>
        </div>
      </Card>

      {/* 5. 禁用与只读 */}
      <Card title="5. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isDisabled</code> 禁用整组交互，或通过 <code>isReadOnly</code> 锁定日期数值保持可读。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DateField fullWidth isDisabled defaultValue="2026-12-13">
              <Label>禁用状态（isDisabled）</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
              </DateField.Group>
            </DateField>

            <DateField fullWidth isReadOnly defaultValue="2026-12-13">
              <Label>只读状态（isReadOnly）</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
              </DateField.Group>
            </DateField>
          </div>
        </div>
      </Card>

      {/* 6. 受控模式 */}
      <Card title="6. 受控模式" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控同步完整日期字符串，支持外部按钮快捷填充或清空。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 280 }}>
            <DateField fullWidth value={controlledDate} onChange={setControlledDate}>
              <Label>交付截止日期</Label>
              <DateField.Group>
                <DateField.Prefix>
                  <CalendarIcon size={15} aria-hidden="true" />
                </DateField.Prefix>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
              </DateField.Group>
            </DateField>
            <Badge tone="primary">当前值：{controlledDate ?? "（空）"}</Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledDate(today)}
              >
                设为今天
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledDate(null)}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form · validationErrors</Badge>}>
        <p className="docs-card-desc">
          置于 <code>Form</code> 中自动携带隐藏表单字段 <code>name</code>，支持 <code>validationErrors</code> 与 <code>&lt;FieldError /&gt;</code> 自动联动。
        </p>
        <div className="docs-demo-stage">
          <Form
            validationBehavior="aria"
            validationErrors={formErrors}
            style={{ width: 300 }}
            onSubmit={handleDateFormSubmit}
          >
            <DateField name="birthDate" fullWidth isRequired>
              <Label>出生日期</Label>
              <DateField.Group>
                <DateField.Prefix>
                  <CalendarIcon size={15} aria-hidden="true" />
                </DateField.Prefix>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
              </DateField.Group>
              <Description>提交时将通过 FormData 自动收集 ISO 日期值。</Description>
              <FieldError />
            </DateField>

            <Button type="submit" size="sm" variant="primary" style={{ alignSelf: "flex-start" }}>
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </Form>
        </div>
      </Card>
    </div>
  );
}

function DatePickerShowcase() {
  const today = useMemo(() => getTodayCalendarDate(), []);

  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState<string | null>(today);
  const [pgFirstDay, setPgFirstDay] = useState<"sun" | "mon">("sun");
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgValue(today);
    setPgFirstDay("sun");
    setPgFullWidth(false);
    setPgRequired(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控示例状态
  const [controlledDate, setControlledDate] = useState<string | null>("2026-12-18");

  // 快捷底栏示例状态
  const [shortcutDate, setShortcutDate] = useState<string | null>("2026-12-13");
  const [shortcutOpen, setShortcutOpen] = useState(false);

  // 表单集成状态
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formResult, setFormResult] = useState<string | null>(null);

  const handlePickerFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const val = String(formData.get("appointmentDate") ?? "").trim();
    if (!val) {
      setFormErrors({ appointmentDate: "请选择有效的预约日期" });
      setFormResult(null);
      return;
    }
    setFormErrors({});
    setFormResult(`预约提交成功：appointmentDate=${val}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">DatePicker 日期选择器</h2>
          <p className="docs-section-header__desc">
            将分段日期输入（<code>DateField</code>）与弹出式日历面板（<code>DatePicker.Popover</code> + <code>Calendar</code>）有机融合的复合选择器，支持键盘分段直输与点选日历双向同步、范围约束、禁用规则与表单校验集成。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          可直接编辑左侧日期分段，或点击右侧日历图标弹出月历面板点选日期（按 <code>Esc</code> 或点击外部自动关闭）。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div
              className="docs-demo-stage__center-stack"
              style={pgFullWidth ? { width: "100%" } : undefined}
            >
              <DatePicker
                value={pgValue}
                onChange={setPgValue}
                firstDayOfWeek={pgFirstDay}
                fullWidth={pgFullWidth}
                isRequired={pgRequired}
                isDisabled={pgDisabled}
                isReadOnly={pgReadOnly}
                isInvalid={pgInvalid}
                style={pgFullWidth ? undefined : { width: 260, maxWidth: "100%" }}
              >
                <Label>选择日期</Label>
                <DateField.Group>
                  <DateField.Input>
                    {(segment) => <DateField.Segment segment={segment} />}
                  </DateField.Input>
                  <DateField.Suffix>
                    <DatePicker.Trigger>
                      <DatePicker.TriggerIndicator />
                    </DatePicker.Trigger>
                  </DateField.Suffix>
                </DateField.Group>
                <Description>支持分段键入或点击右侧图标展开日历。</Description>
                <FieldError>所选日期无效，请重新选择。</FieldError>
                <DatePicker.Popover>
                  <Calendar aria-label="交互预览弹出日历" />
                </DatePicker.Popover>
              </DatePicker>
              <Badge tone="primary">已选日期：{pgValue ?? "未选择"}</Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">firstDayOfWeek</span>
                  <div className="docs-playground__segmented" role="group" aria-label="周起始日">
                    <button
                      type="button"
                      className={
                        pgFirstDay === "sun"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("sun")}
                    >
                      周日
                    </button>
                    <button
                      type="button"
                      className={
                        pgFirstDay === "mon"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("mon")}
                    >
                      周一
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          组合 <code>DateField.Group</code>、<code>DatePicker.Trigger</code> 与 <code>DatePicker.Popover</code>，选中日期后自动回填并收起浮层。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DatePicker fullWidth>
              <Label>出生日期</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>
              <Description>点击右侧日历图标或直接键入年 / 月 / 日。</Description>
              <DatePicker.Popover>
                <Calendar aria-label="出生日期日历" />
              </DatePicker.Popover>
            </DatePicker>
          </div>
        </div>
      </Card>

      {/* 2. 可选范围与不可用日期 */}
      <Card title="2. 可选范围与不可用日期" extra={<Badge>minValue · maxValue · isDateUnavailable</Badge>}>
        <p className="docs-card-desc">
          同时限制可选范围为 2026-12-05 至 2026-12-25，并屏蔽所有周末日期；弹出的日历面板自动同步禁用规则。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DatePicker
              fullWidth
              defaultValue="2026-12-14"
              minValue="2026-12-05"
              maxValue="2026-12-25"
              isDateUnavailable={isWeekendCalendarDate}
            >
              <Label>工作日预约</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>
              <Description>仅支持 2026-12-05 至 2026-12-25 内的工作日。</Description>
              <FieldError>日期超出有效范围，请重新选择。</FieldError>
              <DatePicker.Popover>
                <Calendar aria-label="工作日预约日历" />
              </DatePicker.Popover>
            </DatePicker>
          </div>
        </div>
      </Card>

      {/* 3. 禁用与只读 */}
      <Card title="3. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          禁用或只读态下自动锁定分段输入与日历触发按钮。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DatePicker fullWidth isDisabled defaultValue="2026-12-13">
              <Label>禁用状态（isDisabled）</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>
            </DatePicker>

            <DatePicker fullWidth isReadOnly defaultValue="2026-12-13">
              <Label>只读状态（isReadOnly）</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>
            </DatePicker>
          </div>
        </div>
      </Card>

      {/* 4. 受控模式 */}
      <Card title="4. 受控模式" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 由外部状态双向控制，支持快捷按钮同步更新。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 280 }}>
            <DatePicker fullWidth value={controlledDate} onChange={setControlledDate}>
              <Label>发布日期</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>
              <DatePicker.Popover>
                <Calendar aria-label="发布日期日历" />
              </DatePicker.Popover>
            </DatePicker>

            <Badge tone="primary">当前值：{controlledDate ?? "（空）"}</Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledDate(today)}
              >
                设为今天
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledDate(null)}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 5. 带快捷底栏的日历浮层 */}
      <Card title="5. 带快捷底栏的浮层" extra={<Badge>Custom Footer</Badge>}>
        <p className="docs-card-desc">
          利用复合结构的灵活性，可在 <code>DatePicker.Popover</code> 底部扩展「今天」「清除」等快捷操作栏。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <DatePicker
              fullWidth
              value={shortcutDate}
              onChange={setShortcutDate}
              isOpen={shortcutOpen}
              onOpenChange={setShortcutOpen}
            >
              <Label>截止日期</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>
              <DatePicker.Popover>
                <Calendar aria-label="截止日期日历" />
                <div className="nd-date-picker__popover-footer">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setShortcutDate(null);
                      setShortcutOpen(false);
                    }}
                  >
                    清除
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setShortcutDate(today);
                      setShortcutOpen(false);
                    }}
                  >
                    选择今天
                  </Button>
                </div>
              </DatePicker.Popover>
            </DatePicker>
          </div>
        </div>
      </Card>

      {/* 6. 表单集成 */}
      <Card title="6. 表单集成" extra={<Badge>Form · validationErrors</Badge>}>
        <p className="docs-card-desc">
          在 <code>Form</code> 中结合 <code>name</code>、<code>isRequired</code> 与 <code>validationErrors</code> 完成日期必填校验与数据提交。
        </p>
        <div className="docs-demo-stage">
          <Form
            validationBehavior="aria"
            validationErrors={formErrors}
            style={{ width: 300 }}
            onSubmit={handlePickerFormSubmit}
          >
            <DatePicker name="appointmentDate" fullWidth isRequired>
              <Label>预约日期</Label>
              <DateField.Group>
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <DatePicker.Trigger>
                    <DatePicker.TriggerIndicator />
                  </DatePicker.Trigger>
                </DateField.Suffix>
              </DateField.Group>
              <Description>支持通过日历选择或直接键入日期后提交。</Description>
              <FieldError />
              <DatePicker.Popover>
                <Calendar aria-label="预约日期日历" />
              </DatePicker.Popover>
            </DatePicker>

            <Button type="submit" size="sm" variant="primary" style={{ alignSelf: "flex-start" }}>
              提交预约
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </Form>
        </div>
      </Card>
    </div>
  );
}

function DateRangePickerShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState<DateRangeValue | null>({
    start: "2026-12-10",
    end: "2026-12-18",
  });
  const [pgFirstDay, setPgFirstDay] = useState<"sun" | "mon">("sun");
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgValue({ start: "2026-12-10", end: "2026-12-18" });
    setPgFirstDay("sun");
    setPgFullWidth(false);
    setPgRequired(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控示例状态
  const [controlledRange, setControlledRange] = useState<DateRangeValue | null>({
    start: "2026-12-13",
    end: "2026-12-20",
  });

  // 快捷底栏示例状态
  const [shortcutRange, setShortcutRange] = useState<DateRangeValue | null>({
    start: "2026-12-13",
    end: "2026-12-19",
  });
  const [shortcutOpen, setShortcutOpen] = useState(false);

  // 表单集成状态
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleRangeFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const start = String(formData.get("tripStart") ?? "").trim();
    const end = String(formData.get("tripEnd") ?? "").trim();
    if (!start || !end) {
      setFormErrors({ trip: "请选择完整的起止行程日期" });
      setFormResult(null);
      return;
    }
    setFormErrors({});
    setFormResult(`提交成功：${start} 至 ${end}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">DateRangePicker 日期范围选择器</h2>
          <p className="docs-section-header__desc">
            用于选择连续起止日期区间的复合组件（<code>DateRangePicker.Group</code>、<code>Input</code>、<code>RangeSeparator</code>、<code>Trigger</code>、<code>Popover</code> + <code>RangeCalendar</code>），支持分段直输与两步点选范围预览、边界约束与表单校验联动。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          可直接编辑左侧起止日期分段，或点击右侧日历图标弹出 <code>RangeCalendar</code> 两步点选日期区间。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div
              className="docs-demo-stage__center-stack"
              style={pgFullWidth ? { width: "100%" } : undefined}
            >
              <DateRangePicker
                value={pgValue}
                onChange={setPgValue}
                firstDayOfWeek={pgFirstDay}
                fullWidth={pgFullWidth}
                isRequired={pgRequired}
                isDisabled={pgDisabled}
                isReadOnly={pgReadOnly}
                isInvalid={pgInvalid}
                style={pgFullWidth ? undefined : { width: 320, maxWidth: "100%" }}
              >
                <Label>行程日期</Label>
                <DateRangePicker.Group>
                  <div className="nd-date-range-picker__inputs">
                    <DateRangePicker.Input slot="start" />
                    <DateRangePicker.RangeSeparator />
                    <DateRangePicker.Input slot="end" />
                  </div>
                  <DateRangePicker.Trigger>
                    <DateRangePicker.TriggerIndicator />
                  </DateRangePicker.Trigger>
                </DateRangePicker.Group>
                <Description>点击右侧图标展开范围日历，依次点选起始与结束日期。</Description>
                <FieldError>所选日期范围无效，请重新选择。</FieldError>
                <DateRangePicker.Popover>
                  <RangeCalendar aria-label="交互预览范围日历" />
                </DateRangePicker.Popover>
              </DateRangePicker>
              <Badge tone="primary">
                已选区间：{pgValue ? `${pgValue.start} ~ ${pgValue.end}` : "未选择"}
              </Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">firstDayOfWeek</span>
                  <div className="docs-playground__segmented" role="group" aria-label="周起始日">
                    <button
                      type="button"
                      className={
                        pgFirstDay === "sun"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("sun")}
                    >
                      周日
                    </button>
                    <button
                      type="button"
                      className={
                        pgFirstDay === "mon"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("mon")}
                    >
                      周一
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          组合起止分段输入框、分隔符与 <code>RangeCalendar</code> 浮层，完成连续日期区间选择。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <DateRangePicker fullWidth>
              <Label>差旅时间</Label>
              <DateRangePicker.Group>
                <div className="nd-date-range-picker__inputs">
                  <DateRangePicker.Input slot="start" />
                  <DateRangePicker.RangeSeparator />
                  <DateRangePicker.Input slot="end" />
                </div>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateRangePicker.Group>
              <Description>支持分段键入或弹出范围日历两步点选。</Description>
              <DateRangePicker.Popover>
                <RangeCalendar aria-label="差旅时间日历" />
              </DateRangePicker.Popover>
            </DateRangePicker>
          </div>
        </div>
      </Card>

      {/* 2. 可选范围与不可用日期 */}
      <Card title="2. 可选范围与不可用日期" extra={<Badge>minValue · maxValue · isDateUnavailable</Badge>}>
        <p className="docs-card-desc">
          限制起止范围在 2026-12-01 至 2026-12-31 内并禁用周末日期，弹出范围日历自动同步约束。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <DateRangePicker
              fullWidth
              defaultValue={{ start: "2026-12-14", end: "2026-12-18" }}
              minValue="2026-12-01"
              maxValue="2026-12-31"
              isDateUnavailable={isWeekendCalendarDate}
            >
              <Label>迭代排期（仅限 12 月工作日）</Label>
              <DateRangePicker.Group>
                <div className="nd-date-range-picker__inputs">
                  <DateRangePicker.Input slot="start" />
                  <DateRangePicker.RangeSeparator />
                  <DateRangePicker.Input slot="end" />
                </div>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateRangePicker.Group>
              <FieldError>日期范围超出 2026 年 12 月边界。</FieldError>
              <DateRangePicker.Popover>
                <RangeCalendar aria-label="迭代排期日历" />
              </DateRangePicker.Popover>
            </DateRangePicker>
          </div>
        </div>
      </Card>

      {/* 3. 禁用与只读 */}
      <Card title="3. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          禁用或只读态下锁定起止分段输入与浮层触发按钮。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <DateRangePicker
              fullWidth
              isDisabled
              defaultValue={{ start: "2026-12-01", end: "2026-12-10" }}
            >
              <Label>禁用状态（isDisabled）</Label>
              <DateRangePicker.Group>
                <div className="nd-date-range-picker__inputs">
                  <DateRangePicker.Input slot="start" />
                  <DateRangePicker.RangeSeparator />
                  <DateRangePicker.Input slot="end" />
                </div>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateRangePicker.Group>
            </DateRangePicker>

            <DateRangePicker
              fullWidth
              isReadOnly
              defaultValue={{ start: "2026-12-01", end: "2026-12-10" }}
            >
              <Label>只读状态（isReadOnly）</Label>
              <DateRangePicker.Group>
                <div className="nd-date-range-picker__inputs">
                  <DateRangePicker.Input slot="start" />
                  <DateRangePicker.RangeSeparator />
                  <DateRangePicker.Input slot="end" />
                </div>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateRangePicker.Group>
            </DateRangePicker>
          </div>
        </div>
      </Card>

      {/* 4. 受控模式 */}
      <Card title="4. 受控模式" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控同步起止区间，支持外部快捷按钮设置。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 320 }}>
            <DateRangePicker
              fullWidth
              value={controlledRange}
              onChange={setControlledRange}
            >
              <Label>统计周期</Label>
              <DateRangePicker.Group>
                <div className="nd-date-range-picker__inputs">
                  <DateRangePicker.Input slot="start" />
                  <DateRangePicker.RangeSeparator />
                  <DateRangePicker.Input slot="end" />
                </div>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateRangePicker.Group>
              <DateRangePicker.Popover>
                <RangeCalendar aria-label="统计周期日历" />
              </DateRangePicker.Popover>
            </DateRangePicker>

            <Badge tone="primary">
              当前区间：{controlledRange ? `${controlledRange.start} ~ ${controlledRange.end}` : "（空）"}
            </Badge>

            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setControlledRange({ start: "2026-12-01", end: "2026-12-31" })
                }
              >
                设为整月
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledRange(null)}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 5. 带快捷区间的浮层底栏 */}
      <Card title="5. 带快捷区间的浮层" extra={<Badge>Quick Presets</Badge>}>
        <p className="docs-card-desc">
          在 <code>DateRangePicker.Popover</code> 底部扩展「清除」「近 7 天」快捷预设，提升报表筛选效率。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 320 }}>
            <DateRangePicker
              fullWidth
              value={shortcutRange}
              onChange={setShortcutRange}
              isOpen={shortcutOpen}
              onOpenChange={setShortcutOpen}
            >
              <Label>数据查询窗口</Label>
              <DateRangePicker.Group>
                <div className="nd-date-range-picker__inputs">
                  <DateRangePicker.Input slot="start" />
                  <DateRangePicker.RangeSeparator />
                  <DateRangePicker.Input slot="end" />
                </div>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateRangePicker.Group>
              <DateRangePicker.Popover>
                <RangeCalendar aria-label="数据查询日历" />
                <div className="nd-date-picker__popover-footer">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setShortcutRange(null);
                      setShortcutOpen(false);
                    }}
                  >
                    清除
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setShortcutRange({ start: "2026-12-07", end: "2026-12-13" });
                      setShortcutOpen(false);
                    }}
                  >
                    近 7 天
                  </Button>
                </div>
              </DateRangePicker.Popover>
            </DateRangePicker>
          </div>
        </div>
      </Card>

      {/* 6. 表单集成 */}
      <Card title="6. 表单集成" extra={<Badge>Form · validationErrors</Badge>}>
        <p className="docs-card-desc">
          在 <code>Form</code> 中自动产出 <code>tripStart</code> 与 <code>tripEnd</code> 两个隐藏字段，并支持 <code>validationErrors</code> 与 <code>&lt;FieldError /&gt;</code> 自动联动。
        </p>
        <div className="docs-demo-stage">
          <Form
            validationBehavior="aria"
            validationErrors={formErrors}
            style={{ width: 320 }}
            onSubmit={handleRangeFormSubmit}
          >
            <DateRangePicker name="trip" fullWidth isRequired>
              <Label>出差行程</Label>
              <DateRangePicker.Group>
                <div className="nd-date-range-picker__inputs">
                  <DateRangePicker.Input slot="start" />
                  <DateRangePicker.RangeSeparator />
                  <DateRangePicker.Input slot="end" />
                </div>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateRangePicker.Group>
              <Description>提交后将通过 FormData 收集 tripStart 与 tripEnd。</Description>
              <FieldError />
              <DateRangePicker.Popover>
                <RangeCalendar aria-label="出差行程日历" />
              </DateRangePicker.Popover>
            </DateRangePicker>

            <Button type="submit" size="sm" variant="primary" style={{ alignSelf: "flex-start" }}>
              提交申请
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </Form>
        </div>
      </Card>
    </div>
  );
}

function RangeCalendarShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgValue, setPgValue] = useState<DateRangeValue | null>({
    start: "2026-12-10",
    end: "2026-12-18",
  });
  const [pgMonths, setPgMonths] = useState<1 | 2>(1);
  const [pgFirstDay, setPgFirstDay] = useState<"sun" | "mon">("sun");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgValue({ start: "2026-12-10", end: "2026-12-18" });
    setPgMonths(1);
    setPgFirstDay("sun");
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控示例状态
  const [controlledRange, setControlledRange] = useState<DateRangeValue>({
    start: "2026-12-13",
    end: "2026-12-20",
  });

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">RangeCalendar 范围日历</h2>
          <p className="docs-section-header__desc">
            用于直观选择连续起止日期区间的范围日历组件，支持两步点选与悬停实时连续范围高亮、单月/双月并排视图（<code>visibleMonths</code>）、快捷选年、范围边界与不可用日期规则。
          </p>
        </div>
        <Badge tone="primary">Range</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          在左侧日历中依次点选起始与结束日期体验范围高亮与悬停预览，通过右侧面板切换单/双月视图与状态。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div className="docs-demo-stage__center-stack">
              <RangeCalendar
                aria-label="交互预览范围日历"
                value={pgValue}
                onChange={setPgValue}
                visibleMonths={pgMonths}
                firstDayOfWeek={pgFirstDay}
                isDisabled={pgDisabled}
                isReadOnly={pgReadOnly}
                isInvalid={pgInvalid}
                errorMessage="所选区间超出最大允许天数，请重新选择。"
              />
              <Badge tone={pgInvalid ? "danger" : "primary"}>
                已选区间：{pgValue ? `${pgValue.start} ~ ${pgValue.end}` : "未选择"}
              </Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">visibleMonths</span>
                  <div className="docs-playground__segmented" role="group" aria-label="显示月数">
                    <button
                      type="button"
                      className={
                        pgMonths === 1
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgMonths(1)}
                    >
                      单月
                    </button>
                    <button
                      type="button"
                      className={
                        pgMonths === 2
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgMonths(2)}
                    >
                      双月
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">firstDayOfWeek</span>
                  <div className="docs-playground__segmented" role="group" aria-label="周起始日">
                    <button
                      type="button"
                      className={
                        pgFirstDay === "sun"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("sun")}
                    >
                      周日
                    </button>
                    <button
                      type="button"
                      className={
                        pgFirstDay === "mon"
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgFirstDay("mon")}
                    >
                      周一
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          第一次点击确定起始日期，移动鼠标实时预览连续区间，第二次点击自动排序完成选择。
        </p>
        <div className="docs-demo-stage">
          <RangeCalendar aria-label="默认范围日历" />
        </div>
      </Card>

      {/* 2. 默认值 */}
      <Card title="2. 默认值" extra={<Badge>defaultValue</Badge>}>
        <p className="docs-card-desc">
          通过 <code>defaultValue={`{ start, end }`}</code> 设置非受控初始选中区间。
        </p>
        <div className="docs-demo-stage">
          <RangeCalendar
            aria-label="默认区间范围日历"
            defaultValue={{ start: "2026-12-08", end: "2026-12-16" }}
          />
        </div>
      </Card>

      {/* 3. 双月视图 */}
      <Card title="3. 双月视图" extra={<Badge tone="primary">visibleMonths={"{2}"}</Badge>}>
        <p className="docs-card-desc">
          设置 <code>visibleMonths={"{2}"}</code> 并排展示连续两个月份，便于跨月选择较长日期区间。
        </p>
        <div className="docs-demo-stage">
          <RangeCalendar
            aria-label="双月范围日历"
            visibleMonths={2}
            defaultValue={{ start: "2026-12-22", end: "2027-01-05" }}
          />
        </div>
      </Card>

      {/* 4. 可选范围与不可用日期 */}
      <Card title="4. 可选范围与不可用日期" extra={<Badge>minValue · maxValue · isDateUnavailable</Badge>}>
        <p className="docs-card-desc">
          限制可选边界为 2026-12-05 至 2026-12-28，并屏蔽所有周末日期。
        </p>
        <div className="docs-demo-stage">
          <RangeCalendar
            aria-label="受限范围日历"
            defaultValue={{ start: "2026-12-14", end: "2026-12-18" }}
            minValue="2026-12-05"
            maxValue="2026-12-28"
            isDateUnavailable={isWeekendCalendarDate}
          />
        </div>
      </Card>

      {/* 5. 禁用与只读 */}
      <Card title="5. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          支持整组禁用（<code>isDisabled</code>）与只读锁定（<code>isReadOnly</code>）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>禁用状态（isDisabled）</Label>
              <RangeCalendar
                aria-label="禁用范围日历"
                defaultValue={{ start: "2026-12-10", end: "2026-12-15" }}
                isDisabled
              />
            </div>

            <div className="docs-demo-stage__center-stack" style={{ gap: "var(--spacing-xs)" }}>
              <Label>只读状态（isReadOnly）</Label>
              <RangeCalendar
                aria-label="只读范围日历"
                defaultValue={{ start: "2026-12-10", end: "2026-12-15" }}
                isReadOnly
              />
            </div>
          </div>
        </div>
      </Card>

      {/* 6. 受控模式 */}
      <Card title="6. 受控模式" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控同步选中的起止日期区间，支持外部快捷按钮切换。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <RangeCalendar
              aria-label="受控范围日历"
              value={controlledRange}
              onChange={setControlledRange}
            />
            <Badge tone="primary">
              当前区间：{controlledRange.start} ~ {controlledRange.end}
            </Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setControlledRange({ start: "2026-12-01", end: "2026-12-07" })
                }
              >
                第一周
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  setControlledRange({ start: "2026-12-13", end: "2026-12-20" })
                }
              >
                重置默认
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function TimeFieldShowcase() {
  // 用法 Playground 状态
  const [pgOpen, setPgOpen] = useState(true);
  const [pgGranularity, setPgGranularity] = useState<"hour" | "minute" | "second">("minute");
  const [pgHourCycle, setPgHourCycle] = useState<12 | 24>(24);
  const [pgValue, setPgValue] = useState<string | null>("14:30");
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const handleGranularityChange = (next: "hour" | "minute" | "second") => {
    setPgGranularity(next);
    if (next === "second") {
      setPgValue("14:30:00");
    } else if (next === "hour") {
      setPgValue("14:00");
    } else {
      setPgValue("14:30");
    }
  };

  const resetPlayground = () => {
    setPgGranularity("minute");
    setPgHourCycle(24);
    setPgValue("14:30");
    setPgFullWidth(false);
    setPgRequired(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
  };

  // 受控示例状态
  const [controlledTime, setControlledTime] = useState<string | null>("11:45");

  // 表单集成状态
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formResult, setFormResult] = useState<string | null>(null);

  const handleTimeFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const val = String(formData.get("meetingTime") ?? "").trim();
    if (!val) {
      setFormErrors({ meetingTime: "请输入完整的会议时间（时 : 分）" });
      setFormResult(null);
      return;
    }
    setFormErrors({});
    setFormResult(`提交成功：meetingTime=${val}`);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">TimeField 时间字段</h2>
          <p className="docs-section-header__desc">
            分段式时间输入复合组件（<code>TimeField.Group</code>、<code>TimeField.Prefix</code>、<code>TimeField.Input</code>、<code>TimeField.Segment</code>、<code>TimeField.Suffix</code>），支持 12/24 小时制、小时/分钟/秒多级精度、键盘步进调节、范围校验及表单无缝集成。
          </p>
        </div>
        <Badge tone="primary">Compound</Badge>
      </div>

      {/* 交互式用法卡片 */}
      <Card title="用法" extra={<Badge tone="primary">Interactive</Badge>}>
        <p className="docs-card-desc">
          点击左侧时/分/秒分段可直接键入数字或按 <code>↑ / ↓</code> 步进，通过右侧面板切换精度、时制与状态。
        </p>
        <div
          className={
            pgOpen ? "docs-playground" : "docs-playground docs-playground--collapsed"
          }
        >
          {!pgOpen && (
            <button
              type="button"
              className="docs-playground__icon-btn docs-playground__floating-toggle"
              aria-label="展开属性面板"
              title="展开属性面板"
              onClick={() => setPgOpen(true)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div
              className="docs-demo-stage__center-stack"
              style={pgFullWidth ? { width: "100%" } : undefined}
            >
              <TimeField
                granularity={pgGranularity}
                hourCycle={pgHourCycle}
                value={pgValue}
                onChange={setPgValue}
                fullWidth={pgFullWidth}
                isRequired={pgRequired}
                isDisabled={pgDisabled}
                isReadOnly={pgReadOnly}
                isInvalid={pgInvalid}
                style={pgFullWidth ? undefined : { width: 260, maxWidth: "100%" }}
              >
                <Label>活动时间</Label>
                <TimeField.Group>
                  <TimeField.Prefix>
                    <Clock size={15} aria-hidden="true" />
                  </TimeField.Prefix>
                  <TimeField.Input>
                    {(segment) => <TimeField.Segment segment={segment} />}
                  </TimeField.Input>
                </TimeField.Group>
                <Description>支持键盘数字输入与 ↑ / ↓ / ← / → 导航。</Description>
                <FieldError>所填时间不符合要求，请重新调整。</FieldError>
              </TimeField>
              <Badge tone="primary">当前值（24h）：{pgValue ?? "未填完"}</Badge>
            </div>
          </div>

          {pgOpen && (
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
                  onClick={() => setPgOpen(false)}
                >
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">granularity</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="时间精度"
                  >
                    {(["hour", "minute", "second"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        className={
                          pgGranularity === g
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => handleGranularityChange(g)}
                      >
                        {g === "hour" ? "时" : g === "minute" ? "分" : "秒"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">hourCycle</span>
                  <div className="docs-playground__segmented" role="group" aria-label="小时制">
                    <button
                      type="button"
                      className={
                        pgHourCycle === 24
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgHourCycle(24)}
                    >
                      24 小时制
                    </button>
                    <button
                      type="button"
                      className={
                        pgHourCycle === 12
                          ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                          : "docs-playground__segmented-btn"
                      }
                      onClick={() => setPgHourCycle(12)}
                    >
                      12 小时制
                    </button>
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          组合 <code>Label</code>、<code>TimeField.Group</code>、<code>TimeField.Input</code> 与 <code>Description</code> 构建标准时间字段。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <TimeField fullWidth>
              <Label>提醒时间</Label>
              <TimeField.Group>
                <TimeField.Prefix>
                  <Clock size={15} aria-hidden="true" />
                </TimeField.Prefix>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
              <Description>按 时 : 分 依次输入，支持 Backspace 清空单段。</Description>
            </TimeField>
          </div>
        </div>
      </Card>

      {/* 2. 12/24 小时制 */}
      <Card title="2. 12 / 24 小时制" extra={<Badge>hourCycle</Badge>}>
        <p className="docs-card-desc">
          通过 <code>hourCycle</code> 切换 24 小时制与 12 小时制（点击「上午 / 下午」或按空格键切换时段）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <TimeField fullWidth hourCycle={24} defaultValue="16:45">
              <Label>24 小时制（默认）</Label>
              <TimeField.Group>
                <TimeField.Prefix>
                  <Clock size={15} aria-hidden="true" />
                </TimeField.Prefix>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>24H</TimeField.Suffix>
              </TimeField.Group>
            </TimeField>

            <TimeField fullWidth hourCycle={12} defaultValue="16:45">
              <Label>12 小时制（上午 / 下午）</Label>
              <TimeField.Group>
                <TimeField.Prefix>
                  <Clock size={15} aria-hidden="true" />
                </TimeField.Prefix>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>12H</TimeField.Suffix>
              </TimeField.Group>
            </TimeField>
          </div>
        </div>
      </Card>

      {/* 3. 时间精度 */}
      <Card title="3. 时间精度" extra={<Badge>granularity</Badge>}>
        <p className="docs-card-desc">
          支持 <code>hour</code>、<code>minute</code> 与 <code>second</code> 三种精度级别。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <TimeField fullWidth granularity="hour" defaultValue="09:00">
              <Label>仅小时（granularity=&quot;hour&quot;）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
            </TimeField>

            <TimeField fullWidth granularity="second" defaultValue="09:30:45">
              <Label>精确到秒（granularity=&quot;second&quot;）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
            </TimeField>
          </div>
        </div>
      </Card>

      {/* 4. 范围限制与无效校验 */}
      <Card title="4. 范围限制与无效校验" extra={<Badge tone="danger">minValue · maxValue</Badge>}>
        <p className="docs-card-desc">
          设置工作时间范围 <code>09:00</code> ~ <code>18:00</code>，超出范围时自动触发危险态与 <code>FieldError</code>。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <TimeField
              fullWidth
              isRequired
              defaultValue="20:30"
              minValue="09:00"
              maxValue="18:00"
            >
              <Label>客服预约时间（09:00 ~ 18:00）</Label>
              <TimeField.Group>
                <TimeField.Prefix>
                  <Clock size={15} aria-hidden="true" />
                </TimeField.Prefix>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
              <FieldError>预约时间必须在 09:00 至 18:00 之间。</FieldError>
            </TimeField>
          </div>
        </div>
      </Card>

      {/* 5. 禁用与只读 */}
      <Card title="5. 禁用与只读" extra={<Badge>isDisabled · isReadOnly</Badge>}>
        <p className="docs-card-desc">
          支持禁用（<code>isDisabled</code>）与只读（<code>isReadOnly</code>）状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: 280 }}>
            <TimeField fullWidth isDisabled defaultValue="09:00">
              <Label>禁用状态（isDisabled）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
            </TimeField>

            <TimeField fullWidth isReadOnly defaultValue="18:00">
              <Label>只读状态（isReadOnly）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
            </TimeField>
          </div>
        </div>
      </Card>

      {/* 6. 受控模式 */}
      <Card title="6. 受控模式" extra={<Badge tone="primary">value · onChange</Badge>}>
        <p className="docs-card-desc">
          通过 <code>value</code> 与 <code>onChange</code> 受控管理时间字符串，支持外部快捷按钮更新。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: 280 }}>
            <TimeField fullWidth value={controlledTime} onChange={setControlledTime}>
              <Label>会议开始时间</Label>
              <TimeField.Group>
                <TimeField.Prefix>
                  <Clock size={15} aria-hidden="true" />
                </TimeField.Prefix>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
            </TimeField>
            <Badge tone="primary">当前值：{controlledTime ?? "（空）"}</Badge>
            <div className="docs-row">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledTime("09:30")}
              >
                设为 09:30
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledTime(null)}
              >
                清空
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* 7. 表单集成 */}
      <Card title="7. 表单集成" extra={<Badge>Form · validationErrors</Badge>}>
        <p className="docs-card-desc">
          在 <code>Form</code> 中结合 <code>name</code>、<code>isRequired</code> 与 <code>validationErrors</code> 完成时间字段必填校验与提交。
        </p>
        <div className="docs-demo-stage">
          <Form
            validationBehavior="aria"
            validationErrors={formErrors}
            style={{ width: 300 }}
            onSubmit={handleTimeFormSubmit}
          >
            <TimeField name="meetingTime" fullWidth isRequired>
              <Label>例会时间</Label>
              <TimeField.Group>
                <TimeField.Prefix>
                  <Clock size={15} aria-hidden="true" />
                </TimeField.Prefix>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
              </TimeField.Group>
              <Description>提交后将通过 FormData 自动收集 24 小时制时间。</Description>
              <FieldError />
            </TimeField>

            <Button type="submit" size="sm" variant="primary" style={{ alignSelf: "flex-start" }}>
              提交表单
            </Button>

            {formResult && <Badge tone="success">{formResult}</Badge>}
          </Form>
        </div>
      </Card>
    </div>
  );
}

function FoundationView({
  activeItem,
  query,
}: {
  activeItem: FoundationItem;
  query: string;
}) {
  const normalizedQuery = query.trim().toLowerCase();

  if (activeItem === "colors") {
    const filteredGroups = COLOR_GROUPS.map((group) => ({
      ...group,
      items: normalizedQuery
        ? group.items.filter(
            (item) =>
              item.name.toLowerCase().includes(normalizedQuery) ||
              item.token.toLowerCase().includes(normalizedQuery) ||
              item.value.toLowerCase().includes(normalizedQuery),
          )
        : group.items,
    })).filter((group) => group.items.length > 0);

    return (
      <div className="docs-stack">
        <div className="docs-section-header">
          <div>
            <h2 className="docs-section-header__title">色彩规范</h2>
            <p className="docs-section-header__desc">
              New Design System 完整色彩 Token（Light 模式），所有视觉样式统一消费语义化 CSS 变量。
            </p>
          </div>
          <Badge tone="success">56 Color Tokens</Badge>
        </div>

        {filteredGroups.length === 0 ? (
          <div className="docs-empty">未找到匹配 “{query}” 的色彩 Token</div>
        ) : (
          filteredGroups.map((group) => (
            <section key={group.id} className="docs-group">
              <div className="docs-group__header">
                <h3 className="docs-group__title">{group.title}</h3>
                <Badge>{group.items.length} Tokens</Badge>
              </div>
              <div className="docs-swatches">
                {group.items.map((swatch) => (
                  <div key={swatch.token} className="docs-swatch">
                    <div
                      className="docs-swatch__color"
                      style={{ backgroundColor: `var(${swatch.token})` }}
                    />
                    <span className="docs-swatch__label">{swatch.name}</span>
                    <code className="docs-swatch__token">{swatch.token}</code>
                    <span className="docs-swatch__value">{swatch.value}</span>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    );
  }

  if (activeItem === "typography") {
    return (
      <div className="docs-stack">
        <div className="docs-section-header">
          <div>
            <h2 className="docs-section-header__title">字体排版</h2>
            <p className="docs-section-header__desc">
              包含 Font Family（3）、Font Weight（3）、Heading H1–H5（10）与 Body XL–XS（10）共 26 个 Token。
            </p>
          </div>
          <Badge tone="primary">26 Typography Tokens</Badge>
        </div>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">字体族 (Font Family)</h3>
            <Badge>3 Tokens</Badge>
          </div>
          <div className="docs-surface docs-type-list">
            {FONT_FAMILY_TOKENS.map((item) => (
              <div key={item.token} className="docs-type-item">
                <div>
                  <div
                    style={{
                      fontFamily: `var(${item.token})`,
                      fontSize: "var(--font-size-body-l)",
                      lineHeight: "var(--line-height-body-l)",
                      fontWeight: "var(--font-weight-medium)",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {item.sample}
                  </div>
                  <code className="docs-swatch__token">{item.token}</code>
                </div>
                <Badge>{item.name}</Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">字重 (Font Weight)</h3>
            <Badge>3 Tokens</Badge>
          </div>
          <div className="docs-surface docs-type-list">
            {FONT_WEIGHT_TOKENS.map((item) => (
              <div key={item.token} className="docs-type-item">
                <div>
                  <div
                    style={{
                      fontWeight: `var(${item.token})`,
                      fontSize: "var(--font-size-body-l)",
                      lineHeight: "var(--line-height-body-l)",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {item.sample}
                  </div>
                  <code className="docs-swatch__token">{item.token}</code>
                </div>
                <Badge>{item.value}</Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">标题字阶 (Heading H1–H5)</h3>
            <Badge>10 Tokens</Badge>
          </div>
          <div className="docs-surface docs-type-list">
            {HEADING_SCALE_TOKENS.map((item) => (
              <div key={item.name} className="docs-type-item">
                <div>
                  <div
                    style={{
                      fontSize: `var(${item.sizeToken})`,
                      lineHeight: `var(${item.lineHeightToken})`,
                      fontWeight: "var(--font-weight-bold)",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {item.name} — New Design System
                  </div>
                  <div className="docs-type-meta">
                    <code className="docs-swatch__token">{item.sizeToken}</code>
                    <code className="docs-swatch__token">{item.lineHeightToken}</code>
                  </div>
                </div>
                <Badge>
                  {item.sizeValue} / {item.lineHeightValue}
                </Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">正文字阶 (Body XL–XS)</h3>
            <Badge>10 Tokens</Badge>
          </div>
          <div className="docs-surface docs-type-list">
            {BODY_SCALE_TOKENS.map((item) => (
              <div key={item.name} className="docs-type-item">
                <div>
                  <div
                    style={{
                      fontSize: `var(${item.sizeToken})`,
                      lineHeight: `var(${item.lineHeightToken})`,
                      fontWeight: "var(--font-weight-regular)",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {item.name} — 面向企业级的 Web 产品设计、组件与页面工程标准
                  </div>
                  <div className="docs-type-meta">
                    <code className="docs-swatch__token">{item.sizeToken}</code>
                    <code className="docs-swatch__token">{item.lineHeightToken}</code>
                  </div>
                </div>
                <Badge>
                  {item.sizeValue} / {item.lineHeightValue}
                </Badge>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (activeItem === "dimensions") {
    return (
      <div className="docs-stack">
        <div className="docs-section-header">
          <div>
            <h2 className="docs-section-header__title">尺寸、圆角与间距</h2>
            <p className="docs-section-header__desc">
              严格遵循 4px 基础网格、语义化圆角层级与标准控件高度（Control Height 3 + Radius 8 + Spacing 9，共 20 个 Token）。
            </p>
          </div>
          <Badge tone="primary">20 Dimension Tokens</Badge>
        </div>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">控件高度 (Control Height)</h3>
            <Badge>3 Tokens</Badge>
          </div>
          <div className="docs-token-grid">
            {CONTROL_HEIGHT_TOKENS.map((item) => (
              <div key={item.token} className="docs-token-box">
                <span className="docs-swatch__label">
                  {item.name} ({item.value})
                </span>
                <div
                  className="docs-control-height-box"
                  style={{ height: `var(${item.token})` }}
                >
                  {item.value}
                </div>
                <code className="docs-swatch__token">{item.token}</code>
                {item.desc && <span className="docs-swatch__value">{item.desc}</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">圆角规范 (Radius)</h3>
            <Badge>8 Tokens</Badge>
          </div>
          <div className="docs-token-grid">
            {RADIUS_TOKENS.map((item) => (
              <div key={item.token} className="docs-token-box">
                <span className="docs-swatch__label">
                  {item.name} ({item.value})
                </span>
                <div className="docs-radius-box" style={{ borderRadius: `var(${item.token})` }} />
                <code className="docs-swatch__token">{item.token}</code>
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">间距网格 (Spacing · 4px Grid)</h3>
            <Badge>9 Tokens</Badge>
          </div>
          <div className="docs-token-grid">
            {SPACING_TOKENS.map((item) => (
              <div key={item.token} className="docs-token-box">
                <span className="docs-swatch__label">
                  {item.name} ({item.value})
                </span>
                <div className="docs-spacing-bar" style={{ width: `var(${item.token})` }} />
                <code className="docs-swatch__token">{item.token}</code>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (activeItem === "motion") {
    return (
      <div className="docs-stack">
        <div className="docs-section-header">
          <div>
            <h2 className="docs-section-header__title">阴影、动效与透明度</h2>
            <p className="docs-section-header__desc">
              统一卡片阴影层级、交互反馈节奏与状态透明度（Shadow 3 + Motion Duration 4 + Easing 3 + Opacity 3，共 13 个 Token）。
            </p>
          </div>
          <Badge tone="primary">13 Tokens</Badge>
        </div>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">阴影层级 (Shadow / Elevation)</h3>
            <Badge>3 Tokens</Badge>
          </div>
          <div className="docs-token-grid">
            {SHADOW_TOKENS.map((item) => (
              <div key={item.token} className="docs-token-box">
                <span className="docs-swatch__label">{item.name}</span>
                <div className="docs-shadow-stage">
                  <div
                    className="docs-shadow-preview"
                    style={{ boxShadow: `var(${item.token})` }}
                  >
                    {item.name}
                  </div>
                </div>
                <code className="docs-swatch__token">{item.token}</code>
                <span className="docs-swatch__value">{item.desc}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">动效时长 (Motion Duration)</h3>
            <Badge>4 Tokens</Badge>
          </div>
          <div className="docs-surface docs-type-list">
            {MOTION_DURATION_TOKENS.map((item) => (
              <div key={item.token} className="docs-type-item">
                <div>
                  <div className="docs-swatch__label">
                    {item.name} · {item.desc}
                  </div>
                  <code className="docs-swatch__token">{item.token}</code>
                </div>
                <Badge>{item.value}</Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">缓动曲线 (Motion Easing)</h3>
            <Badge>3 Tokens</Badge>
          </div>
          <div className="docs-surface docs-type-list">
            {MOTION_EASING_TOKENS.map((item) => (
              <div key={item.token} className="docs-type-item">
                <div>
                  <div className="docs-swatch__label">
                    {item.name} · {item.desc}
                  </div>
                  <code className="docs-swatch__token">{item.token}</code>
                </div>
                <Badge>{item.value}</Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">透明度 (Opacity)</h3>
            <Badge>3 Tokens</Badge>
          </div>
          <div className="docs-token-grid">
            {OPACITY_TOKENS.map((item) => (
              <div key={item.token} className="docs-token-box">
                <span className="docs-swatch__label">
                  {item.name} ({item.value})
                </span>
                <div className="docs-opacity-stage">
                  <div
                    className="docs-opacity-preview"
                    style={{ opacity: `var(${item.token})` }}
                  >
                    {item.value}
                  </div>
                </div>
                <code className="docs-swatch__token">{item.token}</code>
                <span className="docs-swatch__value">{item.desc}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (activeItem === "icons") {
    const filteredIcons = normalizedQuery
      ? LUCIDE_ICON_GALLERY.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.label.toLowerCase().includes(normalizedQuery),
        )
      : LUCIDE_ICON_GALLERY;

    return (
      <div className="docs-stack">
        <div className="docs-section-header">
          <div>
            <h2 className="docs-section-header__title">图标规范</h2>
            <p className="docs-section-header__desc">
              统一接入 <code>lucide-react</code> 线性图标体系，按钮等交互控件默认采用 <code>16×16px</code> 标准尺寸。
            </p>
          </div>
          <Badge tone="primary">lucide-react</Badge>
        </div>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">常用业务图标示例 (16×16px)</h3>
            <Badge>{filteredIcons.length} Icons</Badge>
          </div>
          {filteredIcons.length === 0 ? (
            <div className="docs-empty">未找到匹配 “{query}” 的图标</div>
          ) : (
            <div className="docs-icon-grid">
              {filteredIcons.map(({ name, label, Component }) => (
                <div key={name} className="docs-icon-tile">
                  <div className="docs-icon-tile__glyph">
                    <Component size={16} />
                  </div>
                  <span className="docs-swatch__label">{label}</span>
                  <code className="docs-swatch__token">{name}</code>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">页面工程标准</h2>
          <p className="docs-section-header__desc">
            通过 PageShell 与 PageHeader 等页面级模板固化企业后台页面的信息层级、间距节奏与动作区规范。
          </p>
        </div>
        <Badge tone="primary">Patterns</Badge>
      </div>

      <section className="docs-group">
        <div className="docs-group__header">
          <h3 className="docs-group__title">PageHeader 示例</h3>
        </div>
        <div className="docs-surface">
          <PageHeader
            title="New Design System"
            subtitle="面向企业级的 Web 产品设计、组件与页面工程标准"
            status={<Badge tone="success">Active</Badge>}
            actions={
              <>
                <Button variant="default">次要操作</Button>
                <Button variant="primary">主要操作</Button>
              </>
            }
          />
        </div>
      </section>
    </div>
  );
}

function TimePickerShowcase() {
  const [pgGranularity, setPgGranularity] = useState<"minute" | "second">("minute");
  const [pgHourCycle, setPgHourCycle] = useState<12 | 24>(24);
  const [pgMinuteStep, setPgMinuteStep] = useState<1 | 5 | 15>(5);
  const [pgFullWidth, setPgFullWidth] = useState(false);
  const [pgRequired, setPgRequired] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgValue, setPgValue] = useState<string | null>("09:30");

  const [controlledTime, setControlledTime] = useState<string | null>("14:00");
  const [formResult, setFormResult] = useState<string | null>(null);

  const resetPlayground = () => {
    setPgGranularity("minute");
    setPgHourCycle(24);
    setPgMinuteStep(5);
    setPgFullWidth(false);
    setPgRequired(false);
    setPgDisabled(false);
    setPgReadOnly(false);
    setPgInvalid(false);
    setPgValue("09:30");
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">TimePicker 时间选择器</h2>
          <p className="docs-section-header__desc">
            结合分段键盘输入与多列滚动浮层面板，支持直接键入、步长筛选、12/24 小时制、范围禁用与快捷「此刻」填充。
          </p>
        </div>
        <Badge tone="primary">Date &amp; Time</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div style={{ width: pgFullWidth ? "100%" : "240px", maxWidth: "100%" }}>
              <TimePicker
                value={pgValue}
                onChange={setPgValue}
                granularity={pgGranularity}
                hourCycle={pgHourCycle}
                minuteStep={pgMinuteStep}
                fullWidth={pgFullWidth}
                isRequired={pgRequired}
                isDisabled={pgDisabled}
                isReadOnly={pgReadOnly}
                isInvalid={pgInvalid}
              >
                <Label>会议开始时间</Label>
                <TimeField.Group>
                  <TimeField.Input>
                    {(segment) => <TimeField.Segment segment={segment} />}
                  </TimeField.Input>
                  <TimeField.Suffix>
                    <TimePicker.Trigger />
                  </TimeField.Suffix>
                </TimeField.Group>
                <TimePicker.Popover />
                {pgInvalid ? (
                  <FieldError>请选择有效的工作时段</FieldError>
                ) : (
                  <Description>
                    当前值：{pgValue ?? "未选择"}（可直接输入或点击右侧时钟展开面板）
                  </Description>
                )}
              </TimePicker>
            </div>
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
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">granularity</span>
                  <div
                    className="docs-playground__segmented"
                    role="group"
                    aria-label="时间精度"
                  >
                    {(["minute", "second"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        className={
                          pgGranularity === g
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgGranularity(g)}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">hourCycle</span>
                  <div className="docs-playground__segmented" role="group" aria-label="小时制">
                    {([24, 12] as const).map((hc) => (
                      <button
                        key={hc}
                        type="button"
                        className={
                          pgHourCycle === hc
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgHourCycle(hc)}
                      >
                        {hc}h
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">minuteStep</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="分钟步长"
                  >
                    {([1, 5, 15] as const).map((step) => (
                      <button
                        key={step}
                        type="button"
                        className={
                          pgMinuteStep === step
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgMinuteStep(step)}
                      >
                        {step} 分
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">fullWidth</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 fullWidth"
                    aria-checked={pgFullWidth}
                    className="docs-playground__switch"
                    onClick={() => setPgFullWidth((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isRequired</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isRequired"
                    aria-checked={pgRequired}
                    className="docs-playground__switch"
                    onClick={() => setPgRequired((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isInvalid</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isInvalid"
                    aria-checked={pgInvalid}
                    className="docs-playground__switch"
                    onClick={() => setPgInvalid((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          同时支持键盘分段输入与点击时钟图标展开多列面板选择，底部内置「清除」「此刻」「确定」快捷操作。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "240px" }}>
            <TimePicker defaultValue="10:30" fullWidth>
              <Label>提醒时间</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
            </TimePicker>
          </div>
        </div>
      </Card>

      {/* 2. 分钟步长 */}
      <Card title="2. 分钟步长" extra={<Badge>Step</Badge>}>
        <p className="docs-card-desc">
          通过 <code>minuteStep</code> 精简分钟列选项，适用于会议预约、排班等按 15 或 30 分钟间隔选择的场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "240px" }}>
            <TimePicker defaultValue="14:15" minuteStep={15} fullWidth>
              <Label>面试预约（15 分钟间隔）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
              <Description>分钟列表仅显示 00 / 15 / 30 / 45</Description>
            </TimePicker>
          </div>
        </div>
      </Card>

      {/* 3. 12 / 24 小时制 */}
      <Card title="3. 12 / 24 小时制" extra={<Badge>Hour Cycle</Badge>}>
        <p className="docs-card-desc">
          设置 <code>hourCycle=&#123;12&#125;</code> 时自动增加「时段（上午 / 下午）」列，内部始终输出标准 24 小时制值。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "240px" }}>
            <TimePicker defaultValue="15:30" hourCycle={12} minuteStep={5} fullWidth>
              <Label>12 小时制（上午 / 下午）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
            </TimePicker>

            <TimePicker defaultValue="15:30" hourCycle={24} minuteStep={5} fullWidth>
              <Label>24 小时制</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
            </TimePicker>
          </div>
        </div>
      </Card>

      {/* 4. 时间精度 */}
      <Card title="4. 时间精度" extra={<Badge>Granularity</Badge>}>
        <p className="docs-card-desc">
          支持按 <code>minute</code>（时:分）与 <code>second</code>（时:分:秒）动态控制输入框片段与浮层列数。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "240px" }}>
            <TimePicker defaultValue="09:30" granularity="minute" fullWidth>
              <Label>精确到分（minute）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
            </TimePicker>

            <TimePicker defaultValue="09:30:45" granularity="second" fullWidth>
              <Label>精确到秒（second）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
            </TimePicker>
          </div>
        </div>
      </Card>

      {/* 5. 范围限制与联动禁用 */}
      <Card title="5. 范围限制与联动禁用" extra={<Badge>Validation</Badge>}>
        <p className="docs-card-desc">
          配置 <code>minValue</code> 与 <code>maxValue</code> 后，浮层中越界的小时与分钟选项会自动联动置灰禁用。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "240px" }}>
            <TimePicker
              defaultValue="09:30"
              minValue="09:30"
              maxValue="18:00"
              minuteStep={5}
              fullWidth
            >
              <Label>工作时段（09:30 - 18:00）</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
              <Description>选中 09 时后，00–25 分将自动禁用</Description>
            </TimePicker>
          </div>
        </div>
      </Card>

      {/* 6. 禁用与只读 */}
      <Card title="6. 禁用与只读" extra={<Badge>States</Badge>}>
        <p className="docs-card-desc">
          禁用或只读状态下，右侧时钟触发按钮不可展开浮层，输入框不可修改。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "240px" }}>
            <TimePicker defaultValue="09:00" isDisabled fullWidth>
              <Label>禁用状态</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
            </TimePicker>

            <TimePicker defaultValue="18:00" isReadOnly fullWidth>
              <Label>只读状态</Label>
              <TimeField.Group>
                <TimeField.Input>
                  {(segment) => <TimeField.Segment segment={segment} />}
                </TimeField.Input>
                <TimeField.Suffix>
                  <TimePicker.Trigger />
                </TimeField.Suffix>
              </TimeField.Group>
              <TimePicker.Popover />
            </TimePicker>
          </div>
        </div>
      </Card>

      {/* 7. 受控模式与表单集成 */}
      <Card title="7. 受控模式与表单集成" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          支持受控 <code>value</code> / <code>onChange</code>，并可通过 <code>name</code> 原生接入 <code>Form</code> 提交。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "280px" }}>
            <Form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                setFormResult(String(fd.get("checkinTime") || "空"));
              }}
            >
              <TimePicker
                name="checkinTime"
                value={controlledTime}
                onChange={setControlledTime}
                minuteStep={5}
                isRequired
                fullWidth
              >
                <Label>每日站会时间</Label>
                <TimeField.Group>
                  <TimeField.Input>
                    {(segment) => <TimeField.Segment segment={segment} />}
                  </TimeField.Input>
                  <TimeField.Suffix>
                    <TimePicker.Trigger />
                  </TimeField.Suffix>
                </TimeField.Group>
                <TimePicker.Popover />
                <Description>当前受控值：{controlledTime ?? "未选择"}</Description>
              </TimePicker>

              <div className="docs-row" style={{ marginTop: "var(--spacing-sm)" }}>
                <Button type="submit" variant="primary" size="sm">
                  提交时间
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setControlledTime("09:30");
                    setFormResult(null);
                  }}
                >
                  设为 09:30
                </Button>
              </div>
            </Form>

            {formResult !== null && (
              <p className="docs-card-desc" style={{ margin: 0 }}>
                表单提交结果：<code>checkinTime = {formResult}</code>
              </p>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

function AccordionShowcase() {
  const [pgVariant, setPgVariant] = useState<AccordionVariant>("default");
  const [pgMultiple, setPgMultiple] = useState(false);
  const [pgHideSeparator, setPgHideSeparator] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgKey, setPgKey] = useState(0);

  const [controlledKeys, setControlledKeys] = useState<Set<AccordionKey>>(
    () => new Set(["design"]),
  );

  const resetPlayground = () => {
    setPgVariant("default");
    setPgMultiple(false);
    setPgHideSeparator(false);
    setPgDisabled(false);
    setPgKey((k) => k + 1);
  };

  const faqItems = [
    {
      id: "architecture",
      title: "New Design System 采用什么组件架构？",
      content:
        "遵循 HeroUI v3 复合组件模式（Compound Components），通过语义化子组件组合实现灵活的布局定制与完整的无障碍访问支持。",
    },
    {
      id: "tokens",
      title: "如何统一管理颜色、字体与间距规范？",
      content:
        "所有基础视觉属性均收敛在 @next-design/tokens 包中，以 CSS 自定义属性的形式提供，组件样式完全基于语义化 Token 构建。",
    },
    {
      id: "accessibility",
      title: "是否支持键盘导航与屏幕阅读器？",
      content:
        "手风琴内置标准 ARIA 属性（aria-expanded、aria-controls、role=region），支持 Tab 切换焦点与 Enter / Space 快捷展开收起。",
    },
  ];

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Accordion 手风琴</h2>
          <p className="docs-section-header__desc">
            用于组织与折叠分组内容的垂直展开列表，支持单选/多选展开、默认与表面两种视觉变体以及自定义指示器。
          </p>
        </div>
        <Badge tone="primary">Navigation</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div style={{ width: "100%", maxWidth: "460px" }}>
              <Accordion
                key={pgKey}
                variant={pgVariant}
                allowsMultipleExpanded={pgMultiple}
                hideSeparator={pgHideSeparator}
                isDisabled={pgDisabled}
                defaultExpandedKeys={["architecture"]}
              >
                {faqItems.map((item) => (
                  <Accordion.Item key={item.id} id={item.id}>
                    <Accordion.Heading>
                      <Accordion.Trigger>
                        <span>{item.title}</span>
                        <Accordion.Indicator />
                      </Accordion.Trigger>
                    </Accordion.Heading>
                    <Accordion.Panel>
                      <Accordion.Body>{item.content}</Accordion.Body>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>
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
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented" role="group" aria-label="视觉变体">
                    {(["default", "surface"] as const).map((v) => (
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
                  <span className="docs-playground__prop-label">allowsMultipleExpanded</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 allowsMultipleExpanded"
                    aria-checked={pgMultiple}
                    className="docs-playground__switch"
                    onClick={() => setPgMultiple((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">hideSeparator</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 hideSeparator"
                    aria-checked={pgHideSeparator}
                    className="docs-playground__switch"
                    onClick={() => setPgHideSeparator((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认每次仅允许展开一项，点击其他面板会自动收起当前展开项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <Accordion defaultExpandedKeys={["q1"]}>
              <Accordion.Item id="q1">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>如何快速接入组件库？</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>
                    安装 <code>@next-design/react</code> 与 <code>@next-design/tokens</code>，在应用入口引入样式文件后即可按需导入任意组件。
                  </Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="q2">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>是否支持按需加载与 Tree-shaking？</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>
                    支持。组件库采用纯 ESM 输出，未使用的组件会在构建阶段被自动剔除。
                  </Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="q3">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>如何覆盖主题色与圆角？</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>
                    在根作用域重新定义 <code>--color-primary-default</code>、<code>--radius-md</code> 等语义化 CSS 变量即可全局生效。
                  </Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </Card>

      {/* 2. 表面变体 */}
      <Card title="2. 表面变体（Surface）" extra={<Badge>Surface</Badge>}>
        <p className="docs-card-desc">
          设置 <code>variant=&quot;surface&quot;</code> 为手风琴提供独立容器背景、边框与圆角，适合卡片区域与设置面板。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <Accordion variant="surface" defaultExpandedKeys={["s1"]}>
              <Accordion.Item id="s1">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>团队权限与成员管理</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>
                    支持按工作空间分配管理员、编辑者与只读成员角色，并可细粒度控制模块访问权限。
                  </Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="s2">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>安全审计与操作日志</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>
                    自动记录关键配置变更与成员登录轨迹，支持按时间范围与操作人筛选导出。
                  </Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </Card>

      {/* 3. 多项同时展开 */}
      <Card title="3. 多项同时展开" extra={<Badge>Multiple</Badge>}>
        <p className="docs-card-desc">
          设置 <code>allowsMultipleExpanded</code> 后可同时保持多个面板处于展开状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <Accordion
              variant="surface"
              allowsMultipleExpanded
              defaultExpandedKeys={["m1", "m2"]}
            >
              <Accordion.Item id="m1">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>基础信息配置</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>配置项目名称、唯一标识、负责人及所属业务线。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="m2">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>构建与发布策略</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>定义 CI 触发分支、灰度发布比例与自动回滚阈值。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="m3">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>告警通知渠道</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>支持邮件、Webhook 及企业 IM 机器人推送异常告警。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </Card>

      {/* 4. 带图标与自定义指示器 */}
      <Card title="4. 带图标与自定义指示器" extra={<Badge>Custom Indicator</Badge>}>
        <p className="docs-card-desc">
          可在 <code>Accordion.Trigger</code> 中自由组合前缀图标，并通过 <code>Accordion.Indicator</code> 替换默认箭头。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <Accordion variant="surface" defaultExpandedKeys={["c1"]}>
              <Accordion.Item id="c1">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span className="docs-row" style={{ gap: "var(--spacing-sm)" }}>
                      <Settings size={16} aria-hidden="true" />
                      <span>系统偏好设置</span>
                    </span>
                    <Accordion.Indicator>
                      <Plus size={15} aria-hidden="true" />
                    </Accordion.Indicator>
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>管理语言、时区、默认分页条数等全局工作台偏好。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="c2">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span className="docs-row" style={{ gap: "var(--spacing-sm)" }}>
                      <Bell size={16} aria-hidden="true" />
                      <span>消息提醒规则</span>
                    </span>
                    <Accordion.Indicator>
                      <Plus size={15} aria-hidden="true" />
                    </Accordion.Indicator>
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>自定义站内信、邮件摘要与免打扰时间窗口。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </Card>

      {/* 5. 隐藏分隔线 */}
      <Card title="5. 隐藏分隔线" extra={<Badge>No Separator</Badge>}>
        <p className="docs-card-desc">
          通过 <code>hideSeparator</code> 隐藏各项之间的水平分割线，适合极简布局。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <Accordion variant="surface" hideSeparator defaultExpandedKeys={["h1"]}>
              <Accordion.Item id="h1">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>版本更新说明 v1.2</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>新增 DatePicker、TimePicker 与 Accordion 组件，优化侧边栏排版与表单校验联动。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="h2">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>版本更新说明 v1.1</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>补全表单类组件体系，统一 Token 语义命名与交互式文档结构。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </Card>

      {/* 6. 禁用状态 */}
      <Card title="6. 禁用状态" extra={<Badge>Disabled</Badge>}>
        <p className="docs-card-desc">
          支持在单个 <code>Accordion.Item</code> 上禁用特定项，或在根容器禁用整组手风琴。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <Accordion variant="surface" defaultExpandedKeys={["d1"]}>
              <Accordion.Item id="d1">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>正常可展开项</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>该项可正常点击展开或收起。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="d2" isDisabled>
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>单项禁用（无操作权限）</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>禁用项内容不可展开。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </Card>

      {/* 7. 受控模式 */}
      <Card title="7. 受控模式" extra={<Badge>Controlled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>expandedKeys</code> 与 <code>onExpandedChange</code> 从外部精确控制展开项，支持一键全部展开或收起。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setControlledKeys(new Set(["design", "engineering", "qa"]))}
              >
                全部展开
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledKeys(new Set())}
              >
                全部收起
              </Button>
            </div>

            <Accordion
              variant="surface"
              allowsMultipleExpanded
              expandedKeys={controlledKeys}
              onExpandedChange={setControlledKeys}
            >
              <Accordion.Item id="design">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>设计评审阶段</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>确认信息架构、交互原型与视觉 Token 规范。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="engineering">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>工程实现阶段</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>编写无障碍组件代码、单元测试与交互示例文档。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item id="qa">
                <Accordion.Heading>
                  <Accordion.Trigger>
                    <span>验收发布阶段</span>
                    <Accordion.Indicator />
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body>完成设计走查、类型校验并发布版本变更说明。</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>

            <p className="docs-card-desc" style={{ margin: 0, textAlign: "center" }}>
              当前已展开：
              <code>
                {controlledKeys.size > 0 ? Array.from(controlledKeys).join(", ") : "无"}
              </code>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function BreadcrumbsShowcase() {
  const [pgVariant, setPgVariant] = useState<BreadcrumbsVariant>("light");
  const [pgSize, setPgSize] = useState<BreadcrumbsSize>("md");
  const [pgUnderline, setPgUnderline] = useState<BreadcrumbsUnderline>("hover");
  const [pgSep, setPgSep] = useState<"chevron" | "slash">("chevron");
  const [pgHideSeparator, setPgHideSeparator] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const [activePath, setActivePath] = useState<string>("detail");
  const [collapseKey, setCollapseKey] = useState(0);

  const resetPlayground = () => {
    setPgVariant("light");
    setPgSize("md");
    setPgUnderline("hover");
    setPgSep("chevron");
    setPgHideSeparator(false);
    setPgDisabled(false);
  };

  const resolvedSeparator = pgSep === "slash" ? "/" : undefined;

  const interactiveTrail = [
    { id: "home", label: "工作台" },
    { id: "projects", label: "项目管理" },
    { id: "design-system", label: "New Design System" },
    { id: "detail", label: "组件规范" },
  ];
  const activeIdx = interactiveTrail.findIndex((item) => item.id === activePath);
  const visibleTrail = interactiveTrail.slice(0, activeIdx >= 0 ? activeIdx + 1 : 4);

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Breadcrumbs 面包屑</h2>
          <p className="docs-section-header__desc">
            显示当前页面在系统层级结构中的位置，并支持快速返回任意上级页面、自定义分隔符及超长路径折叠。
          </p>
        </div>
        <Badge tone="primary">Navigation</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <Breadcrumbs
              variant={pgVariant}
              size={pgSize}
              underline={pgUnderline}
              separator={resolvedSeparator}
              hideSeparator={pgHideSeparator}
              isDisabled={pgDisabled}
            >
              <Breadcrumbs.Item href="#home" onPress={() => {}}>
                首页
              </Breadcrumbs.Item>
              <Breadcrumbs.Item href="#components" onPress={() => {}}>
                组件库
              </Breadcrumbs.Item>
              <Breadcrumbs.Item href="#navigation" onPress={() => {}}>
                导航
              </Breadcrumbs.Item>
              <Breadcrumbs.Item>面包屑</Breadcrumbs.Item>
            </Breadcrumbs>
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
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="视觉变体"
                  >
                    {(["light", "solid", "bordered"] as const).map((v) => (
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
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="尺寸"
                  >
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
                  <span className="docs-playground__prop-label">underline</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="下划线样式"
                  >
                    {(["none", "hover", "always"] as const).map((u) => (
                      <button
                        key={u}
                        type="button"
                        className={
                          pgUnderline === u
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgUnderline(u)}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">separator</span>
                  <div
                    className="docs-playground__segmented"
                    role="group"
                    aria-label="分隔符"
                  >
                    {(
                      [
                        { id: "chevron", label: "箭头" },
                        { id: "slash", label: "/" },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={
                          pgSep === item.id
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgSep(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">hideSeparator</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 hideSeparator"
                    aria-checked={pgHideSeparator}
                    className="docs-playground__switch"
                    onClick={() => setPgHideSeparator((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          末级项未设置 <code>href</code> 时自动标记为当前页面（<code>aria-current=&quot;page&quot;</code>），呈现主色高亮且不可点击。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Breadcrumbs>
              <Breadcrumbs.Item href="#home">首页</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#products">产品中心</Breadcrumbs.Item>
              <Breadcrumbs.Item>智能工作台</Breadcrumbs.Item>
            </Breadcrumbs>
          </div>
        </div>
      </Card>

      {/* 2. 变体 */}
      <Card title="2. 视觉变体" extra={<Badge>3 Variants</Badge>}>
        <p className="docs-card-desc">
          支持 <code>light</code>（无底色）、<code>solid</code>（浅灰底）与 <code>bordered</code>（描边容器）三种容器风格。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Breadcrumbs variant="light">
              <Breadcrumbs.Item href="#home">首页</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#docs">文档</Breadcrumbs.Item>
              <Breadcrumbs.Item>Light 默认</Breadcrumbs.Item>
            </Breadcrumbs>

            <Breadcrumbs variant="solid">
              <Breadcrumbs.Item href="#home">首页</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#docs">文档</Breadcrumbs.Item>
              <Breadcrumbs.Item>Solid 浅底</Breadcrumbs.Item>
            </Breadcrumbs>

            <Breadcrumbs variant="bordered">
              <Breadcrumbs.Item href="#home">首页</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#docs">文档</Breadcrumbs.Item>
              <Breadcrumbs.Item>Bordered 描边</Breadcrumbs.Item>
            </Breadcrumbs>
          </div>
        </div>
      </Card>

      {/* 3. 尺寸 */}
      <Card title="3. 尺寸" extra={<Badge>3 Sizes</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>、<code>md</code>、<code>lg</code> 三档字号，适配页面顶栏与局部卡片场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Breadcrumbs size="sm">
              <Breadcrumbs.Item href="#home">工作空间</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#team">设计团队</Breadcrumbs.Item>
              <Breadcrumbs.Item>小号 sm</Breadcrumbs.Item>
            </Breadcrumbs>

            <Breadcrumbs size="md">
              <Breadcrumbs.Item href="#home">工作空间</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#team">设计团队</Breadcrumbs.Item>
              <Breadcrumbs.Item>默认 md</Breadcrumbs.Item>
            </Breadcrumbs>

            <Breadcrumbs size="lg">
              <Breadcrumbs.Item href="#home">工作空间</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#team">设计团队</Breadcrumbs.Item>
              <Breadcrumbs.Item>大号 lg</Breadcrumbs.Item>
            </Breadcrumbs>
          </div>
        </div>
      </Card>

      {/* 4. 带图标 */}
      <Card title="4. 带图标" extra={<Badge>Icons</Badge>}>
        <p className="docs-card-desc">
          利用 <code>startContent</code> 为层级项附加语义图标，强化视觉识别度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Breadcrumbs variant="bordered">
              <Breadcrumbs.Item
                href="#home"
                startContent={<Globe size={14} aria-hidden="true" />}
              >
                全部空间
              </Breadcrumbs.Item>
              <Breadcrumbs.Item
                href="#settings"
                startContent={<Settings size={14} aria-hidden="true" />}
              >
                全局设置
              </Breadcrumbs.Item>
              <Breadcrumbs.Item startContent={<User size={14} aria-hidden="true" />}>
                成员资料
              </Breadcrumbs.Item>
            </Breadcrumbs>
          </div>
        </div>
      </Card>

      {/* 5. 超长路径折叠 */}
      <Card title="5. 超长路径折叠" extra={<Badge>Collapsible</Badge>}>
        <p className="docs-card-desc">
          设置 <code>maxItems</code> 自动折叠中间层级，点击省略号（<code>…</code>）可展开完整路径。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Breadcrumbs
              key={collapseKey}
              variant="solid"
              maxItems={3}
              itemsBeforeCollapse={1}
              itemsAfterCollapse={2}
            >
              <Breadcrumbs.Item href="#root">企业门户</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#org">研发中心</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#fe">前端架构组</Breadcrumbs.Item>
              <Breadcrumbs.Item href="#ds">组件库工程</Breadcrumbs.Item>
              <Breadcrumbs.Item>Breadcrumbs 规范</Breadcrumbs.Item>
            </Breadcrumbs>

            <Button
              size="sm"
              variant="ghost"
              onClick={() => setCollapseKey((k) => k + 1)}
            >
              重新折叠
            </Button>
          </div>
        </div>
      </Card>

      {/* 6. 受控交互导航 */}
      <Card title="6. 交互导航" extra={<Badge>Controlled</Badge>}>
        <p className="docs-card-desc">
          配合 <code>onAction</code> 实现单页应用内的层级回退，点击任意上级节点即可切换当前位置。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Breadcrumbs
              variant="bordered"
              onAction={(key) => setActivePath(key)}
            >
              {visibleTrail.map((item, idx) => (
                <Breadcrumbs.Item
                  key={item.id}
                  id={item.id}
                  isCurrent={idx === visibleTrail.length - 1}
                >
                  {item.label}
                </Breadcrumbs.Item>
              ))}
            </Breadcrumbs>

            <div className="docs-row" style={{ justifyContent: "center" }}>
              <span className="docs-card-desc" style={{ margin: 0 }}>
                当前节点：<code>{activePath}</code>
              </span>
              {activePath !== "detail" && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setActivePath("detail")}
                >
                  恢复完整路径
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function DisclosureShowcase() {
  const [pgVariant, setPgVariant] = useState<DisclosureVariant>("default");
  const [pgExpanded, setPgExpanded] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const [controlledOpen, setControlledOpen] = useState(false);

  const resetPlayground = () => {
    setPgVariant("default");
    setPgExpanded(true);
    setPgDisabled(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Disclosure 折叠面板</h2>
          <p className="docs-section-header__desc">
            轻量级单项内容折叠展开组件，适用于高级选项、详情说明或单条帮助信息的渐进式披露。
          </p>
        </div>
        <Badge tone="primary">Navigation</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
              <SlidersHorizontal size={15} aria-hidden="true" />
            </button>
          )}

          <div className="docs-playground__canvas">
            <div style={{ width: "100%", maxWidth: "360px" }}>
              <Disclosure
                variant={pgVariant}
                isExpanded={pgExpanded}
                onExpandedChange={setPgExpanded}
                isDisabled={pgDisabled}
              >
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <QrCode size={16} aria-hidden="true" />
                    <span>预览移动端组件</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "var(--spacing-md)",
                        textAlign: "center",
                      }}
                    >
                      <p style={{ margin: 0, fontSize: "var(--font-size-body-s)" }}>
                        使用手机相机扫描下方二维码，即可预览 New Design System 移动端组件。
                      </p>
                      <div
                        style={{
                          width: "120px",
                          height: "120px",
                          borderRadius: "var(--radius-lg)",
                          backgroundColor: "var(--color-fill-quaternary)",
                          border: "1px solid var(--color-border-split)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--color-text-primary)",
                        }}
                      >
                        <QrCode size={76} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <span
                        style={{
                          fontSize: "var(--font-size-body-s)",
                          color: "var(--color-text-tertiary)",
                        }}
                      >
                        设备需已安装预览客户端。
                      </span>
                      <Button variant="primary" size="sm" startIcon={<Download size={16} />}>
                        下载预览客户端
                      </Button>
                    </div>
                  </Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
            </div>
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
                  <SlidersHorizontal size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="docs-playground__controls">
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented" role="group" aria-label="视觉变体">
                    {(["default", "surface"] as const).map((v) => (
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
                  <span className="docs-playground__prop-label">isExpanded</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isExpanded"
                    aria-checked={pgExpanded}
                    className="docs-playground__switch"
                    onClick={() => setPgExpanded((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认采用居中胶囊触发按钮搭配独立圆角展开卡片，适合扫码预览、详情浮出等独立信息披露场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "360px", maxWidth: "100%" }}>
            <Disclosure>
              <Disclosure.Heading>
                <Disclosure.Trigger>
                  <Settings size={16} aria-hidden="true" />
                  <span>展开高级网络配置</span>
                  <Disclosure.Indicator />
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body>
                  可在此配置自定义 DNS 解析、代理白名单与请求超时重试策略，未配置时将沿用工作空间默认值。
                </Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          </div>
        </div>
      </Card>

      {/* 2. 表面变体 */}
      <Card title="2. 表面变体（Surface）" extra={<Badge>Surface</Badge>}>
        <p className="docs-card-desc">
          使用 <code>variant=&quot;surface&quot;</code> 提供清晰的卡片边界与容器背景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <Disclosure variant="surface">
              <Disclosure.Heading>
                <Disclosure.Trigger>
                  <span>计费周期与发票开具规则</span>
                  <Disclosure.Indicator />
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body>
                  按自然月结算资源用量，每月 3 日自动生成账单明细并支持一键开具增值税电子普通发票。
                </Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          </div>
        </div>
      </Card>

      {/* 3. 默认展开 */}
      <Card title="3. 默认展开" extra={<Badge>Default Expanded</Badge>}>
        <p className="docs-card-desc">
          通过 <code>defaultExpanded</code> 设置初始展开状态，适用于需要默认展示的关键提示信息。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <Disclosure variant="surface" defaultExpanded>
              <Disclosure.Heading>
                <Disclosure.Trigger>
                  <span>API 密钥安全提示</span>
                  <Disclosure.Indicator />
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body>
                  请勿将服务端密钥直接暴露在前端仓库或客户端代码中，建议通过环境变量注入并定期轮换。
                </Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          </div>
        </div>
      </Card>

      {/* 4. 自定义图标与指示器 */}
      <Card title="4. 自定义图标与指示器" extra={<Badge>Custom Indicator</Badge>}>
        <p className="docs-card-desc">
          在触发器中组合语义图标，并可通过 <code>Disclosure.Indicator</code> 自定义展开/收起指示图标。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <Disclosure variant="surface">
              <Disclosure.Heading>
                <Disclosure.Trigger>
                  <Lock size={16} aria-hidden="true" />
                  <span>单点登录（SSO）配置指引</span>
                  <Disclosure.Indicator>
                    <Plus size={16} aria-hidden="true" />
                  </Disclosure.Indicator>
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body>
                  支持 SAML 2.0 与 OIDC 协议，上传企业身份提供商元数据 XML 即可完成免密登录接入。
                </Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          </div>
        </div>
      </Card>

      {/* 5. 禁用状态 */}
      <Card title="5. 禁用状态" extra={<Badge>Disabled</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isDisabled</code> 禁用触发器交互，防止无权限用户展开受限内容。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <Disclosure variant="surface" isDisabled>
              <Disclosure.Heading>
                <Disclosure.Trigger>
                  <span>企业级合规审计配置（需管理员权限）</span>
                  <Disclosure.Indicator />
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body>禁用状态下不可展开。</Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          </div>
        </div>
      </Card>

      {/* 6. 受控模式 */}
      <Card title="6. 受控模式" extra={<Badge>Controlled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isExpanded</code> 与 <code>onExpandedChange</code> 从外部同步控制面板的展开状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setControlledOpen((prev) => !prev)}
              >
                {controlledOpen ? "外部收起面板" : "外部展开面板"}
              </Button>
              <Badge tone={controlledOpen ? "success" : "neutral"}>
                {controlledOpen ? "已展开" : "已收起"}
              </Badge>
            </div>

            <Disclosure
              variant="surface"
              isExpanded={controlledOpen}
              onExpandedChange={setControlledOpen}
            >
              <Disclosure.Heading>
                <Disclosure.Trigger>
                  <span>构建产物与依赖分析</span>
                  <Disclosure.Indicator />
                </Disclosure.Trigger>
              </Disclosure.Heading>
              <Disclosure.Content>
                <Disclosure.Body>
                  当前组件库构建产物经过 Tree-shaking 后核心体积约为 26 kB（gzip），支持按模块独立引入。
                </Disclosure.Body>
              </Disclosure.Content>
            </Disclosure>
          </div>
        </div>
      </Card>
    </div>
  );
}

function DisclosureGroupShowcase() {
  const [pgVariant, setPgVariant] = useState<DisclosureVariant>("surface");
  const [pgMultiple, setPgMultiple] = useState(false);
  const [pgHideSeparator, setPgHideSeparator] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgKey, setPgKey] = useState(0);

  const [controlledKeys, setControlledKeys] = useState<Set<DisclosureGroupKey>>(
    () => new Set(["account"]),
  );

  const resetPlayground = () => {
    setPgVariant("surface");
    setPgMultiple(false);
    setPgHideSeparator(false);
    setPgDisabled(false);
    setPgKey((k) => k + 1);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">DisclosureGroup 折叠面板组</h2>
          <p className="docs-section-header__desc">
            用于协调多个 <code>Disclosure</code> 折叠面板的展开状态，支持单选/多选展开、受控键值管理以及统一的视觉容器样式。
          </p>
        </div>
        <Badge tone="primary">Navigation</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <div style={{ width: "100%", maxWidth: "440px" }}>
              <DisclosureGroup
                key={pgKey}
                variant={pgVariant}
                allowsMultipleExpanded={pgMultiple}
                hideSeparator={pgHideSeparator}
                isDisabled={pgDisabled}
                defaultExpandedKeys={["overview"]}
              >
                <Disclosure id="overview">
                  <Disclosure.Heading>
                    <Disclosure.Trigger>
                      <Globe size={16} aria-hidden="true" />
                      <span>工作空间概览</span>
                      <Disclosure.Indicator />
                    </Disclosure.Trigger>
                  </Disclosure.Heading>
                  <Disclosure.Content>
                    <Disclosure.Body>
                      查看当前工作空间的活跃成员数、资源配额与最近 7 日构建成功率。
                    </Disclosure.Body>
                  </Disclosure.Content>
                </Disclosure>

                <Disclosure id="security">
                  <Disclosure.Heading>
                    <Disclosure.Trigger>
                      <Lock size={16} aria-hidden="true" />
                      <span>安全与访问控制</span>
                      <Disclosure.Indicator />
                    </Disclosure.Trigger>
                  </Disclosure.Heading>
                  <Disclosure.Content>
                    <Disclosure.Body>
                      支持开启双因素认证（2FA）、IP 白名单与细粒度 API Token 权限回收。
                    </Disclosure.Body>
                  </Disclosure.Content>
                </Disclosure>

                <Disclosure id="notify">
                  <Disclosure.Heading>
                    <Disclosure.Trigger>
                      <Bell size={16} aria-hidden="true" />
                      <span>通知与告警订阅</span>
                      <Disclosure.Indicator />
                    </Disclosure.Trigger>
                  </Disclosure.Heading>
                  <Disclosure.Content>
                    <Disclosure.Body>
                      按严重级别区分站内信、邮件与 Webhook 推送，避免无效打扰。
                    </Disclosure.Body>
                  </Disclosure.Content>
                </Disclosure>
              </DisclosureGroup>
            </div>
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
                  <div className="docs-playground__segmented" role="group" aria-label="视觉变体">
                    {(["surface", "default"] as const).map((v) => (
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
                  <span className="docs-playground__prop-label">allowsMultipleExpanded</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 allowsMultipleExpanded"
                    aria-checked={pgMultiple}
                    className="docs-playground__switch"
                    onClick={() => setPgMultiple((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">hideSeparator</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 hideSeparator"
                    aria-checked={pgHideSeparator}
                    className="docs-playground__switch"
                    onClick={() => setPgHideSeparator((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认（单选展开） */}
      <Card title="1. 默认（单选展开）" extra={<Badge>Single</Badge>}>
        <p className="docs-card-desc">
          默认每次仅展开一个 <code>Disclosure</code>，点击另一项时自动收起前一项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <DisclosureGroup defaultExpandedKeys={["step-1"]}>
              <Disclosure id="step-1">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <span>第一步：安装组件依赖</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>
                    运行 <code>pnpm add @next-design/react @next-design/tokens</code> 完成依赖安装。
                  </Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
              <Disclosure id="step-2">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <span>第二步：引入全局样式</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>
                    在应用入口引入 Token 样式与组件库样式文件，自动启用语义变量。
                  </Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
            </DisclosureGroup>
          </div>
        </div>
      </Card>

      {/* 2. 多项同时展开 */}
      <Card title="2. 多项同时展开" extra={<Badge>Multiple</Badge>}>
        <p className="docs-card-desc">
          设置 <code>allowsMultipleExpanded</code> 后可同时展开多个折叠面板，互不互斥。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <DisclosureGroup
              allowsMultipleExpanded
              defaultExpandedKeys={["env-dev", "env-prod"]}
            >
              <Disclosure id="env-dev">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <span>开发环境配置</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>自动开启热更新与详细调试日志输出。</Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
              <Disclosure id="env-prod">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <span>生产环境配置</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>开启产物压缩、SourceMap 上传与灰度回滚保护。</Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
            </DisclosureGroup>
          </div>
        </div>
      </Card>

      {/* 3. 禁用状态 */}
      <Card title="3. 禁用状态" extra={<Badge>Disabled</Badge>}>
        <p className="docs-card-desc">
          支持在单个 <code>Disclosure</code> 上禁用特定项，或在 <code>DisclosureGroup</code> 上禁用整组。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <DisclosureGroup defaultExpandedKeys={["normal"]}>
              <Disclosure id="normal">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <span>普通可用配置项</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>当前用户拥有编辑与查看权限。</Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
              <Disclosure id="locked" isDisabled>
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <span>受限安全项（单项禁用）</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>仅组织管理员可展开查看。</Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
            </DisclosureGroup>
          </div>
        </div>
      </Card>

      {/* 4. 受控模式 */}
      <Card title="4. 受控模式" extra={<Badge>Controlled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>expandedKeys</code> 与 <code>onExpandedChange</code> 从外部同步控制展开集合。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setControlledKeys(new Set(["account", "billing", "api"]))}
              >
                全部展开
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setControlledKeys(new Set())}
              >
                全部收起
              </Button>
            </div>

            <DisclosureGroup
              allowsMultipleExpanded
              expandedKeys={controlledKeys}
              onExpandedChange={setControlledKeys}
            >
              <Disclosure id="account">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <User size={16} aria-hidden="true" />
                    <span>账号信息</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>管理昵称、绑定邮箱与关联的第三方登录方式。</Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
              <Disclosure id="billing">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <Settings size={16} aria-hidden="true" />
                    <span>订阅与账单</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>查看当前套餐额度、历史扣费记录及发票信息。</Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
              <Disclosure id="api">
                <Disclosure.Heading>
                  <Disclosure.Trigger>
                    <Lock size={16} aria-hidden="true" />
                    <span>API 访问密钥</span>
                    <Disclosure.Indicator />
                  </Disclosure.Trigger>
                </Disclosure.Heading>
                <Disclosure.Content>
                  <Disclosure.Body>创建、轮换或吊销用于自动化流水线的个人访问令牌。</Disclosure.Body>
                </Disclosure.Content>
              </Disclosure>
            </DisclosureGroup>

            <p className="docs-card-desc" style={{ margin: 0, textAlign: "center" }}>
              当前已展开：
              <code>
                {controlledKeys.size > 0 ? Array.from(controlledKeys).join(", ") : "无"}
              </code>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function LinkShowcase() {
  const [pgColor, setPgColor] = useState<LinkColor>("primary");
  const [pgSize, setPgSize] = useState<LinkSize>("md");
  const [pgUnderline, setPgUnderline] = useState<LinkUnderline>("hover");
  const [pgShowIcon, setPgShowIcon] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const resetPlayground = () => {
    setPgColor("primary");
    setPgSize("md");
    setPgUnderline("hover");
    setPgShowIcon(true);
    setPgDisabled(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Link 链接</h2>
          <p className="docs-section-header__desc">
            用于页面跳转与外部资源导航的语义化超链接组件，支持 <code>Link.Icon</code> 复合图标、多种语义色、尺寸与下划线模式。
          </p>
        </div>
        <Badge tone="primary">Navigation</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <Link
              href="#link-demo"
              color={pgColor}
              size={pgSize}
              underline={pgUnderline}
              isDisabled={pgDisabled}
              onClick={(e) => e.preventDefault()}
            >
              <span>查看设计规范文档</span>
              {pgShowIcon && <Link.Icon />}
            </Link>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">color</span>
                  <select
                    aria-label="选择链接颜色"
                    className="docs-playground__select"
                    value={pgColor}
                    onChange={(e) => setPgColor(e.target.value as LinkColor)}
                  >
                    <option value="primary">primary</option>
                    <option value="foreground">foreground</option>
                    <option value="secondary">secondary</option>
                    <option value="success">success</option>
                    <option value="warning">warning</option>
                    <option value="danger">danger</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="链接尺寸"
                  >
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
                  <span className="docs-playground__prop-label">underline</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="下划线样式"
                  >
                    {(["none", "hover", "always"] as const).map((u) => (
                      <button
                        key={u}
                        type="button"
                        className={
                          pgUnderline === u
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgUnderline(u)}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Link.Icon</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Link.Icon"
                    aria-checked={pgShowIcon}
                    className="docs-playground__switch"
                    onClick={() => setPgShowIcon((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认与外部链接 */}
      <Card title="1. 默认与外部链接" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          通过组合 <code>Link.Icon</code> 显示外部跳转标识，并可通过 <code>isExternal</code> 自动设置 <code>target=&quot;_blank&quot;</code> 与安全属性。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Link href="#internal" onClick={(e) => e.preventDefault()}>
              站内文档链接
            </Link>
            <Link href="https://heroui.com" isExternal>
              <span>访问外部参考文档</span>
              <Link.Icon />
            </Link>
          </div>
        </div>
      </Card>

      {/* 2. 语义色调 */}
      <Card title="2. 语义色调" extra={<Badge>6 Colors</Badge>}>
        <p className="docs-card-desc">
          提供 6 种基于设计系统 Token 的语义颜色，适配正文、次要提示与状态反馈场景。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Link href="#c1" color="primary" onClick={(e) => e.preventDefault()}>
              Primary 主色
            </Link>
            <Link href="#c2" color="foreground" onClick={(e) => e.preventDefault()}>
              Foreground 正文
            </Link>
            <Link href="#c3" color="secondary" onClick={(e) => e.preventDefault()}>
              Secondary 次要
            </Link>
            <Link href="#c4" color="success" onClick={(e) => e.preventDefault()}>
              Success 成功
            </Link>
            <Link href="#c5" color="warning" onClick={(e) => e.preventDefault()}>
              Warning 警告
            </Link>
            <Link href="#c6" color="danger" onClick={(e) => e.preventDefault()}>
              Danger 危险
            </Link>
          </div>
        </div>
      </Card>

      {/* 3. 尺寸 */}
      <Card title="3. 尺寸" extra={<Badge>3 Sizes</Badge>}>
        <p className="docs-card-desc">
          支持 <code>sm</code>、<code>md</code>、<code>lg</code> 三档字号。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Link href="#s1" size="sm" onClick={(e) => e.preventDefault()}>
              小号链接（sm）
            </Link>
            <Link href="#s2" size="md" onClick={(e) => e.preventDefault()}>
              默认链接（md）
            </Link>
            <Link href="#s3" size="lg" onClick={(e) => e.preventDefault()}>
              大号链接（lg）
            </Link>
          </div>
        </div>
      </Card>

      {/* 4. 下划线样式 */}
      <Card title="4. 下划线样式" extra={<Badge>Underline</Badge>}>
        <p className="docs-card-desc">
          通过 <code>underline</code> 控制下划线显示时机，默认为悬停时出现（<code>hover</code>）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Link href="#u1" underline="none" onClick={(e) => e.preventDefault()}>
              无下划线（none）
            </Link>
            <Link href="#u2" underline="hover" onClick={(e) => e.preventDefault()}>
              悬停显示（hover）
            </Link>
            <Link href="#u3" underline="always" onClick={(e) => e.preventDefault()}>
              始终显示（always）
            </Link>
          </div>
        </div>
      </Card>

      {/* 5. 自定义图标与段落内嵌 */}
      <Card title="5. 自定义图标与正文内嵌" extra={<Badge>Inline</Badge>}>
        <p className="docs-card-desc">
          可在 <code>Link.Icon</code> 中替换自定义 16×16px 图标，或直接嵌入自然段文本中使用。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Link href="#arrow" onClick={(e) => e.preventDefault()}>
              <span>查看完整变更日志</span>
              <Link.Icon>
                <ArrowRight size={16} aria-hidden="true" />
              </Link.Icon>
            </Link>
            <p className="docs-card-desc" style={{ margin: 0, textAlign: "center" }}>
              继续操作即表示您已阅读并同意{" "}
              <Link href="#terms" underline="always" onClick={(e) => e.preventDefault()}>
                服务协议
              </Link>{" "}
              与{" "}
              <Link href="#privacy" underline="always" onClick={(e) => e.preventDefault()}>
                隐私政策
              </Link>
              。
            </p>
          </div>
        </div>
      </Card>

      {/* 6. 禁用状态 */}
      <Card title="6. 禁用状态" extra={<Badge>Disabled</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isDisabled</code> 后移除链接跳转能力并降低视觉透明度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Link href="#disabled" isDisabled>
              <span>不可点击的禁用链接</span>
              <Link.Icon />
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}

function PaginationShowcase() {
  const [pgVariant, setPgVariant] = useState<PaginationVariant>("default");
  const [pgSize, setPgSize] = useState<PaginationSize>("md");
  const [pgShowSummary, setPgShowSummary] = useState(false);
  const [pgShowLabels, setPgShowLabels] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgPage, setPgPage] = useState(2);

  const [basicPage, setBasicPage] = useState(1);
  const [ellipsisPage, setEllipsisPage] = useState(5);
  const [summaryPage, setSummaryPage] = useState(1);
  const [compactPage, setCompactPage] = useState(2);

  const pgTotal = 10;
  const pgRange = getPaginationRange(pgPage, pgTotal);
  const ellipsisTotal = 16;
  const ellipsisRange = getPaginationRange(ellipsisPage, ellipsisTotal);

  const summaryPageSize = 10;
  const summaryTotalItems = 128;
  const summaryTotalPages = Math.ceil(summaryTotalItems / summaryPageSize);
  const summaryStart = (summaryPage - 1) * summaryPageSize + 1;
  const summaryEnd = Math.min(summaryPage * summaryPageSize, summaryTotalItems);

  const resetPlayground = () => {
    setPgVariant("default");
    setPgSize("md");
    setPgShowSummary(false);
    setPgShowLabels(false);
    setPgDisabled(false);
    setPgPage(2);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Pagination 分页</h2>
          <p className="docs-section-header__desc">
            用于将长列表或表格数据拆分为多个页面进行浏览，支持复合结构定制、页码省略折叠与数据统计摘要。
          </p>
        </div>
        <Badge tone="primary">Navigation</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <div style={{ width: pgShowSummary ? "100%" : "auto", maxWidth: "100%" }}>
              <Pagination
                variant={pgVariant}
                size={pgSize}
                isDisabled={pgDisabled}
              >
                {pgShowSummary && (
                  <Pagination.Summary>
                    第 {(pgPage - 1) * 10 + 1} - {pgPage * 10} 条，共 {pgTotal * 10} 条
                  </Pagination.Summary>
                )}
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous
                      isDisabled={pgPage <= 1}
                      onPress={() => setPgPage((p) => Math.max(1, p - 1))}
                    >
                      <Pagination.PreviousIcon />
                      {pgShowLabels && <span>上一页</span>}
                    </Pagination.Previous>
                  </Pagination.Item>
                  {pgRange.map((item, idx) => (
                    <Pagination.Item key={`${item}-${idx}`}>
                      {item === "ellipsis" ? (
                        <Pagination.Ellipsis />
                      ) : (
                        <Pagination.Link
                          isActive={item === pgPage}
                          onPress={() => setPgPage(item)}
                        >
                          {item}
                        </Pagination.Link>
                      )}
                    </Pagination.Item>
                  ))}
                  <Pagination.Item>
                    <Pagination.Next
                      isDisabled={pgPage >= pgTotal}
                      onPress={() => setPgPage((p) => Math.min(pgTotal, p + 1))}
                    >
                      {pgShowLabels && <span>下一页</span>}
                      <Pagination.NextIcon />
                    </Pagination.Next>
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            </div>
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
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="视觉变体"
                  >
                    {(["default", "bordered", "light"] as const).map((v) => (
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
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="尺寸"
                  >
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Summary</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Summary"
                    aria-checked={pgShowSummary}
                    className="docs-playground__switch"
                    onClick={() => setPgShowSummary((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">翻页文案</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换翻页文案"
                    aria-checked={pgShowLabels}
                    className="docs-playground__switch"
                    onClick={() => setPgShowLabels((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          基础页码分页，支持上一页/下一页按钮与当前页高亮状态（<code>aria-current=&quot;page&quot;</code>）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Pagination>
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous
                    isDisabled={basicPage <= 1}
                    onPress={() => setBasicPage((p) => Math.max(1, p - 1))}
                  />
                </Pagination.Item>
                {[1, 2, 3, 4, 5].map((page) => (
                  <Pagination.Item key={page}>
                    <Pagination.Link
                      isActive={page === basicPage}
                      onPress={() => setBasicPage(page)}
                    >
                      {page}
                    </Pagination.Link>
                  </Pagination.Item>
                ))}
                <Pagination.Item>
                  <Pagination.Next
                    isDisabled={basicPage >= 5}
                    onPress={() => setBasicPage((p) => Math.min(5, p + 1))}
                  />
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          </div>
        </div>
      </Card>

      {/* 2. 视觉变体 */}
      <Card title="2. 视觉变体" extra={<Badge>3 Variants</Badge>}>
        <p className="docs-card-desc">
          支持 <code>default</code>（浅底填充）、<code>bordered</code>（描边）与 <code>light</code>（轻量无边框）三种视觉风格。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(["default", "bordered", "light"] as const).map((v) => (
              <Pagination key={v} variant={v}>
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous isDisabled />
                  </Pagination.Item>
                  {[1, 2, 3, 4].map((p) => (
                    <Pagination.Item key={p}>
                      <Pagination.Link isActive={p === 1}>{p}</Pagination.Link>
                    </Pagination.Item>
                  ))}
                  <Pagination.Item>
                    <Pagination.Next />
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            ))}
          </div>
        </div>
      </Card>

      {/* 3. 尺寸 */}
      <Card title="3. 尺寸" extra={<Badge>3 Sizes</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>（28px）、<code>md</code>（34px）、<code>lg</code>（40px）三档尺寸。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(["sm", "md", "lg"] as const).map((s) => (
              <Pagination key={s} size={s} variant="bordered">
                <Pagination.Content>
                  <Pagination.Item>
                    <Pagination.Previous />
                  </Pagination.Item>
                  {[1, 2, 3].map((p) => (
                    <Pagination.Item key={p}>
                      <Pagination.Link isActive={p === 2}>{p}</Pagination.Link>
                    </Pagination.Item>
                  ))}
                  <Pagination.Item>
                    <Pagination.Next />
                  </Pagination.Item>
                </Pagination.Content>
              </Pagination>
            ))}
          </div>
        </div>
      </Card>

      {/* 4. 大量页码与省略号 */}
      <Card title="4. 大量页码与省略号" extra={<Badge>Ellipsis</Badge>}>
        <p className="docs-card-desc">
          使用 <code>getPaginationRange</code> 与 <code>Pagination.Ellipsis</code> 自动折叠中间页码，点击任意页码动态更新窗口。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Pagination variant="bordered">
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous
                    isDisabled={ellipsisPage <= 1}
                    onPress={() => setEllipsisPage((p) => Math.max(1, p - 1))}
                  />
                </Pagination.Item>
                {ellipsisRange.map((item, idx) => (
                  <Pagination.Item key={`${item}-${idx}`}>
                    {item === "ellipsis" ? (
                      <Pagination.Ellipsis />
                    ) : (
                      <Pagination.Link
                        isActive={item === ellipsisPage}
                        onPress={() => setEllipsisPage(item)}
                      >
                        {item}
                      </Pagination.Link>
                    )}
                  </Pagination.Item>
                ))}
                <Pagination.Item>
                  <Pagination.Next
                    isDisabled={ellipsisPage >= ellipsisTotal}
                    onPress={() =>
                      setEllipsisPage((p) => Math.min(ellipsisTotal, p + 1))
                    }
                  />
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
            <p className="docs-card-desc" style={{ margin: 0 }}>
              当前第 <code>{ellipsisPage}</code> / {ellipsisTotal} 页
            </p>
          </div>
        </div>
      </Card>

      {/* 5. 带数据摘要 */}
      <Card title="5. 带数据摘要" extra={<Badge>Summary</Badge>}>
        <p className="docs-card-desc">
          组合 <code>Pagination.Summary</code> 在左侧展示当前条目区间与总数，常用于表格底部。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "560px" }}>
            <Pagination variant="bordered">
              <Pagination.Summary>
                显示第 {summaryStart} - {summaryEnd} 条，共 {summaryTotalItems} 条
              </Pagination.Summary>
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous
                    isDisabled={summaryPage <= 1}
                    onPress={() => setSummaryPage((p) => Math.max(1, p - 1))}
                  />
                </Pagination.Item>
                {getPaginationRange(summaryPage, summaryTotalPages).map((item, idx) => (
                  <Pagination.Item key={`${item}-${idx}`}>
                    {item === "ellipsis" ? (
                      <Pagination.Ellipsis />
                    ) : (
                      <Pagination.Link
                        isActive={item === summaryPage}
                        onPress={() => setSummaryPage(item)}
                      >
                        {item}
                      </Pagination.Link>
                    )}
                  </Pagination.Item>
                ))}
                <Pagination.Item>
                  <Pagination.Next
                    isDisabled={summaryPage >= summaryTotalPages}
                    onPress={() =>
                      setSummaryPage((p) => Math.min(summaryTotalPages, p + 1))
                    }
                  />
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          </div>
        </div>
      </Card>

      {/* 6. 精简翻页与禁用状态 */}
      <Card title="6. 精简翻页与禁用状态" extra={<Badge>Compact &amp; Disabled</Badge>}>
        <p className="docs-card-desc">
          仅保留上一页/下一页控制适用于移动端或卡片内翻页；设置 <code>isDisabled</code> 可禁用整组控件。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Pagination variant="bordered">
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous
                    isDisabled={compactPage <= 1}
                    onPress={() => setCompactPage((p) => Math.max(1, p - 1))}
                  >
                    <Pagination.PreviousIcon />
                    <span>上一页</span>
                  </Pagination.Previous>
                </Pagination.Item>
                <Pagination.Item>
                  <span className="docs-card-desc" style={{ margin: "0 var(--spacing-sm)" }}>
                    {compactPage} / 5
                  </span>
                </Pagination.Item>
                <Pagination.Item>
                  <Pagination.Next
                    isDisabled={compactPage >= 5}
                    onPress={() => setCompactPage((p) => Math.min(5, p + 1))}
                  >
                    <span>下一页</span>
                    <Pagination.NextIcon />
                  </Pagination.Next>
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>

            <Pagination isDisabled>
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous />
                </Pagination.Item>
                {[1, 2, 3].map((p) => (
                  <Pagination.Item key={p}>
                    <Pagination.Link isActive={p === 1}>{p}</Pagination.Link>
                  </Pagination.Item>
                ))}
                <Pagination.Item>
                  <Pagination.Next />
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          </div>
        </div>
      </Card>
    </div>
  );
}

function TabsShowcase() {
  const [pgVariant, setPgVariant] = useState<TabsVariant>("primary");
  const [pgOrientation, setPgOrientation] = useState<TabsOrientation>("horizontal");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgSelected, setPgSelected] = useState<TabsKey>("overview");

  const [controlledTab, setControlledTab] = useState<TabsKey>("design");

  const resetPlayground = () => {
    setPgVariant("primary");
    setPgOrientation("horizontal");
    setPgDisabled(false);
    setPgSelected("overview");
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Tabs 标签页</h2>
          <p className="docs-section-header__desc">
            用于在同一页面区域内快速切换不同内容视图，支持胶囊轨道（<code>primary</code>）与下划线（<code>secondary</code>）两种样式、水平/垂直方向及完整键盘导航。
          </p>
        </div>
        <Badge tone="primary">Navigation</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <div style={{ width: "100%", maxWidth: "460px" }}>
              <Tabs
                variant={pgVariant}
                orientation={pgOrientation}
                isDisabled={pgDisabled}
                selectedKey={pgSelected}
                onSelectionChange={setPgSelected}
              >
                <Tabs.ListContainer>
                  <Tabs.List aria-label="项目模块">
                    <Tabs.Tab id="overview">
                      <span>概览</span>
                      <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab id="analytics">
                      <span>数据分析</span>
                      <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab id="settings">
                      <span>项目设置</span>
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  </Tabs.List>
                </Tabs.ListContainer>

                <Tabs.Panel id="overview">
                  查看当前项目的核心运行指标、成员动态与最近一次发布记录。
                </Tabs.Panel>
                <Tabs.Panel id="analytics">
                  按日/周维度分析页面访问量、接口延迟与核心转化漏斗。
                </Tabs.Panel>
                <Tabs.Panel id="settings">
                  管理项目基本信息、环境变量、域名绑定与权限策略。
                </Tabs.Panel>
              </Tabs>
            </div>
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
                  <div className="docs-playground__segmented" role="group" aria-label="视觉变体">
                    {(["primary", "secondary"] as const).map((v) => (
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
                  <span className="docs-playground__prop-label">orientation</span>
                  <div className="docs-playground__segmented" role="group" aria-label="排列方向">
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
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认（Primary 胶囊轨道） */}
      <Card title="1. 默认（Primary）" extra={<Badge>Primary</Badge>}>
        <p className="docs-card-desc">
          默认 <code>primary</code> 变体采用分段胶囊轨道样式，通过 <code>Tabs.Indicator</code> 高亮当前激活标签。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <Tabs defaultSelectedKey="all">
              <Tabs.ListContainer>
                <Tabs.List aria-label="任务筛选">
                  <Tabs.Tab id="all">
                    <span>全部任务</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="active">
                    <span>进行中</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="done">
                    <span>已完成</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>
              <Tabs.Panel id="all">共 18 项任务，涵盖设计走查与前端工程交付。</Tabs.Panel>
              <Tabs.Panel id="active">当前有 6 项任务正在研发或联调阶段。</Tabs.Panel>
              <Tabs.Panel id="done">本周已完成并验收 12 项任务。</Tabs.Panel>
            </Tabs>
          </div>
        </div>
      </Card>

      {/* 2. 次要变体（Secondary 下划线） */}
      <Card title="2. 下划线样式（Secondary）" extra={<Badge>Secondary</Badge>}>
        <p className="docs-card-desc">
          设置 <code>variant=&quot;secondary&quot;</code> 切换为经典底部下划线指示器，适合页面级内容分区。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <Tabs variant="secondary" defaultSelectedKey="profile">
              <Tabs.ListContainer>
                <Tabs.List aria-label="账号设置">
                  <Tabs.Tab id="profile">
                    <span>个人资料</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="security">
                    <span>账号安全</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="notifications">
                    <span>通知偏好</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>
              <Tabs.Panel id="profile">编辑头像、昵称、职位与公开联系信息。</Tabs.Panel>
              <Tabs.Panel id="security">管理登录密码、双因素认证设备与登录历史。</Tabs.Panel>
              <Tabs.Panel id="notifications">配置邮件汇总频率与实时消息提醒规则。</Tabs.Panel>
            </Tabs>
          </div>
        </div>
      </Card>

      {/* 3. 垂直方向 */}
      <Card title="3. 垂直方向" extra={<Badge>Vertical</Badge>}>
        <p className="docs-card-desc">
          设置 <code>orientation=&quot;vertical&quot;</code> 将标签列表置于左侧、内容面板置于右侧，支持上下方向键切换。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "480px", maxWidth: "100%" }}>
            <Tabs orientation="vertical" variant="secondary" defaultSelectedKey="general">
              <Tabs.ListContainer>
                <Tabs.List aria-label="垂直导航">
                  <Tabs.Tab id="general">
                    <span>通用设置</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="members">
                    <span>成员权限</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="billing">
                    <span>账单与配额</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>
              <Tabs.Panel id="general">
                配置工作空间名称、默认语言、时区及主题外观模式。
              </Tabs.Panel>
              <Tabs.Panel id="members">
                邀请新成员加入团队，并为不同角色配置模块访问权限。
              </Tabs.Panel>
              <Tabs.Panel id="billing">
                查看当前套餐用量、账单周期与发票下载记录。
              </Tabs.Panel>
            </Tabs>
          </div>
        </div>
      </Card>

      {/* 4. 带图标与徽标 */}
      <Card title="4. 带图标与徽标" extra={<Badge>Icons &amp; Badges</Badge>}>
        <p className="docs-card-desc">
          可在 <code>Tabs.Tab</code> 中组合 16×16px 图标与 <code>Badge</code> 数量徽标，强化信息层次。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "460px", maxWidth: "100%" }}>
            <Tabs defaultSelectedKey="inbox">
              <Tabs.ListContainer>
                <Tabs.List aria-label="消息中心">
                  <Tabs.Tab id="inbox">
                    <Mail size={16} aria-hidden="true" />
                    <span>收件箱</span>
                    <Badge tone="primary">12</Badge>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="alerts">
                    <Bell size={16} aria-hidden="true" />
                    <span>系统告警</span>
                    <Badge tone="danger">3</Badge>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="prefs">
                    <Settings size={16} aria-hidden="true" />
                    <span>规则设置</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>
              <Tabs.Panel id="inbox">您有 12 封未读协作通知与评审邀请。</Tabs.Panel>
              <Tabs.Panel id="alerts">检测到 3 条待处理的高优先级服务告警。</Tabs.Panel>
              <Tabs.Panel id="prefs">自定义消息归档策略与自动免打扰时段。</Tabs.Panel>
            </Tabs>
          </div>
        </div>
      </Card>

      {/* 5. 禁用状态 */}
      <Card title="5. 禁用状态" extra={<Badge>Disabled</Badge>}>
        <p className="docs-card-desc">
          支持通过 <code>disabledKeys</code> 或单项 <code>isDisabled</code> 禁用特定标签，键盘导航会自动跳过禁用项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "440px", maxWidth: "100%" }}>
            <Tabs defaultSelectedKey="basic" disabledKeys={["enterprise"]}>
              <Tabs.ListContainer>
                <Tabs.List aria-label="套餐等级">
                  <Tabs.Tab id="basic">
                    <span>基础版</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="pro">
                    <span>专业版</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="enterprise">
                    <span>企业版（未开通）</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>
              <Tabs.Panel id="basic">包含标准组件库与个人工作空间功能。</Tabs.Panel>
              <Tabs.Panel id="pro">支持多人协作、自定义主题 Token 与高级审计。</Tabs.Panel>
              <Tabs.Panel id="enterprise">私有化部署与专属技术支持。</Tabs.Panel>
            </Tabs>
          </div>
        </div>
      </Card>

      {/* 6. 受控模式 */}
      <Card title="6. 受控模式" extra={<Badge>Controlled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>selectedKey</code> 与 <code>onSelectionChange</code> 实现外部状态同步。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "460px", maxWidth: "100%" }}>
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button
                size="sm"
                variant={controlledTab === "design" ? "primary" : "secondary"}
                onClick={() => setControlledTab("design")}
              >
                切到设计
              </Button>
              <Button
                size="sm"
                variant={controlledTab === "code" ? "primary" : "secondary"}
                onClick={() => setControlledTab("code")}
              >
                切到代码
              </Button>
              <Button
                size="sm"
                variant={controlledTab === "tokens" ? "primary" : "secondary"}
                onClick={() => setControlledTab("tokens")}
              >
                切到 Token
              </Button>
            </div>

            <Tabs
              variant="secondary"
              selectedKey={controlledTab}
              onSelectionChange={setControlledTab}
            >
              <Tabs.ListContainer>
                <Tabs.List aria-label="研发阶段">
                  <Tabs.Tab id="design">
                    <span>设计规范</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="code">
                    <span>组件代码</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                  <Tabs.Tab id="tokens">
                    <span>设计 Token</span>
                    <Tabs.Indicator />
                  </Tabs.Tab>
                </Tabs.List>
              </Tabs.ListContainer>
              <Tabs.Panel id="design">
                当前激活：<code>design</code> —— 统一组件解剖结构、状态与交互指南。
              </Tabs.Panel>
              <Tabs.Panel id="code">
                当前激活：<code>code</code> —— 基于 React 19 与 TypeScript 严格模式构建。
              </Tabs.Panel>
              <Tabs.Panel id="tokens">
                当前激活：<code>tokens</code> —— 涵盖色彩、字体、间距、圆角与动效变量。
              </Tabs.Panel>
            </Tabs>
          </div>
        </div>
      </Card>
    </div>
  );
}

function AlertDialogShowcase() {
  const [pgStatus, setPgStatus] = useState<AlertDialogStatus>("danger");
  const [pgBackdrop, setPgBackdrop] = useState<AlertDialogBackdropVariant>("opaque");
  const [pgSize, setPgSize] = useState<AlertDialogSize>("sm");
  const [pgPlacement, setPgPlacement] = useState<AlertDialogPlacement>("center");
  const [pgDismissable, setPgDismissable] = useState(false);
  const [pgShowClose, setPgShowClose] = useState(true);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgOpen, setPgOpen] = useState(false);

  const [statusDialog, setStatusDialog] = useState<AlertDialogStatus | null>(null);
  const [backdropDialog, setBackdropDialog] = useState<AlertDialogBackdropVariant | null>(null);
  const [placementDialog, setPlacementDialog] = useState<AlertDialogPlacement | null>(null);

  const [asyncOpen, setAsyncOpen] = useState(false);
  const [asyncLoading, setAsyncLoading] = useState(false);
  const [asyncResult, setAsyncResult] = useState<string | null>(null);

  const resetPlayground = () => {
    setPgStatus("danger");
    setPgBackdrop("opaque");
    setPgSize("sm");
    setPgPlacement("center");
    setPgDismissable(false);
    setPgShowClose(true);
  };

  const statusMeta: Record<
    AlertDialogStatus,
    { label: string; title: string; desc: string; confirmLabel: string; btnVariant: ButtonVariant }
  > = {
    default: {
      label: "Default 默认",
      title: "确认归档此项目？",
      desc: "归档后项目将变为只读状态，团队成员仍可查看历史记录，随时可以恢复。",
      confirmLabel: "确认归档",
      btnVariant: "primary",
    },
    accent: {
      label: "Accent 强调",
      title: "发布新版本到生产环境？",
      desc: "本次发布将更新全部在线节点，预计耗时约 2 分钟，期间服务保持可用。",
      confirmLabel: "立即发布",
      btnVariant: "primary",
    },
    success: {
      label: "Success 成功",
      title: "配置校验已全部通过",
      desc: "所有环境变量与安全策略均符合发布标准，是否立即应用该配置？",
      confirmLabel: "应用配置",
      btnVariant: "primary",
    },
    warning: {
      label: "Warning 警告",
      title: "重置当前 API 密钥？",
      desc: "重置后原有密钥将立即失效，所有依赖旧密钥的服务需要同步更新。",
      confirmLabel: "确认重置",
      btnVariant: "primary",
    },
    danger: {
      label: "Danger 危险",
      title: "永久删除该工作空间？",
      desc: "此操作不可撤销。工作空间下的所有项目、成员记录与历史构建日志将被永久清除。",
      confirmLabel: "永久删除",
      btnVariant: "danger",
    },
  };

  const handleAsyncConfirm = () => {
    setAsyncLoading(true);
    window.setTimeout(() => {
      setAsyncLoading(false);
      setAsyncOpen(false);
      setAsyncResult("已成功删除目标实例（模拟异步完成）");
    }, 1000);
  };

  const activePgMeta = statusMeta[pgStatus];

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">AlertDialog 告警提示框</h2>
          <p className="docs-section-header__desc">
            用于高风险或不可逆操作前的强阻断二次确认（<code>role=&quot;alertdialog&quot;</code>），默认禁用遮罩点击与 ESC 关闭以确保用户明确决策。
          </p>
        </div>
        <Badge tone="primary">Overlay</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <AlertDialog
              isOpen={pgOpen}
              onOpenChange={setPgOpen}
              isDismissable={pgDismissable}
              isKeyboardDismissDisabled={!pgDismissable}
            >
              <AlertDialog.Trigger>
                <Button variant={activePgMeta.btnVariant}>打开告警提示框</Button>
              </AlertDialog.Trigger>
              <AlertDialog.Backdrop variant={pgBackdrop}>
                <AlertDialog.Container size={pgSize} placement={pgPlacement}>
                  <AlertDialog.Dialog>
                    {pgShowClose && <AlertDialog.CloseTrigger />}
                    <AlertDialog.Header>
                      <AlertDialog.Icon status={pgStatus} />
                      <AlertDialog.Heading>{activePgMeta.title}</AlertDialog.Heading>
                    </AlertDialog.Header>
                    <AlertDialog.Body>
                      <p>{activePgMeta.desc}</p>
                    </AlertDialog.Body>
                    <AlertDialog.Footer>
                      <Button variant="tertiary" slot="close">
                        取消
                      </Button>
                      <Button
                        variant={activePgMeta.btnVariant}
                        onClick={() => setPgOpen(false)}
                      >
                        {activePgMeta.confirmLabel}
                      </Button>
                    </AlertDialog.Footer>
                  </AlertDialog.Dialog>
                </AlertDialog.Container>
              </AlertDialog.Backdrop>
            </AlertDialog>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">status</span>
                  <select
                    aria-label="选择语义状态"
                    className="docs-playground__select"
                    value={pgStatus}
                    onChange={(e) => setPgStatus(e.target.value as AlertDialogStatus)}
                  >
                    <option value="default">default</option>
                    <option value="accent">accent</option>
                    <option value="success">success</option>
                    <option value="warning">warning</option>
                    <option value="danger">danger</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">backdrop</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="遮罩样式"
                  >
                    {(["opaque", "blur", "transparent"] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={
                          pgBackdrop === b
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgBackdrop(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">placement</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="弹出位置"
                  >
                    {(["center", "top", "bottom"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        className={
                          pgPlacement === p
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgPlacement(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">size</span>
                  <select
                    aria-label="选择尺寸"
                    className="docs-playground__select"
                    value={pgSize}
                    onChange={(e) => setPgSize(e.target.value as AlertDialogSize)}
                  >
                    <option value="xs">xs (360px)</option>
                    <option value="sm">sm (420px)</option>
                    <option value="md">md (500px)</option>
                    <option value="lg">lg (580px)</option>
                  </select>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDismissable</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDismissable"
                    aria-checked={pgDismissable}
                    className="docs-playground__switch"
                    onClick={() => setPgDismissable((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">CloseTrigger</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 CloseTrigger"
                    aria-checked={pgShowClose}
                    className="docs-playground__switch"
                    onClick={() => setPgShowClose((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认（删除确认） */}
      <Card title="1. 默认（危险操作确认）" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          用于删除等高危操作前的强提示，点击 <code>slot=&quot;close&quot;</code> 按钮自动关闭提示框。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <AlertDialog>
              <AlertDialog.Trigger>
                <Button variant="danger" startIcon={<Trash2 size={16} />}>
                  删除项目
                </Button>
              </AlertDialog.Trigger>
              <AlertDialog.Backdrop>
                <AlertDialog.Container>
                  <AlertDialog.Dialog>
                    <AlertDialog.Header>
                      <AlertDialog.Icon status="danger" />
                      <AlertDialog.Heading>确认删除项目？</AlertDialog.Heading>
                    </AlertDialog.Header>
                    <AlertDialog.Body>
                      <p>删除后该项目下的所有代码关联、构建记录和统计数据将无法恢复。</p>
                    </AlertDialog.Body>
                    <AlertDialog.Footer>
                      <Button variant="tertiary" slot="close">
                        取消
                      </Button>
                      <Button variant="danger" slot="close">
                        确认删除
                      </Button>
                    </AlertDialog.Footer>
                  </AlertDialog.Dialog>
                </AlertDialog.Container>
              </AlertDialog.Backdrop>
            </AlertDialog>
          </div>
        </div>
      </Card>

      {/* 2. 语义状态 */}
      <Card title="2. 语义状态" extra={<Badge>5 Statuses</Badge>}>
        <p className="docs-card-desc">
          通过 <code>AlertDialog.Icon</code> 的 <code>status</code> 属性呈现 5 种语义图标与色板。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(["default", "accent", "success", "warning", "danger"] as const).map((st) => (
              <Button
                key={st}
                variant={st === "danger" ? "danger-light" : "secondary"}
                onClick={() => setStatusDialog(st)}
              >
                {statusMeta[st].label}
              </Button>
            ))}

            <AlertDialog
              isOpen={statusDialog !== null}
              onOpenChange={(open) => {
                if (!open) setStatusDialog(null);
              }}
              isDismissable
              isKeyboardDismissDisabled={false}
            >
              {statusDialog && (
                <AlertDialog.Backdrop>
                  <AlertDialog.Container>
                    <AlertDialog.Dialog>
                      <AlertDialog.CloseTrigger />
                      <AlertDialog.Header>
                        <AlertDialog.Icon status={statusDialog} />
                        <AlertDialog.Heading>
                          {statusMeta[statusDialog].title}
                        </AlertDialog.Heading>
                      </AlertDialog.Header>
                      <AlertDialog.Body>
                        <p>{statusMeta[statusDialog].desc}</p>
                      </AlertDialog.Body>
                      <AlertDialog.Footer>
                        <Button variant="tertiary" slot="close">
                          取消
                        </Button>
                        <Button
                          variant={statusMeta[statusDialog].btnVariant}
                          slot="close"
                        >
                          {statusMeta[statusDialog].confirmLabel}
                        </Button>
                      </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                  </AlertDialog.Container>
                </AlertDialog.Backdrop>
              )}
            </AlertDialog>
          </div>
        </div>
      </Card>

      {/* 3. 遮罩样式 */}
      <Card title="3. 遮罩样式" extra={<Badge>Backdrop</Badge>}>
        <p className="docs-card-desc">
          <code>AlertDialog.Backdrop</code> 支持 <code>opaque</code>（半透明暗色）、<code>blur</code>（毛玻璃模糊）与 <code>transparent</code>（透明）三种遮罩效果。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "opaque", label: "Opaque 深色遮罩" },
                { id: "blur", label: "Blur 毛玻璃遮罩" },
                { id: "transparent", label: "Transparent 透明遮罩" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="secondary"
                onClick={() => setBackdropDialog(item.id)}
              >
                {item.label}
              </Button>
            ))}

            <AlertDialog
              isOpen={backdropDialog !== null}
              onOpenChange={(open) => {
                if (!open) setBackdropDialog(null);
              }}
              isDismissable
              isKeyboardDismissDisabled={false}
            >
              {backdropDialog && (
                <AlertDialog.Backdrop variant={backdropDialog}>
                  <AlertDialog.Container>
                    <AlertDialog.Dialog>
                      <AlertDialog.CloseTrigger />
                      <AlertDialog.Header>
                        <AlertDialog.Icon status="accent" />
                        <AlertDialog.Heading>
                          当前遮罩模式：{backdropDialog}
                        </AlertDialog.Heading>
                      </AlertDialog.Header>
                      <AlertDialog.Body>
                        <p>点击遮罩空白处、按 ESC 键或点击下方按钮均可关闭。</p>
                      </AlertDialog.Body>
                      <AlertDialog.Footer>
                        <Button variant="primary" slot="close">
                          知道了
                        </Button>
                      </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                  </AlertDialog.Container>
                </AlertDialog.Backdrop>
              )}
            </AlertDialog>
          </div>
        </div>
      </Card>

      {/* 4. 弹出位置 */}
      <Card title="4. 弹出位置" extra={<Badge>Placement</Badge>}>
        <p className="docs-card-desc">
          通过 <code>AlertDialog.Container</code> 的 <code>placement</code> 控制视口垂直对齐位置。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "center", label: "居中弹出（center）" },
                { id: "top", label: "顶部弹出（top）" },
                { id: "bottom", label: "底部弹出（bottom）" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="secondary"
                onClick={() => setPlacementDialog(item.id)}
              >
                {item.label}
              </Button>
            ))}

            <AlertDialog
              isOpen={placementDialog !== null}
              onOpenChange={(open) => {
                if (!open) setPlacementDialog(null);
              }}
              isDismissable
              isKeyboardDismissDisabled={false}
            >
              {placementDialog && (
                <AlertDialog.Backdrop variant="blur">
                  <AlertDialog.Container placement={placementDialog}>
                    <AlertDialog.Dialog>
                      <AlertDialog.CloseTrigger />
                      <AlertDialog.Header>
                        <AlertDialog.Icon status="warning" />
                        <AlertDialog.Heading>
                          弹出位置：{placementDialog}
                        </AlertDialog.Heading>
                      </AlertDialog.Header>
                      <AlertDialog.Body>
                        <p>可根据桌面端弹窗或移动端底部确认框场景灵活切换位置。</p>
                      </AlertDialog.Body>
                      <AlertDialog.Footer>
                        <Button variant="tertiary" slot="close">
                          关闭
                        </Button>
                      </AlertDialog.Footer>
                    </AlertDialog.Dialog>
                  </AlertDialog.Container>
                </AlertDialog.Backdrop>
              )}
            </AlertDialog>
          </div>
        </div>
      </Card>

      {/* 5. 受控异步确认 */}
      <Card title="5. 受控异步确认" extra={<Badge>Async</Badge>}>
        <p className="docs-card-desc">
          通过受控 <code>isOpen</code> 与按钮 <code>loading</code> 状态配合，在异步请求完成后再关闭提示框。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button
              variant="danger-light"
              onClick={() => {
                setAsyncResult(null);
                setAsyncOpen(true);
              }}
            >
              删除云端实例（异步）
            </Button>

            {asyncResult && (
              <p className="docs-card-desc" style={{ margin: 0 }}>
                操作结果：<code>{asyncResult}</code>
              </p>
            )}

            <AlertDialog isOpen={asyncOpen} onOpenChange={setAsyncOpen}>
              <AlertDialog.Backdrop variant="blur">
                <AlertDialog.Container>
                  <AlertDialog.Dialog>
                    <AlertDialog.Header>
                      <AlertDialog.Icon status="danger" />
                      <AlertDialog.Heading>销毁生产实例 prod-cn-01？</AlertDialog.Heading>
                    </AlertDialog.Header>
                    <AlertDialog.Body>
                      <p>点击确认后将向服务端发起异步销毁请求，执行期间请勿关闭页面。</p>
                    </AlertDialog.Body>
                    <AlertDialog.Footer>
                      <Button
                        variant="tertiary"
                        disabled={asyncLoading}
                        onClick={() => setAsyncOpen(false)}
                      >
                        取消
                      </Button>
                      <Button
                        variant="danger"
                        loading={asyncLoading}
                        onClick={handleAsyncConfirm}
                      >
                        {asyncLoading ? "销毁中..." : "确认销毁"}
                      </Button>
                    </AlertDialog.Footer>
                  </AlertDialog.Dialog>
                </AlertDialog.Container>
              </AlertDialog.Backdrop>
            </AlertDialog>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ModalShowcase() {
  const [pgSize, setPgSize] = useState<ModalSize>("md");
  const [pgPlacement, setPgPlacement] = useState<ModalPlacement>("center");
  const [pgBackdrop, setPgBackdrop] = useState<ModalBackdropVariant>("opaque");
  const [pgScroll, setPgScroll] = useState<ModalScrollBehavior>("inside");
  const [pgDismissable, setPgDismissable] = useState(true);
  const [pgShowClose, setPgShowClose] = useState(true);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgOpen, setPgOpen] = useState(false);

  const [sizeModal, setSizeModal] = useState<ModalSize | null>(null);
  const [scrollModal, setScrollModal] = useState<ModalScrollBehavior | null>(null);
  const [backdropModal, setBackdropModal] = useState<ModalBackdropVariant | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [submittedProject, setSubmittedProject] = useState<string | null>(null);

  const resetPlayground = () => {
    setPgSize("md");
    setPgPlacement("center");
    setPgBackdrop("opaque");
    setPgScroll("inside");
    setPgDismissable(true);
    setPgShowClose(true);
  };

  const longParagraphs = Array.from({ length: 8 }, (_, idx) => ({
    id: idx + 1,
    text: `第 ${idx + 1} 节：New Design System 通过语义化 Token 与复合组件模式确保企业级产品界面的一致性与可维护性。模态框在内容超过视口高度时，支持内部滚动（固定标题与操作栏）或外部整体滚动两种模式。`,
  }));

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Modal 模态框</h2>
          <p className="docs-section-header__desc">
            承载表单编辑、详情查看或子流程任务的通用对话浮层（<code>role=&quot;dialog&quot;</code>），支持 6 档尺寸、内/外滚动、多种遮罩及 ESC/遮罩快捷关闭。
          </p>
        </div>
        <Badge tone="primary">Overlay</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <Modal
              isOpen={pgOpen}
              onOpenChange={setPgOpen}
              isDismissable={pgDismissable}
              isKeyboardDismissDisabled={!pgDismissable}
            >
              <Modal.Trigger>
                <Button variant="primary">打开模态框</Button>
              </Modal.Trigger>
              <Modal.Backdrop variant={pgBackdrop}>
                <Modal.Container size={pgSize} placement={pgPlacement} scroll={pgScroll}>
                  <Modal.Dialog>
                    {pgShowClose && <Modal.CloseTrigger />}
                    <Modal.Header>
                      <Modal.Icon tone="accent">
                        <Settings size={20} aria-hidden="true" />
                      </Modal.Icon>
                      <Modal.Heading>工作空间发布设置</Modal.Heading>
                    </Modal.Header>
                    <Modal.Body>
                      <p>
                        配置当前工作空间的自动部署策略、预览链接有效期与构建通知渠道。点击外部遮罩或按 ESC 键可快速关闭。
                      </p>
                    </Modal.Body>
                    <Modal.Footer>
                      <Button variant="tertiary" slot="close">
                        取消
                      </Button>
                      <Button variant="primary" onClick={() => setPgOpen(false)}>
                        保存设置
                      </Button>
                    </Modal.Footer>
                  </Modal.Dialog>
                </Modal.Container>
              </Modal.Backdrop>
            </Modal>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">size</span>
                  <select
                    aria-label="选择尺寸"
                    className="docs-playground__select"
                    value={pgSize}
                    onChange={(e) => setPgSize(e.target.value as ModalSize)}
                  >
                    <option value="xs">xs (360px)</option>
                    <option value="sm">sm (440px)</option>
                    <option value="md">md (520px)</option>
                    <option value="lg">lg (680px)</option>
                    <option value="cover">cover</option>
                    <option value="full">full</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">backdrop</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="遮罩样式"
                  >
                    {(["opaque", "blur", "transparent"] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={
                          pgBackdrop === b
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgBackdrop(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">placement</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="弹出位置"
                  >
                    {(["center", "top", "bottom"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        className={
                          pgPlacement === p
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgPlacement(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">scroll</span>
                  <div className="docs-playground__segmented" role="group" aria-label="滚动模式">
                    {(["inside", "outside"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={
                          pgScroll === s
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgScroll(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDismissable</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDismissable"
                    aria-checked={pgDismissable}
                    className="docs-playground__switch"
                    onClick={() => setPgDismissable((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">CloseTrigger</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 CloseTrigger"
                    aria-checked={pgShowClose}
                    className="docs-playground__switch"
                    onClick={() => setPgShowClose((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          标准信息展示与操作确认弹窗，默认支持点击外部遮罩与按 ESC 关闭。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Modal>
              <Modal.Trigger>
                <Button variant="secondary">查看版本说明</Button>
              </Modal.Trigger>
              <Modal.Backdrop>
                <Modal.Container>
                  <Modal.Dialog>
                    <Modal.CloseTrigger />
                    <Modal.Header>
                      <Modal.Heading>New Design System v1.3 更新摘要</Modal.Heading>
                    </Modal.Header>
                    <Modal.Body>
                      <p>
                        本次版本新增了导航类（Accordion、Breadcrumbs、Disclosure、DisclosureGroup、Link、Pagination、Tabs）与浮层类（AlertDialog、Modal）组件，进一步完善企业级中后台组件体系。
                      </p>
                    </Modal.Body>
                    <Modal.Footer>
                      <Button variant="tertiary" slot="close">
                        关闭
                      </Button>
                      <Button variant="primary" slot="close">
                        立即体验
                      </Button>
                    </Modal.Footer>
                  </Modal.Dialog>
                </Modal.Container>
              </Modal.Backdrop>
            </Modal>
          </div>
        </div>
      </Card>

      {/* 2. 尺寸 */}
      <Card title="2. 尺寸" extra={<Badge>6 Sizes</Badge>}>
        <p className="docs-card-desc">
          通过 <code>Modal.Container</code> 的 <code>size</code> 支持 <code>xs</code>、<code>sm</code>、<code>md</code>、<code>lg</code>、<code>cover</code> 与 <code>full</code> 六档规格。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(["xs", "sm", "md", "lg", "cover", "full"] as const).map((sz) => (
              <Button key={sz} variant="secondary" onClick={() => setSizeModal(sz)}>
                打开 {sz} 尺寸模态框
              </Button>
            ))}

            <Modal
              isOpen={sizeModal !== null}
              onOpenChange={(open) => {
                if (!open) setSizeModal(null);
              }}
            >
              {sizeModal && (
                <Modal.Backdrop variant="blur">
                  <Modal.Container size={sizeModal}>
                    <Modal.Dialog>
                      <Modal.CloseTrigger />
                      <Modal.Header>
                        <Modal.Heading>当前尺寸：{sizeModal}</Modal.Heading>
                      </Modal.Header>
                      <Modal.Body>
                        <p>
                          根据内容信息密度选择合适的模态框宽度，复杂表单或预览场景可使用 <code>lg</code> / <code>cover</code> / <code>full</code>。
                        </p>
                      </Modal.Body>
                      <Modal.Footer>
                        <Button variant="tertiary" slot="close">
                          关闭
                        </Button>
                      </Modal.Footer>
                    </Modal.Dialog>
                  </Modal.Container>
                </Modal.Backdrop>
              )}
            </Modal>
          </div>
        </div>
      </Card>

      {/* 3. 滚动模式 */}
      <Card title="3. 长内容滚动" extra={<Badge>Scroll</Badge>}>
        <p className="docs-card-desc">
          支持 <code>scroll=&quot;inside&quot;</code>（标题与底部操作栏固定，正文区内部滚动）与 <code>scroll=&quot;outside&quot;</code>（弹窗随视口整体滚动）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button variant="secondary" onClick={() => setScrollModal("inside")}>
              内部滚动（inside）
            </Button>
            <Button variant="secondary" onClick={() => setScrollModal("outside")}>
              外部滚动（outside）
            </Button>

            <Modal
              isOpen={scrollModal !== null}
              onOpenChange={(open) => {
                if (!open) setScrollModal(null);
              }}
            >
              {scrollModal && (
                <Modal.Backdrop>
                  <Modal.Container size="md" scroll={scrollModal}>
                    <Modal.Dialog>
                      <Modal.CloseTrigger />
                      <Modal.Header>
                        <Modal.Heading>服务条款与隐私协议（{scrollModal}）</Modal.Heading>
                      </Modal.Header>
                      <Modal.Body>
                        {longParagraphs.map((p) => (
                          <p key={p.id}>{p.text}</p>
                        ))}
                      </Modal.Body>
                      <Modal.Footer>
                        <Button variant="tertiary" slot="close">
                          取消
                        </Button>
                        <Button variant="primary" slot="close">
                          同意并继续
                        </Button>
                      </Modal.Footer>
                    </Modal.Dialog>
                  </Modal.Container>
                </Modal.Backdrop>
              )}
            </Modal>
          </div>
        </div>
      </Card>

      {/* 4. 遮罩样式 */}
      <Card title="4. 遮罩样式" extra={<Badge>Backdrop</Badge>}>
        <p className="docs-card-desc">
          提供 <code>opaque</code>、<code>blur</code> 与 <code>transparent</code> 三种背景遮罩风格。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "opaque", label: "Opaque 暗色遮罩" },
                { id: "blur", label: "Blur 毛玻璃遮罩" },
                { id: "transparent", label: "Transparent 透明遮罩" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="secondary"
                onClick={() => setBackdropModal(item.id)}
              >
                {item.label}
              </Button>
            ))}

            <Modal
              isOpen={backdropModal !== null}
              onOpenChange={(open) => {
                if (!open) setBackdropModal(null);
              }}
            >
              {backdropModal && (
                <Modal.Backdrop variant={backdropModal}>
                  <Modal.Container size="sm">
                    <Modal.Dialog>
                      <Modal.CloseTrigger />
                      <Modal.Header>
                        <Modal.Heading>遮罩风格：{backdropModal}</Modal.Heading>
                      </Modal.Header>
                      <Modal.Body>
                        <p>毛玻璃（blur）适合强调视觉景深，透明遮罩适合轻量级辅助窗口。</p>
                      </Modal.Body>
                      <Modal.Footer>
                        <Button variant="tertiary" slot="close">
                          关闭
                        </Button>
                      </Modal.Footer>
                    </Modal.Dialog>
                  </Modal.Container>
                </Modal.Backdrop>
              )}
            </Modal>
          </div>
        </div>
      </Card>

      {/* 5. 内嵌表单 */}
      <Card title="5. 内嵌表单" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          模态框常用于新建或编辑实体的轻量表单场景，提交后自动关闭并回传结果。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button
              variant="primary"
              startIcon={<Plus size={16} />}
              onClick={() => setFormOpen(true)}
            >
              新建项目
            </Button>

            {submittedProject && (
              <p className="docs-card-desc" style={{ margin: 0 }}>
                已创建项目：<code>{submittedProject}</code>
              </p>
            )}

            <Modal isOpen={formOpen} onOpenChange={setFormOpen}>
              <Modal.Backdrop variant="blur">
                <Modal.Container size="sm">
                  <Modal.Dialog>
                    <Modal.CloseTrigger />
                    <Modal.Header>
                      <Modal.Heading>新建项目</Modal.Heading>
                    </Modal.Header>
                    <Form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const name = projectName.trim() || "未命名项目";
                        setSubmittedProject(name);
                        setProjectName("");
                        setProjectDesc("");
                        setFormOpen(false);
                      }}
                    >
                      <Modal.Body>
                        <div className="docs-stack" style={{ gap: "var(--spacing-md)" }}>
                          <TextField
                            name="projectName"
                            value={projectName}
                            onChange={setProjectName}
                            isRequired
                            fullWidth
                          >
                            <Label>项目名称</Label>
                            <Input placeholder="例如：企业控制台 2.0" />
                          </TextField>

                          <TextField
                            name="projectDesc"
                            value={projectDesc}
                            onChange={setProjectDesc}
                            fullWidth
                          >
                            <Label>项目简介</Label>
                            <TextArea placeholder="简要描述项目目标与负责团队..." />
                          </TextField>
                        </div>
                      </Modal.Body>
                      <Modal.Footer style={{ marginTop: "var(--spacing-md)" }}>
                        <Button
                          type="button"
                          variant="tertiary"
                          onClick={() => setFormOpen(false)}
                        >
                          取消
                        </Button>
                        <Button type="submit" variant="primary">
                          创建项目
                        </Button>
                      </Modal.Footer>
                    </Form>
                  </Modal.Dialog>
                </Modal.Container>
              </Modal.Backdrop>
            </Modal>
          </div>
        </div>
      </Card>
    </div>
  );
}

function DrawerShowcase() {
  const [pgPlacement, setPgPlacement] = useState<DrawerPlacement>("right");
  const [pgSize, setPgSize] = useState<DrawerSize>("md");
  const [pgBackdrop, setPgBackdrop] = useState<DrawerBackdropVariant>("opaque");
  const [pgDismissable, setPgDismissable] = useState(true);
  const [pgShowClose, setPgShowClose] = useState(true);
  const [pgShowHandle, setPgShowHandle] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgOpen, setPgOpen] = useState(false);

  const [dirDrawer, setDirDrawer] = useState<DrawerPlacement | null>(null);
  const [sizeDrawer, setSizeDrawer] = useState<DrawerSize | null>(null);
  const [backdropDrawer, setBackdropDrawer] = useState<DrawerBackdropVariant | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [memberName, setMemberName] = useState("林知夏");
  const [memberBio, setMemberBio] = useState("负责企业设计系统基础组件与交互体验优化。");
  const [savedTip, setSavedTip] = useState<string | null>(null);

  const resetPlayground = () => {
    setPgPlacement("right");
    setPgSize("md");
    setPgBackdrop("opaque");
    setPgDismissable(true);
    setPgShowClose(true);
    setPgShowHandle(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Drawer 抽屉</h2>
          <p className="docs-section-header__desc">
            从屏幕边缘平滑滑出的侧边或底部浮层面板，适用于详情预览、筛选配置、侧边表单编辑等需要保留主页面上下文的场景。
          </p>
        </div>
        <Badge tone="primary">Overlay</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <Drawer
              isOpen={pgOpen}
              onOpenChange={setPgOpen}
              isDismissable={pgDismissable}
              isKeyboardDismissDisabled={!pgDismissable}
            >
              <Drawer.Trigger>
                <Button variant="primary">打开抽屉</Button>
              </Drawer.Trigger>
              <Drawer.Backdrop variant={pgBackdrop}>
                <Drawer.Content placement={pgPlacement} size={pgSize}>
                  <Drawer.Dialog>
                    {pgShowHandle && <Drawer.Handle />}
                    {pgShowClose && <Drawer.CloseTrigger />}
                    <Drawer.Header>
                      <Drawer.Heading>筛选与视图配置</Drawer.Heading>
                    </Drawer.Header>
                    <Drawer.Body>
                      <p>
                        抽屉适合在不打断当前列表上下文的情况下，承载多条件筛选、属性检查器或快捷编辑面板。
                      </p>
                      <p>
                        当前方向：<code>{pgPlacement}</code> · 尺寸：<code>{pgSize}</code> · 遮罩：<code>{pgBackdrop}</code>
                      </p>
                    </Drawer.Body>
                    <Drawer.Footer>
                      <Button variant="tertiary" slot="close">
                        取消
                      </Button>
                      <Button variant="primary" onClick={() => setPgOpen(false)}>
                        应用配置
                      </Button>
                    </Drawer.Footer>
                  </Drawer.Dialog>
                </Drawer.Content>
              </Drawer.Backdrop>
            </Drawer>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">placement</span>
                  <select
                    aria-label="选择弹出方向"
                    className="docs-playground__select"
                    value={pgPlacement}
                    onChange={(e) => setPgPlacement(e.target.value as DrawerPlacement)}
                  >
                    <option value="right">right (右侧)</option>
                    <option value="left">left (左侧)</option>
                    <option value="top">top (顶部)</option>
                    <option value="bottom">bottom (底部)</option>
                  </select>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">size</span>
                  <select
                    aria-label="选择抽屉尺寸"
                    className="docs-playground__select"
                    value={pgSize}
                    onChange={(e) => setPgSize(e.target.value as DrawerSize)}
                  >
                    <option value="sm">sm</option>
                    <option value="md">md</option>
                    <option value="lg">lg</option>
                    <option value="full">full</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">backdrop</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="遮罩样式"
                  >
                    {(["opaque", "blur", "transparent"] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={
                          pgBackdrop === b
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgBackdrop(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDismissable</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDismissable"
                    aria-checked={pgDismissable}
                    className="docs-playground__switch"
                    onClick={() => setPgDismissable((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">CloseTrigger</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 CloseTrigger"
                    aria-checked={pgShowClose}
                    className="docs-playground__switch"
                    onClick={() => setPgShowClose((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Drawer.Handle</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Drawer.Handle"
                    aria-checked={pgShowHandle}
                    className="docs-playground__switch"
                    onClick={() => setPgShowHandle((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认（右侧抽屉） */}
      <Card title="1. 默认（右侧滑出）" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认从屏幕右侧滑出，固定标题栏与底部操作区，正文超出高度时自动滚动。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Drawer>
              <Drawer.Trigger>
                <Button variant="secondary">查看任务详情</Button>
              </Drawer.Trigger>
              <Drawer.Backdrop>
                <Drawer.Content>
                  <Drawer.Dialog>
                    <Drawer.CloseTrigger />
                    <Drawer.Header>
                      <Drawer.Heading>任务详情 #ND-204</Drawer.Heading>
                    </Drawer.Header>
                    <Drawer.Body>
                      <p>负责人：林知夏 · 所属模块：浮层组件体系</p>
                      <p>
                        已完成 AlertDialog、Modal 与 Drawer 三个核心浮层组件的复合结构实现，统一了遮罩动效、焦点环防裁剪缓冲及无障碍 ARIA 语义。
                      </p>
                    </Drawer.Body>
                    <Drawer.Footer>
                      <Button variant="tertiary" slot="close">
                        关闭
                      </Button>
                      <Button variant="primary" slot="close">
                        标记完成
                      </Button>
                    </Drawer.Footer>
                  </Drawer.Dialog>
                </Drawer.Content>
              </Drawer.Backdrop>
            </Drawer>
          </div>
        </div>
      </Card>

      {/* 2. 弹出方向 */}
      <Card title="2. 弹出方向" extra={<Badge>4 Placements</Badge>}>
        <p className="docs-card-desc">
          通过 <code>Drawer.Content</code> 的 <code>placement</code> 支持从右、左、上、下四个方向滑出，底部抽屉可搭配 <code>Drawer.Handle</code> 拖拽指示条。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "right", label: "右侧滑出（right）" },
                { id: "left", label: "左侧滑出（left）" },
                { id: "top", label: "顶部滑出（top）" },
                { id: "bottom", label: "底部滑出（bottom）" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="secondary"
                onClick={() => setDirDrawer(item.id)}
              >
                {item.label}
              </Button>
            ))}

            <Drawer
              isOpen={dirDrawer !== null}
              onOpenChange={(open) => {
                if (!open) setDirDrawer(null);
              }}
            >
              {dirDrawer && (
                <Drawer.Backdrop variant="blur">
                  <Drawer.Content placement={dirDrawer}>
                    <Drawer.Dialog>
                      {dirDrawer === "bottom" && <Drawer.Handle />}
                      <Drawer.CloseTrigger />
                      <Drawer.Header>
                        <Drawer.Heading>弹出方向：{dirDrawer}</Drawer.Heading>
                      </Drawer.Header>
                      <Drawer.Body>
                        <p>
                          左右抽屉适用于详情与导航菜单，底部抽屉适用于移动端操作面板或快捷选项列表。
                        </p>
                      </Drawer.Body>
                      <Drawer.Footer>
                        <Button variant="tertiary" slot="close">
                          关闭
                        </Button>
                      </Drawer.Footer>
                    </Drawer.Dialog>
                  </Drawer.Content>
                </Drawer.Backdrop>
              )}
            </Drawer>
          </div>
        </div>
      </Card>

      {/* 3. 尺寸 */}
      <Card title="3. 尺寸" extra={<Badge>4 Sizes</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>（320px）、<code>md</code>（420px）、<code>lg</code>（560px）与 <code>full</code>（全屏）四档面板尺寸。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(["sm", "md", "lg", "full"] as const).map((sz) => (
              <Button key={sz} variant="secondary" onClick={() => setSizeDrawer(sz)}>
                打开 {sz} 尺寸抽屉
              </Button>
            ))}

            <Drawer
              isOpen={sizeDrawer !== null}
              onOpenChange={(open) => {
                if (!open) setSizeDrawer(null);
              }}
            >
              {sizeDrawer && (
                <Drawer.Backdrop>
                  <Drawer.Content size={sizeDrawer}>
                    <Drawer.Dialog>
                      <Drawer.CloseTrigger />
                      <Drawer.Header>
                        <Drawer.Heading>抽屉尺寸：{sizeDrawer}</Drawer.Heading>
                      </Drawer.Header>
                      <Drawer.Body>
                        <p>根据信息密度与操作复杂度灵活选择合适的面板宽度。</p>
                      </Drawer.Body>
                      <Drawer.Footer>
                        <Button variant="tertiary" slot="close">
                          关闭
                        </Button>
                      </Drawer.Footer>
                    </Drawer.Dialog>
                  </Drawer.Content>
                </Drawer.Backdrop>
              )}
            </Drawer>
          </div>
        </div>
      </Card>

      {/* 4. 遮罩样式 */}
      <Card title="4. 遮罩样式" extra={<Badge>Backdrop</Badge>}>
        <p className="docs-card-desc">
          支持 <code>opaque</code>、<code>blur</code> 与 <code>transparent</code> 三种遮罩模式。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "opaque", label: "Opaque 暗色遮罩" },
                { id: "blur", label: "Blur 毛玻璃遮罩" },
                { id: "transparent", label: "Transparent 透明遮罩" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="secondary"
                onClick={() => setBackdropDrawer(item.id)}
              >
                {item.label}
              </Button>
            ))}

            <Drawer
              isOpen={backdropDrawer !== null}
              onOpenChange={(open) => {
                if (!open) setBackdropDrawer(null);
              }}
            >
              {backdropDrawer && (
                <Drawer.Backdrop variant={backdropDrawer}>
                  <Drawer.Content size="sm">
                    <Drawer.Dialog>
                      <Drawer.CloseTrigger />
                      <Drawer.Header>
                        <Drawer.Heading>遮罩样式：{backdropDrawer}</Drawer.Heading>
                      </Drawer.Header>
                      <Drawer.Body>
                        <p>透明遮罩下用户仍可清晰浏览主画布内容，适合属性检查器等辅助抽屉。</p>
                      </Drawer.Body>
                      <Drawer.Footer>
                        <Button variant="tertiary" slot="close">
                          关闭
                        </Button>
                      </Drawer.Footer>
                    </Drawer.Dialog>
                  </Drawer.Content>
                </Drawer.Backdrop>
              )}
            </Drawer>
          </div>
        </div>
      </Card>

      {/* 5. 侧边表单编辑 */}
      <Card title="5. 侧边表单编辑" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          结合 <code>TextField</code>、<code>Input</code> 与自动增高 <code>TextArea</code>，实现经典的侧边抽屉资料编辑体验。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button
              variant="primary"
              startIcon={<Pencil size={16} />}
              onClick={() => setFormOpen(true)}
            >
              编辑成员资料
            </Button>

            {savedTip && (
              <p className="docs-card-desc" style={{ margin: 0 }}>
                {savedTip}
              </p>
            )}

            <Drawer isOpen={formOpen} onOpenChange={setFormOpen}>
              <Drawer.Backdrop variant="blur">
                <Drawer.Content size="md">
                  <Drawer.Dialog>
                    <Drawer.CloseTrigger />
                    <Drawer.Header>
                      <Drawer.Heading>编辑成员资料</Drawer.Heading>
                    </Drawer.Header>
                    <Form
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        flex: 1,
                        minHeight: 0,
                        gap: "var(--spacing-md)",
                      }}
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSavedTip(`已保存「${memberName.trim() || "未命名"}」的资料变更`);
                        setFormOpen(false);
                      }}
                    >
                      <Drawer.Body>
                        <div className="docs-stack" style={{ gap: "var(--spacing-md)" }}>
                          <TextField
                            name="memberName"
                            value={memberName}
                            onChange={setMemberName}
                            isRequired
                            fullWidth
                          >
                            <Label>成员姓名</Label>
                            <Input placeholder="请输入姓名" />
                          </TextField>

                          <TextField
                            name="memberBio"
                            value={memberBio}
                            onChange={setMemberBio}
                            fullWidth
                          >
                            <Label>职责简介</Label>
                            <TextArea placeholder="输入职责说明，高度将随内容自动扩展..." />
                          </TextField>
                        </div>
                      </Drawer.Body>
                      <Drawer.Footer>
                        <Button
                          type="button"
                          variant="tertiary"
                          onClick={() => setFormOpen(false)}
                        >
                          取消
                        </Button>
                        <Button type="submit" variant="primary">
                          保存更改
                        </Button>
                      </Drawer.Footer>
                    </Form>
                  </Drawer.Dialog>
                </Drawer.Content>
              </Drawer.Backdrop>
            </Drawer>
          </div>
        </div>
      </Card>
    </div>
  );
}

function PopoverShowcase() {
  const [pgPlacement, setPgPlacement] = useState<PopoverPlacement>("bottom");
  const [pgOffset, setPgOffset] = useState<4 | 8 | 16>(8);
  const [pgShowArrow, setPgShowArrow] = useState(true);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [canvasW, setCanvasW] = useState("1440");
  const [canvasH, setCanvasH] = useState("900");
  const [controlledOpen, setControlledOpen] = useState(false);

  const resetPlayground = () => {
    setPgPlacement("bottom");
    setPgOffset(8);
    setPgShowArrow(true);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Popover 弹出层</h2>
          <p className="docs-section-header__desc">
            点击触发器后在目标元素附近浮出的轻量级交互面板，支持 12 个方位自动翻转避障、自定义偏移量与指向箭头。
          </p>
        </div>
        <Badge tone="primary">Overlay</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <Popover>
              <Popover.Trigger>
                <Button variant="primary">点击展开弹出层</Button>
              </Popover.Trigger>
              <Popover.Content placement={pgPlacement} offset={pgOffset}>
                {pgShowArrow && <Popover.Arrow />}
                <Popover.Dialog>
                  <Popover.Heading>弹出层标题</Popover.Heading>
                  <p style={{ margin: 0 }}>
                    当前方位：<code>{pgPlacement}</code>，偏移距离 <code>{pgOffset}px</code>。点击外部或按 ESC 可收起。
                  </p>
                </Popover.Dialog>
              </Popover.Content>
            </Popover>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">placement</span>
                  <select
                    aria-label="选择弹出方位"
                    className="docs-playground__select"
                    value={pgPlacement}
                    onChange={(e) => setPgPlacement(e.target.value as PopoverPlacement)}
                  >
                    <option value="top">top</option>
                    <option value="top-start">top-start</option>
                    <option value="top-end">top-end</option>
                    <option value="bottom">bottom</option>
                    <option value="bottom-start">bottom-start</option>
                    <option value="bottom-end">bottom-end</option>
                    <option value="left">left</option>
                    <option value="left-start">left-start</option>
                    <option value="left-end">left-end</option>
                    <option value="right">right</option>
                    <option value="right-start">right-start</option>
                    <option value="right-end">right-end</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">offset</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="偏移距离"
                  >
                    {([4, 8, 16] as const).map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={
                          pgOffset === val
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgOffset(val)}
                      >
                        {val}px
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Popover.Arrow</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Popover.Arrow"
                    aria-checked={pgShowArrow}
                    className="docs-playground__switch"
                    onClick={() => setPgShowArrow((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认 */}
      <Card title="1. 默认" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          通过 <code>Popover.Trigger</code> 与 <code>Popover.Content</code> 组合，点击即可在触发器下方展开信息卡片。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Popover>
              <Popover.Trigger>
                <Button variant="secondary">查看权限说明</Button>
              </Popover.Trigger>
              <Popover.Content>
                <Popover.Dialog>
                  <Popover.Heading>工作空间编辑权限</Popover.Heading>
                  <p style={{ margin: 0 }}>
                    编辑者可创建与修改组件文档，发布至生产环境需经管理员审批。
                  </p>
                </Popover.Dialog>
              </Popover.Content>
            </Popover>
          </div>
        </div>
      </Card>

      {/* 2. 带指示箭头 */}
      <Card title="2. 带指示箭头" extra={<Badge>Arrow</Badge>}>
        <p className="docs-card-desc">
          在 <code>Popover.Content</code> 中加入 <code>Popover.Arrow</code>，箭头会自动随翻转后的方向指向触发器。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Popover>
              <Popover.Trigger>
                <Button variant="secondary" startIcon={<Bell size={16} />}>
                  通知摘要
                </Button>
              </Popover.Trigger>
              <Popover.Content placement="top" offset={10}>
                <Popover.Arrow />
                <Popover.Dialog>
                  <Popover.Heading>3 条未读更新</Popover.Heading>
                  <p style={{ margin: 0 }}>
                    设计 Token 已同步至最新基线，建议刷新组件预览。
                  </p>
                </Popover.Dialog>
              </Popover.Content>
            </Popover>
          </div>
        </div>
      </Card>

      {/* 3. 弹出位置 */}
      <Card title="3. 弹出位置" extra={<Badge>Placements</Badge>}>
        <p className="docs-card-desc">
          支持上、下、左、右及起止对齐共 12 种方位，靠近视口边缘时会自动翻转防止遮挡。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "top", label: "上方弹出（top）" },
                { id: "bottom", label: "下方弹出（bottom）" },
                { id: "left", label: "左侧弹出（left）" },
                { id: "right", label: "右侧弹出（right）" },
              ] as const
            ).map((item) => (
              <Popover key={item.id}>
                <Popover.Trigger>
                  <Button variant="secondary">{item.label}</Button>
                </Popover.Trigger>
                <Popover.Content placement={item.id} offset={10}>
                  <Popover.Arrow />
                  <Popover.Dialog>
                    <Popover.Heading>方位：{item.id}</Popover.Heading>
                    <p style={{ margin: 0 }}>弹出层已锚定在触发器的 {item.id} 侧。</p>
                  </Popover.Dialog>
                </Popover.Content>
              </Popover>
            ))}
          </div>
        </div>
      </Card>

      {/* 4. 内嵌表单 */}
      <Card title="4. 内嵌表单" extra={<Badge>Form</Badge>}>
        <p className="docs-card-desc">
          适合承载快捷参数调节（如画布尺寸、筛选条件），点击保存或取消即可收起。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Popover isOpen={formOpen} onOpenChange={setFormOpen}>
              <Popover.Trigger>
                <Button variant="secondary" startIcon={<Settings size={16} />}>
                  画布尺寸：{canvasW} × {canvasH}
                </Button>
              </Popover.Trigger>
              <Popover.Content placement="bottom" offset={10}>
                <Popover.Arrow />
                <Popover.Dialog style={{ width: "260px", gap: "var(--spacing-sm)" }}>
                  <Popover.Heading>自定义画布尺寸</Popover.Heading>
                  <TextField value={canvasW} onChange={setCanvasW} fullWidth>
                    <Label>宽度（px）</Label>
                    <Input />
                  </TextField>
                  <TextField value={canvasH} onChange={setCanvasH} fullWidth>
                    <Label>高度（px）</Label>
                    <Input />
                  </TextField>
                  <div
                    className="docs-row"
                    style={{ justifyContent: "flex-end", marginTop: "var(--spacing-xs)" }}
                  >
                    <Button size="sm" variant="tertiary" slot="close">
                      取消
                    </Button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => setFormOpen(false)}
                    >
                      应用
                    </Button>
                  </div>
                </Popover.Dialog>
              </Popover.Content>
            </Popover>
          </div>
        </div>
      </Card>

      {/* 5. 受控模式 */}
      <Card title="5. 受控模式" extra={<Badge>Controlled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>isOpen</code> 与 <code>onOpenChange</code> 实时同步弹出层的展开状态。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Popover isOpen={controlledOpen} onOpenChange={setControlledOpen}>
              <Popover.Trigger>
                <Button variant="primary">
                  {controlledOpen ? "点击收起弹出层" : "点击展开弹出层"}
                </Button>
              </Popover.Trigger>
              <Popover.Content placement="top" offset={10}>
                <Popover.Arrow />
                <Popover.Dialog>
                  <Popover.Heading>受控弹出层</Popover.Heading>
                  <p style={{ margin: 0 }}>当前状态由外部 state 精确控制。</p>
                </Popover.Dialog>
              </Popover.Content>
            </Popover>
            <Badge tone={controlledOpen ? "success" : "neutral"}>
              状态：{controlledOpen ? "已展开" : "已收起"}
            </Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}

function SheetShowcase() {
  const [pgPlacement, setPgPlacement] = useState<SheetPlacement>("bottom");
  const [pgBackdrop, setPgBackdrop] = useState<SheetBackdropVariant>("opaque");
  const [pgDismissable, setPgDismissable] = useState(true);
  const [pgShowHandle, setPgShowHandle] = useState(true);
  const [pgShowClose, setPgShowClose] = useState(true);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgOpen, setPgOpen] = useState(false);

  const [dirSheet, setDirSheet] = useState<SheetPlacement | null>(null);
  const [backdropSheet, setBackdropSheet] = useState<SheetBackdropVariant | null>(null);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const resetPlayground = () => {
    setPgPlacement("bottom");
    setPgBackdrop("opaque");
    setPgDismissable(true);
    setPgShowHandle(true);
    setPgShowClose(true);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Sheet 面板</h2>
          <p className="docs-section-header__desc">
            默认从视口底部滑出的圆角交互面板，内置顶部拖拽指示条（<code>Sheet.Handle</code>）与多档吸附高度（<code>snapPoints</code>），同时支持上、左、右四方向展开。
          </p>
        </div>
        <Badge tone="primary">Overlay</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <Sheet
              placement={pgPlacement}
              isOpen={pgOpen}
              onOpenChange={setPgOpen}
              isDismissable={pgDismissable}
              isKeyboardDismissDisabled={!pgDismissable}
            >
              <Sheet.Trigger>
                <Button variant="primary">打开 Sheet 面板</Button>
              </Sheet.Trigger>
              <Sheet.Backdrop variant={pgBackdrop}>
                <Sheet.Content>
                  <Sheet.Dialog>
                    {pgShowHandle && <Sheet.Handle />}
                    {pgShowClose && <Sheet.CloseTrigger />}
                    <Sheet.Header>
                      <Sheet.Heading>分享与导出面板</Sheet.Heading>
                    </Sheet.Header>
                    <Sheet.Body>
                      <p>
                        点击顶部拖拽条可在多档高度间切换；点击遮罩空白处或按 ESC 键可关闭面板。
                      </p>
                      <p>
                        当前方向：<code>{pgPlacement}</code> · 遮罩：<code>{pgBackdrop}</code>
                      </p>
                    </Sheet.Body>
                    <Sheet.Footer>
                      <Sheet.Close>
                        <Button variant="tertiary">取消</Button>
                      </Sheet.Close>
                      <Button variant="primary" onClick={() => setPgOpen(false)}>
                        确认导出
                      </Button>
                    </Sheet.Footer>
                  </Sheet.Dialog>
                </Sheet.Content>
              </Sheet.Backdrop>
            </Sheet>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">placement</span>
                  <select
                    aria-label="选择弹出方向"
                    className="docs-playground__select"
                    value={pgPlacement}
                    onChange={(e) => setPgPlacement(e.target.value as SheetPlacement)}
                  >
                    <option value="bottom">bottom (底部)</option>
                    <option value="top">top (顶部)</option>
                    <option value="left">left (左侧)</option>
                    <option value="right">right (右侧)</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">backdrop</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="遮罩样式"
                  >
                    {(["opaque", "blur", "transparent"] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        className={
                          pgBackdrop === b
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgBackdrop(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDismissable</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDismissable"
                    aria-checked={pgDismissable}
                    className="docs-playground__switch"
                    onClick={() => setPgDismissable((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Sheet.Handle</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Sheet.Handle"
                    aria-checked={pgShowHandle}
                    className="docs-playground__switch"
                    onClick={() => setPgShowHandle((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">CloseTrigger</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 CloseTrigger"
                    aria-checked={pgShowClose}
                    className="docs-playground__switch"
                    onClick={() => setPgShowClose((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认（底部滑出） */}
      <Card title="1. 默认（底部滑出）" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认从屏幕底部滑出，顶部带圆角与 <code>Sheet.Handle</code> 指示条，适合移动端操作与快捷展示。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Sheet>
              <Sheet.Trigger>
                <Button variant="secondary">展开底部面板</Button>
              </Sheet.Trigger>
              <Sheet.Backdrop>
                <Sheet.Content>
                  <Sheet.Dialog>
                    <Sheet.Handle />
                    <Sheet.CloseTrigger />
                    <Sheet.Header>
                      <Sheet.Heading>组件库发布清单</Sheet.Heading>
                    </Sheet.Header>
                    <Sheet.Body>
                      <p>
                        所有核心导航与浮层组件均已完成无障碍 ARIA 标注、键盘交互及全仓 TypeScript 严格校验。
                      </p>
                    </Sheet.Body>
                    <Sheet.Footer>
                      <Sheet.Close>
                        <Button variant="tertiary">关闭</Button>
                      </Sheet.Close>
                      <Sheet.Close>
                        <Button variant="primary">确认</Button>
                      </Sheet.Close>
                    </Sheet.Footer>
                  </Sheet.Dialog>
                </Sheet.Content>
              </Sheet.Backdrop>
            </Sheet>
          </div>
        </div>
      </Card>

      {/* 2. 弹出方向 */}
      <Card title="2. 弹出方向" extra={<Badge>4 Placements</Badge>}>
        <p className="docs-card-desc">
          在根组件 <code>Sheet</code> 上设置 <code>placement</code> 即可从下、上、左、右四个边缘展开。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "bottom", label: "底部滑出（bottom）" },
                { id: "top", label: "顶部滑出（top）" },
                { id: "left", label: "左侧滑出（left）" },
                { id: "right", label: "右侧滑出（right）" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="secondary"
                onClick={() => setDirSheet(item.id)}
              >
                {item.label}
              </Button>
            ))}

            <Sheet
              placement={dirSheet ?? "bottom"}
              isOpen={dirSheet !== null}
              onOpenChange={(open) => {
                if (!open) setDirSheet(null);
              }}
            >
              {dirSheet && (
                <Sheet.Backdrop variant="blur">
                  <Sheet.Content>
                    <Sheet.Dialog>
                      {(dirSheet === "bottom" || dirSheet === "top") && <Sheet.Handle />}
                      <Sheet.CloseTrigger />
                      <Sheet.Header>
                        <Sheet.Heading>弹出方向：{dirSheet}</Sheet.Heading>
                      </Sheet.Header>
                      <Sheet.Body>
                        <p>Sheet 支持多边缘自适应展开，并保留顶部圆角与平滑滑入动效。</p>
                      </Sheet.Body>
                      <Sheet.Footer>
                        <Sheet.Close>
                          <Button variant="tertiary">关闭</Button>
                        </Sheet.Close>
                      </Sheet.Footer>
                    </Sheet.Dialog>
                  </Sheet.Content>
                </Sheet.Backdrop>
              )}
            </Sheet>
          </div>
        </div>
      </Card>

      {/* 3. 多档吸附高度 */}
      <Card title="3. 多档吸附高度" extra={<Badge>Snap Points</Badge>}>
        <p className="docs-card-desc">
          配置 <code>snapPoints=&#123;[&quot;240px&quot;, &quot;60vh&quot;]&#125;</code> 后，点击顶部的 <code>Sheet.Handle</code> 指示条可在紧凑态与展开态间平滑切换。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Sheet placement="bottom" snapPoints={["240px", "60vh"]}>
              <Sheet.Trigger>
                <Button variant="secondary">打开可切换高度的面板</Button>
              </Sheet.Trigger>
              <Sheet.Backdrop variant="blur">
                <Sheet.Content>
                  <Sheet.Dialog>
                    <Sheet.Handle />
                    <Sheet.CloseTrigger />
                    <Sheet.Header>
                      <Sheet.Heading>多档吸附高度示例</Sheet.Heading>
                    </Sheet.Header>
                    <Sheet.Body>
                      <p>点击上方灰色药丸指示条（Sheet.Handle），可在 36vh 与 76vh 之间平滑切换高度。</p>
                      <p>
                        适用于地图详情卡片、评论列表抽屉、预览面板等需要兼顾轻量预览与完整浏览的场景。
                      </p>
                    </Sheet.Body>
                    <Sheet.Footer>
                      <Sheet.Close>
                        <Button variant="tertiary">关闭</Button>
                      </Sheet.Close>
                    </Sheet.Footer>
                  </Sheet.Dialog>
                </Sheet.Content>
              </Sheet.Backdrop>
            </Sheet>
          </div>
        </div>
      </Card>

      {/* 4. 遮罩样式 */}
      <Card title="4. 遮罩样式" extra={<Badge>Backdrop</Badge>}>
        <p className="docs-card-desc">
          支持 <code>opaque</code>、<code>blur</code> 与 <code>transparent</code> 三种遮罩视觉效果。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "opaque", label: "Opaque 暗色遮罩" },
                { id: "blur", label: "Blur 毛玻璃遮罩" },
                { id: "transparent", label: "Transparent 透明遮罩" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                variant="secondary"
                onClick={() => setBackdropSheet(item.id)}
              >
                {item.label}
              </Button>
            ))}

            <Sheet
              isOpen={backdropSheet !== null}
              onOpenChange={(open) => {
                if (!open) setBackdropSheet(null);
              }}
            >
              {backdropSheet && (
                <Sheet.Backdrop variant={backdropSheet}>
                  <Sheet.Content>
                    <Sheet.Dialog>
                      <Sheet.Handle />
                      <Sheet.CloseTrigger />
                      <Sheet.Header>
                        <Sheet.Heading>遮罩风格：{backdropSheet}</Sheet.Heading>
                      </Sheet.Header>
                      <Sheet.Body>
                        <p>可根据页面背景复杂度选择合适的遮罩对比度。</p>
                      </Sheet.Body>
                      <Sheet.Footer>
                        <Sheet.Close>
                          <Button variant="tertiary">关闭</Button>
                        </Sheet.Close>
                      </Sheet.Footer>
                    </Sheet.Dialog>
                  </Sheet.Content>
                </Sheet.Backdrop>
              )}
            </Sheet>
          </div>
        </div>
      </Card>

      {/* 5. 快捷操作面板 */}
      <Card title="5. 快捷操作面板" extra={<Badge>Action Sheet</Badge>}>
        <p className="docs-card-desc">
          结合 <code>Sheet.Close</code> 实现底部快捷操作菜单，选择任意操作后自动收起并反馈结果。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Sheet placement="bottom">
              <Sheet.Trigger>
                <Button variant="primary">选择导出格式</Button>
              </Sheet.Trigger>
              <Sheet.Backdrop variant="blur">
                <Sheet.Content>
                  <Sheet.Dialog>
                    <Sheet.Handle />
                    <Sheet.Header>
                      <Sheet.Heading>选择设计资产导出格式</Sheet.Heading>
                    </Sheet.Header>
                    <Sheet.Body>
                      <div className="docs-stack" style={{ gap: "var(--spacing-xs)" }}>
                        {[
                          { label: "导出为 CSS Variables (.css)", icon: <Download size={16} /> },
                          { label: "导出为 Design Tokens (.json)", icon: <Copy size={16} /> },
                          { label: "同步至 Figma 变量库", icon: <Upload size={16} /> },
                        ].map((act) => (
                          <Sheet.Close key={act.label}>
                            <Button
                              variant="ghost"
                              fullWidth
                              startIcon={act.icon}
                              style={{ justifyContent: "flex-start" }}
                              onClick={() => setSelectedAction(act.label)}
                            >
                              {act.label}
                            </Button>
                          </Sheet.Close>
                        ))}
                      </div>
                    </Sheet.Body>
                    <Sheet.Footer>
                      <Sheet.Close>
                        <Button variant="tertiary">取消</Button>
                      </Sheet.Close>
                    </Sheet.Footer>
                  </Sheet.Dialog>
                </Sheet.Content>
              </Sheet.Backdrop>
            </Sheet>

            {selectedAction && (
              <p className="docs-card-desc" style={{ margin: 0 }}>
                已选择：<code>{selectedAction}</code>
              </p>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

function ToastShowcase() {
  const [pgVariant, setPgVariant] = useState<ToastVariant>("success");
  const [pgPlacement, setPgPlacement] = useState<ToastPlacement>("bottom-end");
  const [pgShowDesc, setPgShowDesc] = useState(true);
  const [pgShowAction, setPgShowAction] = useState(false);
  const [pgClosable, setPgClosable] = useState(true);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const resetPlayground = () => {
    setPgVariant("success");
    setPgPlacement("bottom-end");
    setPgShowDesc(true);
    setPgShowAction(false);
    setPgClosable(true);
    toast.dismiss();
  };

  const variantCopy: Record<ToastVariant, { title: string; desc: string }> = {
    default: {
      title: "已复制到剪贴板",
      desc: "当前组件示例代码已写入系统剪贴板。",
    },
    accent: {
      title: "检测到新版本 v1.4",
      desc: "包含多项性能优化与无障碍体验增强。",
    },
    success: {
      title: "保存成功",
      desc: "工作空间配置变更已同步至全部环境。",
    },
    warning: {
      title: "存储配额即将耗尽",
      desc: "当前已使用 92% 空间，请及时清理历史构建产物。",
    },
    danger: {
      title: "发布失败",
      desc: "无法连接到远程构建节点，请检查网络或稍后重试。",
    },
  };

  const triggerPlaygroundToast = () => {
    const copy = variantCopy[pgVariant];
    toast(copy.title, {
      variant: pgVariant,
      description: pgShowDesc ? copy.desc : undefined,
      isClosable: pgClosable,
      action: pgShowAction
        ? {
            label: "撤销",
            onClick: () => toast.accent("已撤销刚才的操作"),
          }
        : undefined,
    });
  };

  return (
    <div className="docs-stack">
      <Toast.Provider placement={pgPlacement} />

      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Toast 轻提示</h2>
          <p className="docs-section-header__desc">
            非阻断式全局反馈消息，通过 <code>Toast.Provider</code> 与函数式 <code>toast()</code> API 触发，支持 5 种语义色、6 个视口方位、异步 Promise 与悬停暂停倒计时。
          </p>
        </div>
        <Badge tone="primary">Overlay</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <div className="docs-row" style={{ justifyContent: "center" }}>
              <Button variant="primary" onClick={triggerPlaygroundToast}>
                触发轻提示
              </Button>
              <Button variant="tertiary" onClick={() => toast.dismiss()}>
                清除全部
              </Button>
            </div>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">variant</span>
                  <select
                    aria-label="选择语义变体"
                    className="docs-playground__select"
                    value={pgVariant}
                    onChange={(e) => setPgVariant(e.target.value as ToastVariant)}
                  >
                    <option value="default">default</option>
                    <option value="accent">accent</option>
                    <option value="success">success</option>
                    <option value="warning">warning</option>
                    <option value="danger">danger</option>
                  </select>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">placement</span>
                  <select
                    aria-label="选择展示位置"
                    className="docs-playground__select"
                    value={pgPlacement}
                    onChange={(e) => setPgPlacement(e.target.value as ToastPlacement)}
                  >
                    <option value="top-start">top-start (左上)</option>
                    <option value="top">top (顶部居中)</option>
                    <option value="top-end">top-end (右上)</option>
                    <option value="bottom-start">bottom-start (左下)</option>
                    <option value="bottom">bottom (底部居中)</option>
                    <option value="bottom-end">bottom-end (右下)</option>
                  </select>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">description</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 description"
                    aria-checked={pgShowDesc}
                    className="docs-playground__switch"
                    onClick={() => setPgShowDesc((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">action</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 action"
                    aria-checked={pgShowAction}
                    className="docs-playground__switch"
                    onClick={() => setPgShowAction((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isClosable</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isClosable"
                    aria-checked={pgClosable}
                    className="docs-playground__switch"
                    onClick={() => setPgClosable((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 语义变体 */}
      <Card title="1. 语义变体" extra={<Badge>5 Variants</Badge>}>
        <p className="docs-card-desc">
          提供 <code>toast()</code>、<code>toast.accent()</code>、<code>toast.success()</code>、<code>toast.warning()</code> 与 <code>toast.danger()</code> 快捷调用方法。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button
              variant="secondary"
              onClick={() =>
                toast("默认提示", { description: "这是一条常规状态通知。" })
              }
            >
              Default 默认
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.accent("系统更新可用", { description: "点击右上角刷新以应用最新构建。" })
              }
            >
              Accent 强调
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.success("发布成功", { description: "线上节点已全部切换至最新镜像。" })
              }
            >
              Success 成功
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.warning("注意配额限制", { description: "当前并发任务数接近上限。" })
              }
            >
              Warning 警告
            </Button>
            <Button
              variant="danger-light"
              onClick={() =>
                toast.danger("操作失败", { description: "权限校验未通过，请联系管理员。" })
              }
            >
              Danger 危险
            </Button>
          </div>
        </div>
      </Card>

      {/* 2. 带操作按钮 */}
      <Card title="2. 带操作按钮" extra={<Badge>Action</Badge>}>
        <p className="docs-card-desc">
          通过 <code>action</code> 附加快捷操作（如「撤销」「查看」），鼠标悬停在轻提示上会自动暂停消失倒计时。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button
              variant="secondary"
              onClick={() =>
                toast("已归档 3 个任务", {
                  description: "可在已归档列表中随时恢复。",
                  action: {
                    label: "撤销",
                    onClick: () => toast.success("已恢复 3 个任务"),
                  },
                })
              }
            >
              触发带撤销按钮的提示
            </Button>
          </div>
        </div>
      </Card>

      {/* 3. 异步 Promise 状态 */}
      <Card title="3. 异步 Promise 状态" extra={<Badge>Promise</Badge>}>
        <p className="docs-card-desc">
          使用 <code>toast.promise()</code> 自动托管异步任务的加载中、成功与失败状态流转。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button
              variant="secondary"
              onClick={() => {
                const task = new Promise<string>((resolve) =>
                  window.setTimeout(() => resolve("v1.4.0"), 1200),
                );
                void toast.promise(task, {
                  loading: "正在构建并发布组件库...",
                  success: (ver) => `发布完成（${ver}）`,
                  error: "发布失败，请检查日志",
                });
              }}
            >
              模拟异步成功
            </Button>

            <Button
              variant="danger-light"
              onClick={() => {
                const task = new Promise<void>((_, reject) =>
                  window.setTimeout(() => reject(new Error("timeout")), 1200),
                );
                void toast
                  .promise(task, {
                    loading: "正在同步远程配置...",
                    success: "同步成功",
                    error: "同步超时，请稍后重试",
                  })
                  .catch(() => {});
              }}
            >
              模拟异步失败
            </Button>
          </div>
        </div>
      </Card>

      {/* 4. 停留时间与常驻提示 */}
      <Card title="4. 停留时间与常驻提示" extra={<Badge>Timeout</Badge>}>
        <p className="docs-card-desc">
          通过 <code>timeout</code> 控制自动消失毫秒数；设为 <code>0</code> 时保持常驻直到用户手动关闭。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Button
              variant="secondary"
              onClick={() => toast.success("快速提示（1.5 秒后消失）", { timeout: 1500 })}
            >
              1.5 秒短时提示
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.warning("常驻提示", {
                  description: "该提示不会自动消失，请点击右侧关闭图标手动关闭。",
                  timeout: 0,
                })
              }
            >
              常驻不自动消失（timeout: 0）
            </Button>
          </div>
        </div>
      </Card>

      {/* 5. 静态复合结构预览 */}
      <Card title="5. 复合结构预览" extra={<Badge>Anatomy</Badge>}>
        <p className="docs-card-desc">
          也可直接使用 <code>Toast</code>、<code>Toast.Indicator</code>、<code>Toast.Content</code> 等子组件静态组合自定义通知卡片。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "360px", maxWidth: "100%" }}>
            <Toast variant="success">
              <Toast.Indicator variant="success" />
              <Toast.Content>
                <Toast.Title>构建已完成</Toast.Title>
                <Toast.Description>dist/index.js 与样式产物均校验通过。</Toast.Description>
              </Toast.Content>
              <Toast.ActionButton onClick={() => toast.accent("正在打开构建报告...")}>
                查看
              </Toast.ActionButton>
              <Toast.CloseButton onClick={() => {}} />
            </Toast>
          </div>
        </div>
      </Card>
    </div>
  );
}

function TooltipShowcase() {
  const [pgPlacement, setPgPlacement] = useState<TooltipPlacement>("top");
  const [pgOffset, setPgOffset] = useState<4 | 8 | 14>(8);
  const [pgDelay, setPgDelay] = useState<0 | 250 | 600>(250);
  const [pgShowArrow, setPgShowArrow] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const [controlledOpen, setControlledOpen] = useState(false);

  const resetPlayground = () => {
    setPgPlacement("top");
    setPgOffset(8);
    setPgDelay(250);
    setPgShowArrow(true);
    setPgDisabled(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Tooltip 工具提示</h2>
          <p className="docs-section-header__desc">
            悬停或键盘聚焦于目标元素时浮出的简短说明提示（<code>role=&quot;tooltip&quot;</code>），支持 12 个方位自动避障、延迟控制与指向箭头。
          </p>
        </div>
        <Badge tone="primary">Overlay</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <Tooltip delay={pgDelay} isDisabled={pgDisabled}>
              <Tooltip.Trigger>
                <Button variant="primary">悬停或聚焦查看提示</Button>
              </Tooltip.Trigger>
              <Tooltip.Content
                placement={pgPlacement}
                offset={pgOffset}
                showArrow={pgShowArrow}
              >
                <p>
                  方位：{pgPlacement} · 延迟 {pgDelay}ms
                </p>
              </Tooltip.Content>
            </Tooltip>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">placement</span>
                  <select
                    aria-label="选择弹出方位"
                    className="docs-playground__select"
                    value={pgPlacement}
                    onChange={(e) => setPgPlacement(e.target.value as TooltipPlacement)}
                  >
                    <option value="top">top</option>
                    <option value="top-start">top-start</option>
                    <option value="top-end">top-end</option>
                    <option value="bottom">bottom</option>
                    <option value="bottom-start">bottom-start</option>
                    <option value="bottom-end">bottom-end</option>
                    <option value="left">left</option>
                    <option value="left-start">left-start</option>
                    <option value="left-end">left-end</option>
                    <option value="right">right</option>
                    <option value="right-start">right-start</option>
                    <option value="right-end">right-end</option>
                  </select>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">offset</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="偏移距离"
                  >
                    {([4, 8, 14] as const).map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={
                          pgOffset === val
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgOffset(val)}
                      >
                        {val}px
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">delay</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="延迟时间"
                  >
                    {([0, 250, 600] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        className={
                          pgDelay === d
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgDelay(d)}
                      >
                        {d}ms
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">showArrow</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 showArrow"
                    aria-checked={pgShowArrow}
                    className="docs-playground__switch"
                    onClick={() => setPgShowArrow((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认与箭头 */}
      <Card title="1. 默认与箭头" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          默认悬停 250ms 后在元素上方浮现，可通过 <code>showArrow</code> 或子组件 <code>Tooltip.Arrow</code> 显示指向箭头。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Tooltip>
              <Tooltip.Trigger>
                <Button variant="secondary">无箭头提示</Button>
              </Tooltip.Trigger>
              <Tooltip.Content>
                <p>简洁无箭头工具提示</p>
              </Tooltip.Content>
            </Tooltip>

            <Tooltip>
              <Tooltip.Trigger>
                <Button variant="secondary">带箭头提示</Button>
              </Tooltip.Trigger>
              <Tooltip.Content showArrow>
                <p>带指向箭头的工具提示</p>
              </Tooltip.Content>
            </Tooltip>
          </div>
        </div>
      </Card>

      {/* 2. 弹出方位 */}
      <Card title="2. 弹出方位" extra={<Badge>Placements</Badge>}>
        <p className="docs-card-desc">
          支持上、下、左、右及起止对齐共 12 种方位，并内置视口边界自动翻转。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(
              [
                { id: "top", label: "上方提示（top）" },
                { id: "bottom", label: "下方提示（bottom）" },
                { id: "left", label: "左侧提示（left）" },
                { id: "right", label: "右侧提示（right）" },
              ] as const
            ).map((item) => (
              <Tooltip key={item.id} delay={100}>
                <Tooltip.Trigger>
                  <Button variant="secondary">{item.label}</Button>
                </Tooltip.Trigger>
                <Tooltip.Content placement={item.id} showArrow>
                  <p>当前方位：{item.id}</p>
                </Tooltip.Content>
              </Tooltip>
            ))}
          </div>
        </div>
      </Card>

      {/* 3. 自定义延迟 */}
      <Card title="3. 自定义延迟" extra={<Badge>Delay</Badge>}>
        <p className="docs-card-desc">
          通过 <code>delay</code> 与 <code>closeDelay</code> 控制显隐响应速度，键盘聚焦时始终立即显示以保障无障碍体验。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Tooltip delay={0} closeDelay={0}>
              <Tooltip.Trigger>
                <Button variant="secondary">即时弹出（delay: 0）</Button>
              </Tooltip.Trigger>
              <Tooltip.Content showArrow>
                <p>悬停后立即弹出，无延迟</p>
              </Tooltip.Content>
            </Tooltip>

            <Tooltip delay={600} closeDelay={200}>
              <Tooltip.Trigger>
                <Button variant="secondary">慢速弹出（delay: 600ms）</Button>
              </Tooltip.Trigger>
              <Tooltip.Content showArrow>
                <p>悬停 600ms 后弹出，避免误触干扰</p>
              </Tooltip.Content>
            </Tooltip>
          </div>
        </div>
      </Card>

      {/* 4. 图标按钮提示 */}
      <Card title="4. 图标按钮提示" extra={<Badge>Icon Actions</Badge>}>
        <p className="docs-card-desc">
          纯图标工具栏按钮务必搭配 <code>Tooltip</code> 解释操作语义与快捷键。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ justifyContent: "center" }}>
            <Tooltip delay={150}>
              <Tooltip.Trigger>
                <Button variant="tertiary" iconOnly aria-label="编辑">
                  <Pencil size={16} aria-hidden="true" />
                </Button>
              </Tooltip.Trigger>
              <Tooltip.Content showArrow>
                <p>编辑（E）</p>
              </Tooltip.Content>
            </Tooltip>

            <Tooltip delay={150}>
              <Tooltip.Trigger>
                <Button variant="tertiary" iconOnly aria-label="复制">
                  <Copy size={16} aria-hidden="true" />
                </Button>
              </Tooltip.Trigger>
              <Tooltip.Content showArrow>
                <p>复制链接（⌘C）</p>
              </Tooltip.Content>
            </Tooltip>

            <Tooltip delay={150}>
              <Tooltip.Trigger>
                <Button variant="danger-light" iconOnly aria-label="删除">
                  <Trash2 size={16} aria-hidden="true" />
                </Button>
              </Tooltip.Trigger>
              <Tooltip.Content showArrow>
                <p>删除项目（⌫）</p>
              </Tooltip.Content>
            </Tooltip>
          </div>
        </div>
      </Card>

      {/* 5. 禁用与受控模式 */}
      <Card title="5. 禁用与受控模式" extra={<Badge>Controlled</Badge>}>
        <p className="docs-card-desc">
          设置 <code>isDisabled</code> 可屏蔽提示弹出；也可通过 <code>isOpen</code> 从外部显式控制提示显示。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Tooltip isDisabled>
              <Tooltip.Trigger>
                <Button variant="secondary">已禁用提示（悬停无反应）</Button>
              </Tooltip.Trigger>
              <Tooltip.Content showArrow>
                <p>不会显示</p>
              </Tooltip.Content>
            </Tooltip>

            <Tooltip isOpen={controlledOpen} onOpenChange={setControlledOpen}>
              <Tooltip.Trigger>
                <Button
                  variant="primary"
                  onClick={() => setControlledOpen((prev) => !prev)}
                >
                  {controlledOpen ? "点击隐藏受控提示" : "点击常显受控提示"}
                </Button>
              </Tooltip.Trigger>
              <Tooltip.Content placement="bottom" showArrow>
                <p>受控常显提示（再次点击按钮关闭）</p>
              </Tooltip.Content>
            </Tooltip>
          </div>
        </div>
      </Card>
    </div>
  );
}

function DropdownShowcase() {
  const [pgPlacement, setPgPlacement] = useState<DropdownPlacement>("bottom-start");
  const [pgShowDesc, setPgShowDesc] = useState(true);
  const [pgShowShortcut, setPgShowShortcut] = useState(true);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const [singleSelected, setSingleSelected] = useState<Set<DropdownKey>>(
    () => new Set(["updated"]),
  );
  const [multiSelected, setMultiSelected] = useState<Set<DropdownKey>>(
    () => new Set(["status", "owner"]),
  );

  const resetPlayground = () => {
    setPgPlacement("bottom-start");
    setPgShowDesc(true);
    setPgShowShortcut(true);
    setLastAction(null);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Dropdown 下拉菜单</h2>
          <p className="docs-section-header__desc">
            点击触发器展开的浮动操作或选择菜单，支持分组标题、图标与快捷键提示、危险操作项以及单选/多选模式。
          </p>
        </div>
        <Badge tone="primary">Collection</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <div className="docs-demo-stage__center-stack">
              <Dropdown onAction={(key) => setLastAction(String(key))}>
                <Dropdown.Trigger>
                  <Button variant="secondary" endIcon={<ChevronDown size={16} />}>
                    操作菜单
                  </Button>
                </Dropdown.Trigger>
                <Dropdown.Popover placement={pgPlacement}>
                  <Dropdown.Menu aria-label="快捷操作">
                    <Dropdown.Section title="常用操作">
                      <Dropdown.Item
                        id="new"
                        startContent={<Plus size={16} aria-hidden="true" />}
                        description={pgShowDesc ? "创建新的组件文档页面" : undefined}
                        shortcut={pgShowShortcut ? "⌘N" : undefined}
                      >
                        新建文件
                      </Dropdown.Item>
                      <Dropdown.Item
                        id="edit"
                        startContent={<Pencil size={16} aria-hidden="true" />}
                        description={pgShowDesc ? "修改标题与可见范围" : undefined}
                        shortcut={pgShowShortcut ? "⌘E" : undefined}
                      >
                        编辑属性
                      </Dropdown.Item>
                      <Dropdown.Item
                        id="copy"
                        startContent={<Copy size={16} aria-hidden="true" />}
                        shortcut={pgShowShortcut ? "⌘C" : undefined}
                      >
                        复制链接
                      </Dropdown.Item>
                    </Dropdown.Section>
                    <Dropdown.Section title="危险区">
                      <Dropdown.Item
                        id="delete"
                        variant="danger"
                        startContent={<Trash2 size={16} aria-hidden="true" />}
                        shortcut={pgShowShortcut ? "⌘⌫" : undefined}
                      >
                        删除文件
                      </Dropdown.Item>
                    </Dropdown.Section>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
              {lastAction && (
                <span className="docs-card-desc" style={{ margin: 0 }}>
                  最近触发：<code>{lastAction}</code>
                </span>
              )}
            </div>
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
                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">placement</span>
                  <select
                    aria-label="选择弹出方位"
                    className="docs-playground__select"
                    value={pgPlacement}
                    onChange={(e) => setPgPlacement(e.target.value as DropdownPlacement)}
                  >
                    <option value="bottom-start">bottom-start</option>
                    <option value="bottom">bottom</option>
                    <option value="bottom-end">bottom-end</option>
                    <option value="top-start">top-start</option>
                    <option value="top">top</option>
                    <option value="top-end">top-end</option>
                  </select>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">description</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 description"
                    aria-checked={pgShowDesc}
                    className="docs-playground__switch"
                    onClick={() => setPgShowDesc((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">shortcut</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 shortcut"
                    aria-checked={pgShowShortcut}
                    className="docs-playground__switch"
                    onClick={() => setPgShowShortcut((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认操作菜单 */}
      <Card title="1. 默认操作菜单" extra={<Badge>Default</Badge>}>
        <p className="docs-card-desc">
          用于收敛列表项或工具栏的次级操作，支持键盘上下方向键与 <code>ESC</code> 快捷关闭。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Dropdown>
              <Dropdown.Trigger>
                <Button variant="secondary" endIcon={<ChevronDown size={16} />}>
                  更多操作
                </Button>
              </Dropdown.Trigger>
              <Dropdown.Popover>
                <Dropdown.Menu aria-label="更多操作">
                  <Dropdown.Item id="view" startContent={<Eye size={16} />}>
                    查看详情
                  </Dropdown.Item>
                  <Dropdown.Item id="download" startContent={<Download size={16} />}>
                    导出 JSON
                  </Dropdown.Item>
                  <Dropdown.Separator />
                  <Dropdown.Item
                    id="remove"
                    variant="danger"
                    startContent={<Trash2 size={16} />}
                  >
                    移入回收站
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </div>
        </div>
      </Card>

      {/* 2. 单选与多选菜单 */}
      <Card title="2. 单选与多选菜单" extra={<Badge>Selection</Badge>}>
        <p className="docs-card-desc">
          设置 <code>selectionMode=&quot;single&quot;</code> 或 <code>&quot;multiple&quot;</code> 时自动显示勾选指示器，多选模式默认保持菜单展开方便连续勾选。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Dropdown
              selectionMode="single"
              selectedKeys={singleSelected}
              onSelectionChange={setSingleSelected}
            >
              <Dropdown.Trigger>
                <Button variant="secondary" endIcon={<ChevronDown size={16} />}>
                  排序方式：{Array.from(singleSelected)[0] ?? "无"}
                </Button>
              </Dropdown.Trigger>
              <Dropdown.Popover>
                <Dropdown.Menu aria-label="排序方式">
                  <Dropdown.Item id="updated">按更新时间</Dropdown.Item>
                  <Dropdown.Item id="created">按创建时间</Dropdown.Item>
                  <Dropdown.Item id="name">按名称排序</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>

            <Dropdown
              selectionMode="multiple"
              selectedKeys={multiSelected}
              onSelectionChange={setMultiSelected}
            >
              <Dropdown.Trigger>
                <Button variant="secondary" endIcon={<ChevronDown size={16} />}>
                  显示列（已选 {multiSelected.size} 项）
                </Button>
              </Dropdown.Trigger>
              <Dropdown.Popover>
                <Dropdown.Menu aria-label="显示列">
                  <Dropdown.Item id="status">状态</Dropdown.Item>
                  <Dropdown.Item id="owner">负责人</Dropdown.Item>
                  <Dropdown.Item id="priority">优先级</Dropdown.Item>
                  <Dropdown.Item id="updatedAt">更新时间</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </div>
        </div>
      </Card>

      {/* 3. 分组与禁用项 */}
      <Card title="3. 分组与禁用项" extra={<Badge>Sections &amp; Disabled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>Dropdown.Section</code> 分组展示相关操作，并通过 <code>disabledKeys</code> 禁用无权限菜单项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Dropdown disabledKeys={["transfer"]}>
              <Dropdown.Trigger>
                <Button variant="secondary" startIcon={<Ellipsis size={16} />}>
                  项目设置
                </Button>
              </Dropdown.Trigger>
              <Dropdown.Popover>
                <Dropdown.Menu aria-label="项目设置">
                  <Dropdown.Section title="协作">
                    <Dropdown.Item id="invite" startContent={<User size={16} />}>
                      邀请成员
                    </Dropdown.Item>
                    <Dropdown.Item id="pin" startContent={<Pin size={16} />}>
                      置顶工作空间
                    </Dropdown.Item>
                  </Dropdown.Section>
                  <Dropdown.Section title="管理">
                    <Dropdown.Item id="transfer" startContent={<Lock size={16} />}>
                      移交所有权（仅所有者）
                    </Dropdown.Item>
                  </Dropdown.Section>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ListBoxShowcase() {
  const [pgMode, setPgMode] = useState<ListBoxSelectionMode>("single");
  const [pgShowDesc, setPgShowDesc] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgSelected, setPgSelected] = useState<Set<ListBoxKey>>(
    () => new Set(["react"]),
  );

  const [multiKeys, setMultiKeys] = useState<Set<ListBoxKey>>(
    () => new Set(["design", "frontend"]),
  );

  const resetPlayground = () => {
    setPgMode("single");
    setPgShowDesc(true);
    setPgDisabled(false);
    setPgSelected(new Set(["react"]));
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ListBox 列表选择框</h2>
          <p className="docs-section-header__desc">
            用于直接展示和选择集合选项的列表容器（<code>role=&quot;listbox&quot;</code>），支持单选、多选、分组、图标描述与键盘方向键导航。
          </p>
        </div>
        <Badge tone="primary">Collection</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <div style={{ width: "280px", maxWidth: "100%" }}>
              <ListBox
                aria-label="前端技术栈"
                selectionMode={pgMode}
                selectedKeys={pgSelected}
                onSelectionChange={setPgSelected}
                isDisabled={pgDisabled}
              >
                <ListBox.Section title="核心框架">
                  <ListBox.Item
                    id="react"
                    description={pgShowDesc ? "用于构建用户界面的声明式库" : undefined}
                  >
                    React 19
                  </ListBox.Item>
                  <ListBox.Item
                    id="ts"
                    description={pgShowDesc ? "带静态类型检查的 JavaScript 超集" : undefined}
                  >
                    TypeScript
                  </ListBox.Item>
                  <ListBox.Item
                    id="vite"
                    description={pgShowDesc ? "极速下一代前端构建工具" : undefined}
                  >
                    Vite
                  </ListBox.Item>
                </ListBox.Section>
              </ListBox>
            </div>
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
                  <span className="docs-playground__prop-label">selectionMode</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="选择模式"
                  >
                    {(["none", "single", "multiple"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={
                          pgMode === m
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgMode(m)}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">description</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 description"
                    aria-checked={pgShowDesc}
                    className="docs-playground__switch"
                    onClick={() => setPgShowDesc((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 单选列表 */}
      <Card title="1. 单选列表" extra={<Badge>Single</Badge>}>
        <p className="docs-card-desc">
          默认 <code>selectionMode=&quot;single&quot;</code>，选中项高亮并显示右侧勾选图标。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "280px", maxWidth: "100%" }}>
            <ListBox
              aria-label="通知频率"
              selectionMode="single"
              disallowEmptySelection
              defaultSelectedKeys={["realtime"]}
            >
              <ListBox.Item id="realtime" startContent={<Bell size={16} />}>
                实时推送
              </ListBox.Item>
              <ListBox.Item id="daily" startContent={<Clock size={16} />}>
                每日摘要
              </ListBox.Item>
              <ListBox.Item id="mute" startContent={<VolumeX size={16} />}>
                全部静音
              </ListBox.Item>
            </ListBox>
          </div>
        </div>
      </Card>

      {/* 2. 多选列表 */}
      <Card title="2. 多选列表" extra={<Badge>Multiple</Badge>}>
        <p className="docs-card-desc">
          设置 <code>selectionMode=&quot;multiple&quot;</code> 支持同时选择多项并实时回传选中集合。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack" style={{ width: "280px", maxWidth: "100%" }}>
            <ListBox
              aria-label="团队职能"
              selectionMode="multiple"
              selectedKeys={multiKeys}
              onSelectionChange={setMultiKeys}
            >
              <ListBox.Item id="design">产品设计</ListBox.Item>
              <ListBox.Item id="frontend">前端工程</ListBox.Item>
              <ListBox.Item id="backend">后端服务</ListBox.Item>
              <ListBox.Item id="qa">质量保障</ListBox.Item>
            </ListBox>
            <p className="docs-card-desc" style={{ margin: 0 }}>
              已选择：
              <code>
                {multiKeys.size > 0 ? Array.from(multiKeys).join(", ") : "无"}
              </code>
            </p>
          </div>
        </div>
      </Card>

      {/* 3. 分组与禁用项 */}
      <Card title="3. 分组与禁用项" extra={<Badge>Sections</Badge>}>
        <p className="docs-card-desc">
          使用 <code>ListBox.Section</code> 组织多组选项，支持 <code>disabledKeys</code> 禁用单项及 <code>variant=&quot;danger&quot;</code> 危险选项。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "280px", maxWidth: "100%" }}>
            <ListBox
              aria-label="环境操作"
              selectionMode="none"
              disabledKeys={["prod-reset"]}
            >
              <ListBox.Section title="常用操作">
                <ListBox.Item
                  id="sync"
                  startContent={<RefreshCw size={16} />}
                  description="拉取最新远程分支配置"
                >
                  同步配置
                </ListBox.Item>
                <ListBox.Item
                  id="settings"
                  startContent={<Settings size={16} />}
                >
                  环境变量
                </ListBox.Item>
              </ListBox.Section>
              <ListBox.Section title="高风险操作">
                <ListBox.Item
                  id="prod-reset"
                  startContent={<Lock size={16} />}
                >
                  重置生产数据库（已禁用）
                </ListBox.Item>
                <ListBox.Item
                  id="delete-env"
                  variant="danger"
                  startContent={<Trash2 size={16} />}
                >
                  销毁当前环境
                </ListBox.Item>
              </ListBox.Section>
            </ListBox>
          </div>
        </div>
      </Card>
    </div>
  );
}

function TagGroupShowcase() {
  const [pgVariant, setPgVariant] = useState<TagGroupVariant>("default");
  const [pgSize, setPgSize] = useState<TagGroupSize>("md");
  const [pgMode, setPgMode] = useState<TagGroupSelectionMode>("multiple");
  const [pgRemovable, setPgRemovable] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const initialPgTags = [
    { id: "react", label: "React 19" },
    { id: "ts", label: "TypeScript" },
    { id: "tokens", label: "Design Tokens" },
    { id: "a11y", label: "无障碍 ARIA" },
  ];
  const [pgTags, setPgTags] = useState(initialPgTags);
  const [pgSelected, setPgSelected] = useState<Set<TagGroupKey>>(
    () => new Set(["react", "tokens"]),
  );

  const [removableTags, setRemovableTags] = useState([
    { id: "ui", label: "界面规范" },
    { id: "ux", label: "交互体验" },
    { id: "perf", label: "性能优化" },
    { id: "sec", label: "安全合规" },
  ]);

  const resetPlayground = () => {
    setPgVariant("default");
    setPgSize("md");
    setPgMode("multiple");
    setPgRemovable(true);
    setPgDisabled(false);
    setPgTags(initialPgTags);
    setPgSelected(new Set(["react", "tokens"]));
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">TagGroup 标签组</h2>
          <p className="docs-section-header__desc">
            用于展示、筛选或动态移除一组分类标签的集合组件，支持 <code>default</code> / <code>surface</code> 变体、3 档尺寸、单选/多选及空状态回退。
          </p>
        </div>
        <Badge tone="primary">Collection</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <TagGroup
              variant={pgVariant}
              size={pgSize}
              selectionMode={pgMode}
              selectedKeys={pgSelected}
              onSelectionChange={setPgSelected}
              isDisabled={pgDisabled}
              onRemove={
                pgRemovable
                  ? (keys) =>
                      setPgTags((prev) => prev.filter((item) => !keys.has(item.id)))
                  : undefined
              }
            >
              <Label>技术标签</Label>
              <TagGroup.List
                style={{ flexDirection: "column", alignItems: "flex-start" }}
                renderEmptyState={() => (
                  <span>所有标签已移除，点击右侧「重置」恢复</span>
                )}
              >
                {pgTags.map((tag) => (
                  <TagGroup.Item key={tag.id} id={tag.id}>
                    {tag.label}
                  </TagGroup.Item>
                ))}
              </TagGroup.List>
            </TagGroup>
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
                  <div className="docs-playground__segmented" role="group" aria-label="视觉变体">
                    {(["default", "surface"] as const).map((v) => (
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
                  <span className="docs-playground__prop-label">size</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="标签尺寸"
                  >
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
                  <span className="docs-playground__prop-label">selectionMode</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="选择模式"
                  >
                    {(["none", "single", "multiple"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={
                          pgMode === m
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgMode(m)}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">onRemove</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 onRemove"
                    aria-checked={pgRemovable}
                    className="docs-playground__switch"
                    onClick={() => setPgRemovable((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认与表面变体 */}
      <Card title="1. 视觉变体" extra={<Badge>2 Variants</Badge>}>
        <p className="docs-card-desc">
          支持 <code>default</code>（浅灰填充）与 <code>surface</code>（白底描边）两种标签风格。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <TagGroup variant="default">
              <TagGroup.List>
                <TagGroup.Item id="a">设计系统</TagGroup.Item>
                <TagGroup.Item id="b">前端架构</TagGroup.Item>
                <TagGroup.Item id="c">工程规范</TagGroup.Item>
              </TagGroup.List>
            </TagGroup>

            <TagGroup variant="surface">
              <TagGroup.List>
                <TagGroup.Item id="a">设计系统</TagGroup.Item>
                <TagGroup.Item id="b">前端架构</TagGroup.Item>
                <TagGroup.Item id="c">工程规范</TagGroup.Item>
              </TagGroup.List>
            </TagGroup>
          </div>
        </div>
      </Card>

      {/* 2. 尺寸 */}
      <Card title="2. 尺寸" extra={<Badge>3 Sizes</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>（24px）、<code>md</code>（28px）、<code>lg</code>（34px）三档高度。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            {(["sm", "md", "lg"] as const).map((sz) => (
              <TagGroup key={sz} size={sz} variant="surface">
                <TagGroup.List>
                  <TagGroup.Item id="1">尺寸 {sz}</TagGroup.Item>
                  <TagGroup.Item id="2">标签示例</TagGroup.Item>
                </TagGroup.List>
              </TagGroup>
            ))}
          </div>
        </div>
      </Card>

      {/* 3. 可选筛选 */}
      <Card title="3. 可选筛选" extra={<Badge>Selectable</Badge>}>
        <p className="docs-card-desc">
          通过 <code>selectionMode=&quot;single&quot;</code> 或 <code>&quot;multiple&quot;</code> 实现列表顶部的快捷标签筛选栏。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <TagGroup
              variant="surface"
              selectionMode="multiple"
              defaultSelectedKeys={["buttons", "overlays"]}
            >
              <TagGroup.List>
                <TagGroup.Item id="buttons">按钮</TagGroup.Item>
                <TagGroup.Item id="forms">表单</TagGroup.Item>
                <TagGroup.Item id="nav">导航</TagGroup.Item>
                <TagGroup.Item id="overlays">浮层</TagGroup.Item>
                <TagGroup.Item id="collections">集合</TagGroup.Item>
              </TagGroup.List>
            </TagGroup>
          </div>
        </div>
      </Card>

      {/* 4. 可移除与空状态 */}
      <Card title="4. 可移除与空状态" extra={<Badge>Removable</Badge>}>
        <p className="docs-card-desc">
          传入 <code>onRemove</code> 自动为每个标签显示移除按钮；全部移除后通过 <code>renderEmptyState</code> 展示友好提示。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <TagGroup
              variant="surface"
              onRemove={(keys) =>
                setRemovableTags((prev) => prev.filter((t) => !keys.has(t.id)))
              }
            >
              <TagGroup.List
                renderEmptyState={() => <span>暂无已选标签</span>}
              >
                {removableTags.map((tag) => (
                  <TagGroup.Item key={tag.id} id={tag.id}>
                    {tag.label}
                  </TagGroup.Item>
                ))}
              </TagGroup.List>
            </TagGroup>

            {removableTags.length < 4 && (
              <Button
                size="sm"
                variant="tertiary"
                onClick={() =>
                  setRemovableTags([
                    { id: "ui", label: "界面规范" },
                    { id: "ux", label: "交互体验" },
                    { id: "perf", label: "性能优化" },
                    { id: "sec", label: "安全合规" },
                  ])
                }
              >
                恢复默认标签
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

function SliderShowcase() {
  const [pgOrientation, setPgOrientation] = useState<SliderOrientation>("horizontal");
  const [pgStep, setPgStep] = useState<1 | 5 | 10>(5);
  const [pgShowMarks, setPgShowMarks] = useState(true);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgValue, setPgValue] = useState<number>(45);

  const [rangeValue, setRangeValue] = useState<number[]>([20, 75]);
  const [volume, setVolume] = useState<number>(60);

  const resetPlayground = () => {
    setPgOrientation("horizontal");
    setPgStep(5);
    setPgShowMarks(true);
    setPgDisabled(false);
    setPgValue(45);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Slider 滑块</h2>
          <p className="docs-section-header__desc">
            用于在连续或离散区间内拖拽选择单值或范围值的输入控件，支持水平/垂直方向、步长刻度、格式化读数与键盘微调。
          </p>
        </div>
        <Badge tone="primary">Control</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <div
              style={{
                width: pgOrientation === "horizontal" ? "280px" : "auto",
                maxWidth: "100%",
              }}
            >
              <Slider
                value={pgValue}
                onChange={(val) => setPgValue(Array.isArray(val) ? val[0] : val)}
                minValue={0}
                maxValue={100}
                step={pgStep}
                orientation={pgOrientation}
                isDisabled={pgDisabled}
              >
                <div
                  className="docs-row"
                  style={{
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Label>画面亮度</Label>
                  <Slider.Output>{(vals) => `${vals[0]}%`}</Slider.Output>
                </div>
                <Slider.Track>
                  <Slider.Fill />
                  <Slider.Thumb aria-label="画面亮度" />
                </Slider.Track>
                {pgShowMarks && pgOrientation === "horizontal" && (
                  <Slider.Marks
                    marks={[
                      { value: 0, label: "0%" },
                      { value: 50, label: "50%" },
                      { value: 100, label: "100%" },
                    ]}
                  />
                )}
              </Slider>
            </div>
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
                  <div className="docs-playground__segmented" role="group" aria-label="方向">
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
                  <span className="docs-playground__prop-label">step</span>
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="步长"
                  >
                    {([1, 5, 10] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={
                          pgStep === s
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgStep(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Slider.Marks</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Slider.Marks"
                    aria-checked={pgShowMarks}
                    className="docs-playground__switch"
                    onClick={() => setPgShowMarks((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认单值滑块 */}
      <Card title="1. 默认单值滑块" extra={<Badge>Single</Badge>}>
        <p className="docs-card-desc">
          组合 <code>Label</code>、<code>Slider.Output</code>、<code>Slider.Track</code>、<code>Slider.Fill</code> 与 <code>Slider.Thumb</code> 构建标准滑块。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "300px", maxWidth: "100%" }}>
            <Slider
              value={volume}
              onChange={(val) => setVolume(Array.isArray(val) ? val[0] : val)}
            >
              <div className="docs-row" style={{ justifyContent: "space-between" }}>
                <span className="docs-row" style={{ gap: "var(--spacing-xs)" }}>
                  <Volume2 size={16} aria-hidden="true" />
                  <Label>媒体音量</Label>
                </span>
                <Slider.Output />
              </div>
              <Slider.Track>
                <Slider.Fill />
                <Slider.Thumb aria-label="媒体音量" />
              </Slider.Track>
            </Slider>
          </div>
        </div>
      </Card>

      {/* 2. 双滑块范围选择 */}
      <Card title="2. 范围选择（Range）" extra={<Badge>Range</Badge>}>
        <p className="docs-card-desc">
          传入数组 <code>value=&#123;[20, 75]&#125;</code> 并在 <code>Slider.Track</code> 中渲染多个 <code>Slider.Thumb</code> 即可实现双滑块区间选择。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "300px", maxWidth: "100%" }}>
            <Slider
              value={rangeValue}
              onChange={(val) => {
                if (Array.isArray(val)) setRangeValue(val);
              }}
              minValue={0}
              maxValue={100}
              step={5}
            >
              <div className="docs-row" style={{ justifyContent: "space-between" }}>
                <Label>预算区间（万元）</Label>
                <Slider.Output>
                  {(vals) => `¥${vals[0]}w – ¥${vals[1]}w`}
                </Slider.Output>
              </div>
              <Slider.Track>
                {({ state }) => (
                  <>
                    <Slider.Fill />
                    {state.values.map((_, i) => (
                      <Slider.Thumb
                        key={i}
                        index={i}
                        aria-label={i === 0 ? "最低预算" : "最高预算"}
                      />
                    ))}
                  </>
                )}
              </Slider.Track>
            </Slider>
          </div>
        </div>
      </Card>

      {/* 3. 刻度标记与禁用状态 */}
      <Card title="3. 刻度标记与禁用" extra={<Badge>Marks &amp; Disabled</Badge>}>
        <p className="docs-card-desc">
          通过 <code>Slider.Marks</code> 展示关键档位刻度；设置 <code>isDisabled</code> 禁用拖拽与键盘调节。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "300px", maxWidth: "100%" }}>
            <Slider defaultValue={50} step={25}>
              <div className="docs-row" style={{ justifyContent: "space-between" }}>
                <Label>缩放比例</Label>
                <Slider.Output>{(vals) => `${vals[0]}%`}</Slider.Output>
              </div>
              <Slider.Track>
                <Slider.Fill />
                <Slider.Thumb aria-label="缩放比例" />
              </Slider.Track>
              <Slider.Marks
                marks={[
                  { value: 0, label: "0%" },
                  { value: 25, label: "25%" },
                  { value: 50, label: "50%" },
                  { value: 75, label: "75%" },
                  { value: 100, label: "100%" },
                ]}
              />
            </Slider>

            <Slider defaultValue={65} isDisabled>
              <div className="docs-row" style={{ justifyContent: "space-between" }}>
                <Label>禁用滑块</Label>
                <Slider.Output />
              </div>
              <Slider.Track>
                <Slider.Fill />
                <Slider.Thumb aria-label="禁用滑块" />
              </Slider.Track>
            </Slider>
          </div>
        </div>
      </Card>
    </div>
  );
}

function SwitchShowcase() {
  const [pgSize, setPgSize] = useState<SwitchSize>("md");
  const [pgSelected, setPgSelected] = useState(true);
  const [pgShowIcon, setPgShowIcon] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgReadOnly, setPgReadOnly] = useState(false);
  const [pgPanelOpen, setPgPanelOpen] = useState(true);

  const [autoDeploy, setAutoDeploy] = useState(true);

  const resetPlayground = () => {
    setPgSize("md");
    setPgSelected(true);
    setPgShowIcon(false);
    setPgDisabled(false);
    setPgReadOnly(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Switch 开关</h2>
          <p className="docs-section-header__desc">
            用于立即开启或关闭某项系统设置的二元切换控件（<code>role=&quot;switch&quot;</code>），支持 3 档尺寸、滑块内嵌状态图标与说明文案。
          </p>
        </div>
        <Badge tone="primary">Control</Badge>
      </div>

      {/* 交互式用法卡片 */}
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
            <Switch
              size={pgSize}
              isSelected={pgSelected}
              onValueChange={setPgSelected}
              isDisabled={pgDisabled}
              isReadOnly={pgReadOnly}
            >
              <Switch.Control>
                <Switch.Thumb>
                  {pgShowIcon && (
                    <Switch.Icon>
                      {({ isSelected }) =>
                        isSelected ? (
                          <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <X size={12} strokeWidth={2.5} aria-hidden="true" />
                        )
                      }
                    </Switch.Icon>
                  )}
                </Switch.Thumb>
              </Switch.Control>
              <Switch.Content>
                <Label>启用实时消息推送</Label>
                <Description>状态：{pgSelected ? "已开启" : "已关闭"}</Description>
              </Switch.Content>
            </Switch>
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
                  <div
                    className="docs-playground__segmented docs-playground__segmented--3"
                    role="group"
                    aria-label="开关尺寸"
                  >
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isSelected</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isSelected"
                    aria-checked={pgSelected}
                    className="docs-playground__switch"
                    onClick={() => setPgSelected((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Switch.Icon</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 Switch.Icon"
                    aria-checked={pgShowIcon}
                    className="docs-playground__switch"
                    onClick={() => setPgShowIcon((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isDisabled"
                    aria-checked={pgDisabled}
                    className="docs-playground__switch"
                    onClick={() => setPgDisabled((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isReadOnly</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换 isReadOnly"
                    aria-checked={pgReadOnly}
                    className="docs-playground__switch"
                    onClick={() => setPgReadOnly((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 默认与尺寸 */}
      <Card title="1. 尺寸" extra={<Badge>3 Sizes</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>、<code>md</code>、<code>lg</code> 三档开关尺寸。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Switch size="sm" defaultSelected>
              <Switch.Control />
              <Label>小号开关（sm）</Label>
            </Switch>
            <Switch size="md" defaultSelected>
              <Switch.Control />
              <Label>默认开关（md）</Label>
            </Switch>
            <Switch size="lg" defaultSelected>
              <Switch.Control />
              <Label>大号开关（lg）</Label>
            </Switch>
          </div>
        </div>
      </Card>

      {/* 2. 带滑块图标 */}
      <Card title="2. 带状态图标" extra={<Badge>With Icon</Badge>}>
        <p className="docs-card-desc">
          在 <code>Switch.Thumb</code> 内组合 <code>Switch.Icon</code>，根据选中状态动态切换图标。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__center-stack">
            <Switch size="lg" defaultSelected>
              <Switch.Control>
                <Switch.Thumb>
                  <Switch.Icon>
                    {({ isSelected }) =>
                      isSelected ? (
                        <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        <X size={12} strokeWidth={2.5} aria-hidden="true" />
                      )
                    }
                  </Switch.Icon>
                </Switch.Thumb>
              </Switch.Control>
              <Label>双因素安全校验</Label>
            </Switch>
          </div>
        </div>
      </Card>

      {/* 3. 带描述与禁用状态 */}
      <Card title="3. 带描述与禁用" extra={<Badge>Description &amp; Disabled</Badge>}>
        <p className="docs-card-desc">
          配合 <code>Switch.Content</code>、<code>Label</code> 与 <code>Description</code> 构建完整的设置项行。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "320px", maxWidth: "100%" }}>
            <Switch isSelected={autoDeploy} onValueChange={setAutoDeploy}>
              <Switch.Control />
              <Switch.Content>
                <Label>合并后自动部署</Label>
                <Description>
                  当前：{autoDeploy ? "合并至 main 分支后自动触发发布" : "需手动触发发布"}
                </Description>
              </Switch.Content>
            </Switch>

            <Switch defaultSelected isDisabled>
              <Switch.Control />
              <Switch.Content>
                <Label>强制审计日志（已锁定）</Label>
                <Description>组织策略要求始终保持开启</Description>
              </Switch.Content>
            </Switch>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ComponentsView({ activeItem }: { activeItem: ComponentItem }) {
  if (activeItem === "button") {
    return <ButtonShowcase />;
  }

  if (activeItem === "button-group") {
    return <ButtonGroupShowcase />;
  }

  if (activeItem === "close-button") {
    return <CloseButtonShowcase />;
  }

  if (activeItem === "toggle-button") {
    return <ToggleButtonShowcase />;
  }

  if (activeItem === "toggle-button-group") {
    return <ToggleButtonGroupShowcase />;
  }

  if (activeItem === "checkbox") {
    return <CheckboxShowcase />;
  }

  if (activeItem === "checkbox-group") {
    return <CheckboxGroupShowcase />;
  }
  if (activeItem === "description") {
    return <DescriptionShowcase />;
  }
  if (activeItem === "field-error") {
    return <FieldErrorShowcase />;
  }
  if (activeItem === "fieldset") {
    return <FieldsetShowcase />;
  }
  if (activeItem === "form") {
    return <FormShowcase />;
  }

  if (activeItem === "input") {
    return <InputShowcase />;
  }

  if (activeItem === "input-group") {
    return <InputGroupShowcase />;
  }

  if (activeItem === "input-otp") {
    return <InputOTPShowcase />;
  }

  if (activeItem === "number-field") {
    return <NumberFieldShowcase />;
  }

  if (activeItem === "label") {
    return <LabelShowcase />;
  }

  if (activeItem === "radio-group") {
    return <RadioGroupShowcase />;
  }

  if (activeItem === "search-field") {
    return <SearchFieldShowcase />;
  }

  if (activeItem === "textarea") {
    return <TextAreaShowcase />;
  }

  if (activeItem === "text-field") {
    return <TextFieldShowcase />;
  }
  if (activeItem === "calendar") {
    return <CalendarShowcase />;
  }
  if (activeItem === "date-field") {
    return <DateFieldShowcase />;
  }
  if (activeItem === "date-picker") {
    return <DatePickerShowcase />;
  }
  if (activeItem === "date-range-picker") {
    return <DateRangePickerShowcase />;
  }
  if (activeItem === "range-calendar") {
    return <RangeCalendarShowcase />;
  }
  if (activeItem === "time-field") {
    return <TimeFieldShowcase />;
  }
  if (activeItem === "time-picker") {
    return <TimePickerShowcase />;
  }
  if (activeItem === "accordion") {
    return <AccordionShowcase />;
  }
  if (activeItem === "breadcrumbs") {
    return <BreadcrumbsShowcase />;
  }
  if (activeItem === "disclosure") {
    return <DisclosureShowcase />;
  }
  if (activeItem === "disclosure-group") {
    return <DisclosureGroupShowcase />;
  }
  if (activeItem === "link") {
    return <LinkShowcase />;
  }
  if (activeItem === "pagination") {
    return <PaginationShowcase />;
  }
  if (activeItem === "tabs") {
    return <TabsShowcase />;
  }
  if (activeItem === "alert-dialog") {
    return <AlertDialogShowcase />;
  }
  if (activeItem === "modal") {
    return <ModalShowcase />;
  }
  if (activeItem === "drawer") {
    return <DrawerShowcase />;
  }
  if (activeItem === "popover") {
    return <PopoverShowcase />;
  }
  if (activeItem === "sheet") {
    return <SheetShowcase />;
  }
  if (activeItem === "toast") {
    return <ToastShowcase />;
  }
  if (activeItem === "tooltip") {
    return <TooltipShowcase />;
  }
  if (activeItem === "dropdown") {
    return <DropdownShowcase />;
  }
  if (activeItem === "list-box") {
    return <ListBoxShowcase />;
  }
  if (activeItem === "tag-group") {
    return <TagGroupShowcase />;
  }
  if (activeItem === "slider") {
    return <SliderShowcase />;
  }
  if (activeItem === "switch") {
    return <SwitchShowcase />;
  }
  if (activeItem === "alert") {
    return <AlertShowcase />;
  }
  if (activeItem === "meter") {
    return <MeterShowcase />;
  }
  if (activeItem === "progress-bar") {
    return <ProgressBarShowcase />;
  }
  if (activeItem === "progress-circle") {
    return <ProgressCircleShowcase />;
  }
  if (activeItem === "skeleton") {
    return <SkeletonShowcase />;
  }
  if (activeItem === "spinner") {
    return <SpinnerShowcase />;
  }
  if (activeItem === "card") {
    return <CardShowcase />;
  }
  if (activeItem === "separator") {
    return <SeparatorShowcase />;
  }
  if (activeItem === "surface") {
    return <SurfaceShowcase />;
  }
  if (activeItem === "toolbar") {
    return <ToolbarShowcase />;
  }
  if (activeItem === "avatar") {
    return <AvatarShowcase />;
  }
  if (activeItem === "avatar-group") {
    return <AvatarGroupShowcase />;
  }
  if (activeItem === "autocomplete") {
    return <AutocompleteShowcase />;
  }
  if (activeItem === "combo-box") {
    return <ComboBoxShowcase />;
  }
  if (activeItem === "select") {
    return <SelectShowcase />;
  }
  if (activeItem === "badge") {
    return <BadgeShowcase />;
  }
  if (activeItem === "chip") {
    return <ChipShowcase />;
  }
  if (activeItem === "table") {
    return <TableShowcase />;
  }
  if (activeItem === "scroll-shadow") {
    return <ScrollShadowShowcase />;
  }

  if (activeItem === "badge") {
    return (
      <div className="docs-stack">
        <div className="docs-section-header">
          <div>
            <h2 className="docs-section-header__title">Badge 徽标</h2>
            <p className="docs-section-header__desc">
              用于状态标识、数量提醒与语义标签展示。
            </p>
          </div>
          <Badge tone="primary">Ready</Badge>
        </div>

        <section className="docs-group">
          <div className="docs-group__header">
            <h3 className="docs-group__title">语义色调 (Tones)</h3>
          </div>
          <div className="docs-surface">
            <div className="docs-row">
              <Badge>Neutral</Badge>
              <Badge tone="primary">Primary</Badge>
              <Badge tone="success">Success</Badge>
              <Badge tone="warning">Warning</Badge>
              <Badge tone="danger">Danger</Badge>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Card 卡片</h2>
          <p className="docs-section-header__desc">
            承载信息分组的标准容器，支持标题栏与右上角扩展区。
          </p>
        </div>
        <Badge tone="primary">Ready</Badge>
      </div>

      <section className="docs-group">
        <div className="docs-group__header">
          <h3 className="docs-group__title">标准卡片容器</h3>
        </div>
        <div className="docs-surface">
          <Card title="标准卡片容器" extra={<Badge tone="success">Container</Badge>}>
            <p style={{ margin: 0 }}>
              卡片统一使用 <code>--color-background-container</code> 背景与{" "}
              <code>--color-border-secondary</code> 边框，确保界面层次清晰。
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}

export function App() {
  const [topSection, setTopSection] = useState<TopSection>("foundation");
  const [foundationItem, setFoundationItem] = useState<FoundationItem>("colors");
  const [componentItem, setComponentItem] = useState<ComponentItem>("button");
  const [searchQuery, setSearchQuery] = useState("");

  const sidebarTitle = topSection === "foundation" ? "设计基础" : "组件列表";
  const activeSidebarId = topSection === "foundation" ? foundationItem : componentItem;

  const handleSidebarSelect = (id: string) => {
    if (topSection === "foundation") {
      setFoundationItem(id as FoundationItem);
    } else {
      setComponentItem(id as ComponentItem);
    }
  };

  return (
    <div className="docs-app">
      <div className="docs-topbar-wrap">
        <header className="docs-topbar">
          <div className="docs-topbar__left">
            <div className="docs-topbar__brand">
              <img
                src="/new-logo-mark.svg"
                alt=""
                aria-hidden="true"
                className="docs-topbar__logo"
              />
              <h1 className="docs-topbar__title">New Design System</h1>
            </div>
            <nav className="docs-topnav" aria-label="主导航">
              {TOP_NAV_ITEMS.map((item) => {
                const isActive = topSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "docs-topnav__item docs-topnav__item--active"
                        : "docs-topnav__item"
                    }
                    onClick={() => setTopSection(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="docs-topbar__right">
            <label className="docs-search">
              <span className="docs-search__icon">
                <Search size={14} aria-hidden="true" />
              </span>
              <input
                type="search"
                className="docs-search__input"
                placeholder="搜索 Token..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="搜索 Token"
              />
            </label>
            <span className="docs-pill-badge">React 19</span>
          </div>
        </header>
      </div>

      <div className="docs-body">
        <aside className="docs-sidebar" aria-label="侧边栏导航">
          <h2 className="docs-sidebar__group-title">{sidebarTitle}</h2>
          {topSection === "foundation" ? (
            <ul className="docs-sidebar__list">
              {FOUNDATION_MENU.map((item) => {
                const isActive = activeSidebarId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={isActive ? "page" : undefined}
                      className={
                        isActive
                          ? "docs-sidebar__link docs-sidebar__link--active"
                          : "docs-sidebar__link"
                      }
                      onClick={() => handleSidebarSelect(item.id)}
                    >
                      <span className="docs-sidebar__link-main">{item.label}</span>
                      {item.tag && <span className="docs-sidebar__count">{item.tag}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="docs-sidebar__groups">
              {COMPONENT_MENU_GROUPS.map((group) => (
                <div key={group.id} className="docs-sidebar__category">
                  <div className="docs-sidebar__category-header">
                    <h3 className="docs-sidebar__category-title">{group.label}</h3>
                    <span className="docs-sidebar__count">{group.items.length}</span>
                  </div>
                  <ul className="docs-sidebar__list">
                    {group.items.map((item) => {
                      const isActive = activeSidebarId === item.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            aria-current={isActive ? "page" : undefined}
                            className={
                              isActive
                                ? "docs-sidebar__link docs-sidebar__link--active"
                                : "docs-sidebar__link"
                            }
                            onClick={() => handleSidebarSelect(item.id)}
                          >
                            <span className="docs-sidebar__link-main">{item.label}</span>
                            {item.tag && <span className="docs-sidebar__count">{item.tag}</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </aside>

        <main className="docs-main">
          {topSection === "foundation" ? (
            <FoundationView activeItem={foundationItem} query={searchQuery} />
          ) : (
            <ComponentsView activeItem={componentItem} />
          )}
        </main>
      </div>
    </div>
  );
}
