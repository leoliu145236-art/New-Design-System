# Next Design System

企业级 Web 产品设计基础、React 组件库、标准页面模板与 Antigravity AI 工程规范一体化 Monorepo（当前里程碑：`v0.4.0`）。

---

## 界面预览

| 设计基础 · 色彩与语义 Token | 组件 Playground · 全局搜索（`Ctrl+K`） |
| :---: | :---: |
| ![设计基础色彩规范](docs/images/01-foundation-tokens.png) | ![组件交互与全局搜索](docs/images/02-component-playground.png) |

| 运营总览工作台（1440px 8 列栅格） | 真实业务落地 · 物联网流量充值 |
| :---: | :---: |
| ![运营总览工作台](docs/images/03-dashboard-template.png) | ![物联网流量充值](docs/images/04-iot-recharge-business.png) |

---

## 核心内容

### 1. 设计基础（`@next-design/tokens`）
- **99+ 语义化 CSS Variables（Light 模式）**：
  - **色彩（56）**：品牌主色（`Primary`）、功能语义色（`Success` / `Warning` / `Danger` / `Info`）、文字层级（`Text`）、表面背景层级（`Background`）、边框（`Border`）、填充（`Fill`）。
  - **排版（26）**：字体族（`Sans` / `Mono` / `Number`）、字重、标题 `H1–H5` 与正文 `XL–XS`。
  - **尺寸与空间（17+）**：4px 基准间距体系、圆角层级（`--radius-xl` 12px 主容器 / `--radius-lg` 8px 控件与嵌套块 / `--radius-full` 胶囊）、控件高度（`sm` 32px / `md` 36px / `lg` 40px）、阴影、动效与透明度。

### 2. 核心组件库（`@next-design/react`）
覆盖企业级 Web 应用 **12 大类** 组合式 React 组件：
- **按钮**：`Button`、`ButtonGroup`、`CloseButton`、`ToggleButton`、`ToggleButtonGroup`
- **表单**：`Form`、`Fieldset`、`Input`、`TextArea`、`NumberField`、`SearchField`、`Label`、`Description`、`FieldError`、`InputGroup`
- **日期与时间**：`DateField`、`TimeField`、`DatePicker`、`Calendar`、`RangeCalendar`
- **导航**：`Breadcrumbs`、`Link`、`Tabs`、`Pagination`
- **浮层**：`Modal`、`Drawer`、`AlertDialog`、`Popover`、`Tooltip`、`Dropdown`
- **集合**：`ListBox`、`TagGroup`、`Accordion`、`Disclosure`
- **控件**：`Checkbox`、`CheckboxGroup`、`Radio`、`RadioGroup`、`Switch`、`Slider`
- **反馈**：`Alert`、`Meter`、`ProgressBar`、`ProgressCircle`、`Skeleton`、`Spinner`
- **布局**：`Card`、`Separator`、`Surface`、`Toolbar`
- **媒体**：`Avatar`、`AvatarGroup`
- **选择器**：`Select`、`ComboBox`、`Autocomplete`
- **数据展示与工具**：`Badge`、`Chip`、`Table`、`ScrollShadow`

### 3. 标准页面模板与布局架构（`@next-design/patterns`）
基于 **1440px 标准桌面端 8 列弹性栅格**（侧边栏 `240px`、顶栏 `56px`、主内容区 `1200px`、内边距 `24px`、列间距 `16px`、无右侧死区留白）：
- **`AppShell`**：标准后台应用壳（可折叠侧边栏 + 吸顶顶栏 + 主画布）
- **`PageHeader`**：页面头部容器
- **`DashboardPage`**：运营总览工作台（4 列 KPI + 5:3 趋势图/配额 + 5:3 明细表/动态流）
- **`ListPage`**：标准查询列表页（32px 筛选栏 + 工具栏 + 次级表格 + 分页 + 详情抽屉 + 删除确认）
- **`FormPage`**：标准表单编辑页（卡片列表/详情切换 + 单卡片分区表单 + 校验）
- **`DetailPage`**：标准对象详情页（4 列指标 + 6:2 主详情多标签页/右侧元数据栏）
- **`SettingsPage`**：工作空间设置中心（水平 `Tabs` 分区 + 表单/配额/令牌/成员管理）

### 4. 交互文档站（`@next-design/docs`）
- 顶栏全局搜索（`Ctrl+K`），支持同时检索 Design Tokens、65+ 组件与页面模板并一键跳转
- 设计基础 Token 实时展示与全部组件 Interactive Playground
- 全组件内置 **JSX 代码示例一键复制** 与 **Props API 速查表**
- 5 套企业标准页面模板与 2 套真实业务实测页全屏可交互预览

### 5. Antigravity AI 工程规范
- `AGENTS.md` / `rules/AGENTS.md`：严格组件复用、Token 语义与“未明确先询问”开发纪律
- `skills/next-design-system/`：设计规范 Skill、Token 资源与 `references/page-architecture.md` 桌面端页面架构规范

---

## 目录结构

```text
New Design System/
├── AGENTS.md                         # 根目录 AI 工程协作规则
├── package.json                      # pnpm Monorepo 根配置
├── pnpm-workspace.yaml
├── plugin.json                       # Antigravity 插件清单
├── README.md                         # 项目中文说明文档
├── packages/
│   ├── tokens/                       # @next-design/tokens 设计基础变量
│   ├── react/                        # @next-design/react 核心组件库
│   └── patterns/                     # @next-design/patterns 标准页面模板
├── apps/
│   └── docs/                         # @next-design/docs 交互文档站
├── rules/
│   └── AGENTS.md                     # 插件规则源文件
└── skills/
    └── next-design-system/
        ├── SKILL.md
        ├── references/
        │   ├── web-design-spec.md
        │   └── page-architecture.md  # 1440px 8 列桌面端页面架构规范
        └── resources/
            ├── tokens.css
            └── web-design-spec.html
```

---

## 快速开始

### 环境要求
- Node.js `>= 22.12.0`
- pnpm `>= 10.0.0`

### 常用命令

```bash
# 安装依赖
pnpm install

# 启动交互文档站（默认 http://localhost:5173）
pnpm dev

# 全量构建所有子包与文档站
pnpm build

# 全量 TypeScript 类型检查
pnpm typecheck
```

> **Windows PowerShell 提示**：如果本地执行策略拦截 `pnpm.ps1`，请将上述命令中的 `pnpm` 替换为 `pnpm.cmd`（例如 `pnpm.cmd dev`）。

---

## 在 Antigravity 中作为插件安装

将本仓库克隆至以下任意目录即可自动加载规则与 Skill：

- **全局生效（所有项目）**：
  ```bash
  git clone https://github.com/leoliu145236-art/New-Design-System.git ~/.gemini/config/plugins/next-design-system
  ```
- **项目级共享（团队协作）**：
  ```bash
  git clone https://github.com/leoliu145236-art/New-Design-System.git .agents/plugins/next-design-system
  ```
