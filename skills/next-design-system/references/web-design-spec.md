# Next Design System — Web Design 设计规范

> 数据来源：Figma 文件 [Next-Design-System](https://www.figma.com/design/SN6J0ES2p1fkuhR2Os4S8f/Next-Design-System?node-id=2001-12)  
> 集合名称：`Web Design`（Mode：`Light`，共 99 个变量）  
> 底层映射：`Design Foundations`（132 个基础变量）

---

## 1. Token 架构概览

当前系统采用 **两层变量架构**：
1. **Design Foundations（基础层）**：定义客观色板（如 `Color/Blue/50~600`、`Color/Green/50~600`、`Color/Gold/50~600`、`Color/Red/50~600`、`Color/Neutral/0~900`）。
2. **Web Design（语义层）**：面向 Web 端界面场景的语义化 Token，当前包含 `Light` 单一模式，覆盖 **Color（56）**、**Typography（26）**、**Dimensions（17）** 三大类，共 **99** 个变量。

---

## 2. 色彩系统（Color · 56 个）

### 2.1 品牌主色（Primary）

用于核心品牌识别、主按钮（Primary Button）、高亮选中态与关键交互引导。

| Token | 映射基础变量 | 色值 | 使用场景 |
| --- | --- | --- | --- |
| `Color/Primary/Default` | `Color/Blue/500` | `#1677FF` | 主按钮填充、选中态边框/图标、激活态指示 |
| `Color/Primary/Hover` | `Color/Blue/400` | `#4096FF` | 主色悬停态 |
| `Color/Primary/Active` | `Color/Blue/600` | `#0958D9` | 主色按下/激活态 |
| `Color/Primary/Bg/Default` | `Color/Blue/50` | `#E6F4FF` | 主色浅底（如选中行、轻量标签背景） |
| `Color/Primary/Bg/Hover` | `Color/Blue/100` | `#BAE0FF` | 主色浅底悬停态 |
| `Color/Primary/Border/Default` | `Color/Blue/200` | `#91CAFF` | 主色浅边框（如描边标签、聚焦辅助边框） |
| `Color/Primary/Border/Hover` | `Color/Blue/300` | `#69B1FF` | 主色边框悬停态 |

---

### 2.2 功能色（Functional）

用于状态反馈（Alert、Message、Badge、Tag、表单校验等）。每种语义均包含完整的 **7 阶状态组合**（主色 3 阶 + 浅底 2 阶 + 浅边框 2 阶）。

#### Success（成功）

| Token | 映射基础变量 | 色值 |
| --- | --- | --- |
| `Color/Functional/Success/Default` | `Color/Green/500` | `#52C41A` |
| `Color/Functional/Success/Hover` | `Color/Green/400` | `#73D13D` |
| `Color/Functional/Success/Active` | `Color/Green/600` | `#389E0D` |
| `Color/Functional/Success/Bg/Default` | `Color/Green/50` | `#F6FFED` |
| `Color/Functional/Success/Bg/Hover` | `Color/Green/100` | `#D9F7BE` |
| `Color/Functional/Success/Border/Default` | `Color/Green/200` | `#B7EB8F` |
| `Color/Functional/Success/Border/Hover` | `Color/Green/300` | `#95DE64` |

#### Warning（警告）

| Token | 映射基础变量 | 色值 |
| --- | --- | --- |
| `Color/Functional/Warning/Default` | `Color/Gold/500` | `#FAAD14` |
| `Color/Functional/Warning/Hover` | `Color/Gold/400` | `#FFC53D` |
| `Color/Functional/Warning/Active` | `Color/Gold/600` | `#D48806` |
| `Color/Functional/Warning/Bg/Default` | `Color/Gold/50` | `#FEFBE6` |
| `Color/Functional/Warning/Bg/Hover` | `Color/Gold/100` | `#FFF1B8` |
| `Color/Functional/Warning/Border/Default` | `Color/Gold/200` | `#FFE58F` |
| `Color/Functional/Warning/Border/Hover` | `Color/Gold/300` | `#FFD666` |

#### Danger（危险 / 错误）

| Token | 映射基础变量 | 色值 |
| --- | --- | --- |
| `Color/Functional/Danger/Default` | `Color/Red/500` | `#F5222D` |
| `Color/Functional/Danger/Hover` | `Color/Red/400` | `#FF4D4F` |
| `Color/Functional/Danger/Active` | `Color/Red/600` | `#CF1322` |
| `Color/Functional/Danger/Bg/Default` | `Color/Red/50` | `#FFF1F0` |
| `Color/Functional/Danger/Bg/Hover` | `Color/Red/100` | `#FFCCC7` |
| `Color/Functional/Danger/Border/Default` | `Color/Red/200` | `#FFA39E` |
| `Color/Functional/Danger/Border/Hover` | `Color/Red/300` | `#FF7875` |

#### Info（信息提示）

| Token | 映射基础变量 | 色值 |
| --- | --- | --- |
| `Color/Functional/Info/Default` | `Color/Blue/500` | `#1677FF` |
| `Color/Functional/Info/Hover` | `Color/Blue/400` | `#4096FF` |
| `Color/Functional/Info/Active` | `Color/Blue/600` | `#0958D9` |
| `Color/Functional/Info/Bg/Default` | `Color/Blue/50` | `#E6F4FF` |
| `Color/Functional/Info/Bg/Hover` | `Color/Blue/100` | `#BAE0FF` |
| `Color/Functional/Info/Border/Default` | `Color/Blue/200` | `#91CAFF` |
| `Color/Functional/Info/Border/Hover` | `Color/Blue/300` | `#69B1FF` |

---

### 2.3 文本色（Text）

中性文本采用 `Color/Neutral/900`（`#000000`）叠加透明度的方案，确保在不同浅色背景上的层级一致。

| Token | 映射基础变量 | 最终色值 | 使用场景 |
| --- | --- | --- | --- |
| `Color/Text/Primary` | `Color/Neutral/900` (88%) | `rgba(0, 0, 0, 0.88)` | 标题、正文、核心信息 |
| `Color/Text/Secondary` | `Color/Neutral/900` (65%) | `rgba(0, 0, 0, 0.65)` | 次要描述、辅助说明、图标默认态 |
| `Color/Text/Tertiary` | `Color/Neutral/900` (45%) | `rgba(0, 0, 0, 0.45)` | 占位符（Placeholder）、弱提示、时间戳 |
| `Color/Text/Quaternary` | `Color/Neutral/900` (25%) | `rgba(0, 0, 0, 0.25)` | 禁用态文本（Disabled） |
| `Color/Text/Link/Default` | `Color/Blue/500` | `#1677FF` | 超链接、文本按钮默认态 |
| `Color/Text/Link/Hover` | `Color/Blue/400` | `#4096FF` | 超链接悬停态 |
| `Color/Text/Link/Active` | `Color/Blue/600` | `#0958D9` | 超链接按下/激活态 |

---

### 2.4 背景色（Background）

| Token | 映射基础变量 | 最终色值 | 使用场景 |
| --- | --- | --- | --- |
| `Color/Background/Container` | `Color/Neutral/0` | `#FFFFFF` | 卡片、表单、表格、常规内容容器背景 |
| `Color/Background/Elevated` | `Color/Neutral/0` | `#FFFFFF` | 浮层容器（Modal、Popover、Dropdown、Drawer） |
| `Color/Background/Layout` | `Color/Neutral/150` | `#F5F5F5` | 页面整体布局底色 |
| `Color/Background/Canvas` | `Color/Neutral/100` | `#F8F8F8` | 画布/次级区域底色 |
| `Color/Background/Spotlight` | `Color/Neutral/900` (88%) | `rgba(0, 0, 0, 0.88)` | Tooltip、深色引导气泡背景 |
| `Color/Background/Mask` | `Color/Neutral/900` (45%) | `rgba(0, 0, 0, 0.45)` | 模态弹窗全屏遮罩层 |

---

### 2.5 边框与分割线（Border）

| Token | 映射基础变量 | 最终色值 | 使用场景 |
| --- | --- | --- | --- |
| `Color/Border/Default` | `Color/Neutral/300` | `#D9D9D9` | 输入框、默认按钮、控件外边框 |
| `Color/Border/Secondary` | `Color/Neutral/200` | `#F0F0F0` | 卡片内边框、表格单元格边框 |
| `Color/Border/Split` | `Color/Neutral/900` (6%) | `rgba(0, 0, 0, 0.06)` | 透明分割线（Divider）、列表行分隔 |
| `Color/Border/Inverse` | `Color/Neutral/0` | `#FFFFFF` | 深色/彩色背景上的反白描边 |

---

### 2.6 填充色（Fill）

用于控件内部背景填充、悬停反馈、禁用态底色与骨架屏/占位区域，采用透明叠加方式适配各类容器。

| Token | 映射基础变量 | 最终色值 | 使用场景 |
| --- | --- | --- | --- |
| `Color/Fill/Default` | `Color/Neutral/900` (15%) | `rgba(0, 0, 0, 0.15)` | 强填充（如滚动条滑块、滑块轨道） |
| `Color/Fill/Secondary` | `Color/Neutral/900` (6%) | `rgba(0, 0, 0, 0.06)` | 常规填充（如图标按钮 Hover 背景、Tag 默认底色） |
| `Color/Fill/Tertiary` | `Color/Neutral/900` (4%) | `rgba(0, 0, 0, 0.04)` | 轻量填充（如禁用态控件底色、斑马纹/表头底色） |
| `Color/Fill/Quaternary` | `Color/Neutral/900` (2%) | `rgba(0, 0, 0, 0.02)` | 极浅填充（如表格行 Hover 微弱高亮） |

---

## 3. 字体排印系统（Typography · 26 个）

### 3.1 字体族（Font Family）

| Token | 值 | 使用场景 |
| --- | --- | --- |
| `Typography/Font-Family/Sans` | `SF Pro` | 英文与西文默认无衬线字体 |
| `Typography/Font-Family/Sans SC` | `PingFang SC` | 简体中文默认无衬线字体 |
| `Typography/Font-Family/Number` | `DIN` | 数据指标、金额、数字看板专用字体 |

### 3.2 字重（Font Weight）

| Token | 值 | 使用场景 |
| --- | --- | --- |
| `Typography/Font-Weight/Regular` | `400` | 常规正文、辅助信息、输入文本 |
| `Typography/Font-Weight/Medium` | `500` | 按钮文本、标签页、表头、卡片小标题 |
| `Typography/Font-Weight/Bold` | `600` | 页面主标题、区块标题、强强调数字 |

### 3.3 字阶与行高（Font Size & Line Height）

#### 标题（Heading）

| 级别 | Font-Size Token | 字号 (px) | Line-Height Token | 行高 (px) |
| --- | --- | --- | --- | --- |
| `H1` | `Typography/Font-Size/Heading/H1` | `38` | `Typography/Line-Height/Heading/H1` | `46` |
| `H2` | `Typography/Font-Size/Heading/H2` | `30` | `Typography/Line-Height/Heading/H2` | `38` |
| `H3` | `Typography/Font-Size/Heading/H3` | `24` | `Typography/Line-Height/Heading/H3` | `32` |
| `H4` | `Typography/Font-Size/Heading/H4` | `20` | `Typography/Line-Height/Heading/H4` | `28` |
| `H5` | `Typography/Font-Size/Heading/H5` | `16` | `Typography/Line-Height/Heading/H5` | `24` |

#### 正文（Body）

| 级别 | Font-Size Token | 字号 (px) | Line-Height Token | 行高 (px) | 备注 |
| --- | --- | --- | --- | --- | --- |
| `XL` | `Typography/Font-Size/Body/XL` | `20` | `Typography/Line-Height/Body/XL` | `28` | 大号正文/导语 |
| `L` | `Typography/Font-Size/Body/L` | `16` | `Typography/Line-Height/Body/L` | `24` | 引导段落、大号表单/按钮文本 |
| `M` | `Typography/Font-Size/Body/M` | `14` | `Typography/Line-Height/Body/M` | `22` | Web 默认基础正文字号 |
| `S` | `Typography/Font-Size/Body/S` | `12` | `Typography/Line-Height/Body/S` | `20` | 辅助说明、表格次要信息、Tag |
| `XS` | `Typography/Font-Size/Body/XS` | `10` | `Typography/Line-Height/Body/XS` | `18` | 极小角标、徽章数字 |

---

## 4. 尺寸与空间系统（Dimensions · 17 个）

### 4.1 圆角（Radius · 8 个）

| Token | 值 (px) | 典型适用元素 |
| --- | --- | --- |
| `Dimensions/Radius/None` | `0` | 全屏容器、直角表格/分割块 |
| `Dimensions/Radius/XS` | `2` | 极小标签、复选框内部指示 |
| `Dimensions/Radius/SM` | `4` | 复选框、小型 Tag、Tooltip 内角 |
| `Dimensions/Radius/MD` | `6` | 常规按钮、输入框、下拉选择器 |
| `Dimensions/Radius/LG` | `8` | 卡片、Alert 提示框、浮层菜单 |
| `Dimensions/Radius/XL` | `12` | 弹窗（Modal）、抽屉面板 |
| `Dimensions/Radius/2XL` | `16` | 大型营销卡片、引导容器 |
| `Dimensions/Radius/Full` | `999` | 胶囊按钮、徽章（Badge）、头像 |

### 4.2 间距（Spacing · 9 个）

基于 `4px` 核心栅格（含 `2px` 微调档位）：

| Token | 值 (px) | 典型适用场景 |
| --- | --- | --- |
| `Dimensions/Spacing/None` | `0` | 无间距、紧贴布局 |
| `Dimensions/Spacing/2XS` | `2` | 紧凑图标与角标微调 |
| `Dimensions/Spacing/XS` | `4` | 图标与文字间距、紧凑元素间隙 |
| `Dimensions/Spacing/SM` | `8` | 表单项内部间隙、按钮组间距 |
| `Dimensions/Spacing/MD` | `16` | 卡片常规内边距、栅格列间距 |
| `Dimensions/Spacing/LG` | `24` | 卡片/弹窗主内边距、模块间距 |
| `Dimensions/Spacing/XL` | `32` | 页面区块垂直间距 |
| `Dimensions/Spacing/2XL` | `48` | 大区块留白 |
| `Dimensions/Spacing/3XL` | `64` | 页面级顶部/底部留白 |

---

## 5. 规范检查与待完善建议

已完成以下变量配置修复：

1. ✅ **修正 `Typography/Font-Size/Body/XL`**：已从 `38` 调整为 `20`（匹配行高 `28`）。
2. ✅ **修正 `Typography/Line-Height/*` Scope**：10 个行高变量已由 `FONT_SIZE` 调整为 `LINE_HEIGHT`。
3. ✅ **收敛 Color 与 Dimensions Scope**：
   - `Color/Text/*`（7 个）→ `TEXT_FILL`, `SHAPE_FILL`
   - `Color/Background/*`、`Color/Fill/*`、`*/Bg/*`（20 个）→ `FRAME_FILL`, `SHAPE_FILL`
   - `Color/Border/*`、`*/Border/*`（14 个）→ `STROKE_COLOR`
   - `Color/Primary|Functional/*/Default|Hover|Active`（15 个）→ `FRAME_FILL`, `SHAPE_FILL`, `TEXT_FILL`, `STROKE_COLOR`
   - `Dimensions/Radius/*`（8 个）→ `CORNER_RADIUS`
   - `Dimensions/Spacing/*`（9 个）→ `GAP`

后续可继续完善的方向：
- 补充 **阴影（Elevation / Shadow）**、**层级（Z-Index）** 与 **Dark Mode**。
