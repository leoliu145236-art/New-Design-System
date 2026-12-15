# Next Design System — 企业级桌面端页面基础架构规范

> 完善的栅格系统是构建结构清晰、易于扩展且便于开发协作的桌面端应用程序的基础。
> 本规范采用 **1440px 标准桌面端 8 列弹性布局系统**，旨在建立统一的页面结构、视觉层级与元素对齐规则，提升界面的一致性与研发协作效率。
> 适用于数据仪表盘、桌面端管理软件及具有复杂信息架构的企业级 Web 应用程序。

---

## 1. 核心规格参数（1440px 标准基准）

| 规格项 | 标准值 | 对应 Design Token | 说明 |
| :--- | :--- | :--- | :--- |
| **画布宽度（Canvas Width）** | `1440px` | — | 设计稿与桌面端标准基准宽度（更大屏幕下主内容区弹性拉伸，最高可适配至 `1920px`） |
| **导航面板（Navigation Panel）** | `240px`（折叠态 `64px`） | — | 左侧固定侧边栏，承载品牌标识、主导航与底部用户信息 |
| **顶部导航高度（Top Navigation Height）** | `56px` | — | 吸顶顶栏（`sticky top: 0`），承载侧边栏折叠按钮、面包屑、全局搜索与通知 |
| **主内容区（Main Content Area）** | `1200px` | — | `1440px - 240px = 1200px`，占满侧边栏右侧全部剩余可用宽度 |
| **栅格列数（Columns）** | `8 列` | — | Stretch 弹性拉伸栅格，单列基准宽 `130px` |
| **栅格间距（Gutter）** | `16px` | `--spacing-md` | 弹性列间距与同级模块间距 |
| **页面边距（Margins）** | `24px` | `--spacing-lg` | 主内容区四周统一内边距（`padding: 24px`） |
| **最小页面高度（Minimum Height）** | `1024px` | — | 标准桌面画布最小高度；概览类页面（如工作台）在全屏下应控制信息密度避免多余滚动 |
| **右侧留白（Right Spacing）** | `0`（无） | — | 主内容区完全占满剩余可用宽度，不在右侧额外保留空栏 |

### 基准宽度数学校验
```text
画布总宽 1440px = 左侧导航 240px + 主内容区 1200px
主内容区可用宽 1152px = 1200px - 左边距 24px - 右边距 24px
8 列栅格总宽 1152px = 8 × 单列 130px + 7 × 间距 16px (1040px + 112px = 1152px)
```

---

## 2. 页面整体解剖（AppShell + Page Pattern）

所有企业级页面统一由 **应用外壳（`AppShell`）** 与 **业务页面模板（`@next-design/patterns`）** 两层组成：

```mermaid
flowchart TB
  subgraph AppShell["应用外壳 AppShell（基准 1440px × 1024px+，右侧无额外留白）"]
    direction LR
    Sidebar["左侧导航面板 Navigation Panel<br/>宽度：240px（折叠 64px）<br/>Brand + 分组主导航 + 底部用户信息"]
    subgraph Body["右侧主体区（基准 1200px，占满剩余宽度）"]
      direction TB
      Topbar["顶部导航栏 Top Navigation（高度：56px，sticky）<br/>左：折叠图标 + 面包屑 ｜ 右：全局搜索 + 消息通知"]
      Main["主内容画布 Main Content Area<br/>内边距：24px（--spacing-lg）｜底色：--color-background-layout<br/>内部采用 8 列弹性栅格（Gutter: 16px）"]
    end
  end
```

### 外壳固定约束（Hard Rules）
1. **顶栏纯净原则**：顶栏仅放置与当前业务系统直接相关的元素——左侧「侧边栏展开/收起按钮 + 面包屑（不加多余竖线）」，右侧「全局搜索 + 通知角标」。与业务无关的返回/调试入口一律使用悬浮控件，禁止侵入顶栏。
2. **零额外右侧留白**：侧边栏折叠（`240px → 64px`）或窗口拉宽（`1440px → 1920px`）时，主内容区自动弹性撑满剩余宽度，8 列栅格按 Stretch 规则等比伸缩。
3. **统一 24px 页面边距**：主内容区四周固定 `padding: var(--spacing-lg)`（`24px`），底部不额外叠加无意义的空白区域。

---

## 3. 8 列弹性栅格组合规范

在 8 列栅格体系（`Gutter = 16px`）下，所有页面模块的列宽必须严格对齐列边界，禁止随意指定非栅格宽度：

| 常见布局模式 | 8 列占比分配 | 基准宽度（1440px 下） | 典型应用场景 |
| :--- | :--- | :--- | :--- |
| **通栏布局** | `8` 列 | `1152px` | `PageHeader`、筛选面板、全宽数据表、全局 `Alert` |
| **四等分指标行** | `2 + 2 + 2 + 2` | 每卡 `276px` | 工作台顶部 4 张 KPI `StatCard` |
| **主辅非对称分栏（推荐）** | `5 + 3` | 左 `714px` / 右 `422px` | 趋势图 + 目标配额、核心表格 + 实时变更动态 |
| **宽主窄辅分栏** | `6 + 2` | 左 `860px` / 右 `276px` | 实体详情主体 + 右侧元数据/成员栏 |
| **双栏等宽** | `4 + 4` | 每栏 `568px` | 对比图表、双列设置卡片 |
| **聚焦表单区** | `6` 列（最大约 `860px`） | `860px` | `FormPage` 表单编辑页最佳阅读与输入宽度 |

### 响应式降级断点
- **标准桌面（`≥ 1280px`）**：完整 `240px` 侧边栏 + 8 列弹性栅格。
- **紧凑桌面 / 平板横屏（`769px ~ 1279px`）**：建议侧边栏默认折叠为 `64px`；4 列 KPI 降为 2 列（每卡 4 列），`5 + 3` 分栏降为单列堆叠。
- **移动端（`≤ 768px`）**：侧边栏改为抽屉呼出，页面边距收紧至 `16px`（`--spacing-md`），所有模块单列堆叠。

### 同行对齐规则
- 同一栅格行内的左右模块使用 `align-items: stretch` 与 `flex: 1 1 auto`，确保左右卡片高度自然齐平——例如表格行数较少时，表格卡片高度仍与右侧「实时动态」模块底部对齐，不出现视觉缺口。

---

## 4. 模块卡片结构规范（Module Card Spec）

页面中的每个业务区块必须遵循统一的 **「标题区 + 内容区」** 卡片结构，禁止裸放无标题的表格或列表；工作台等高密度页面默认仅保留简洁的 `Card.Title`，不堆砌多余的小字描述：

```tsx
<Card>
  <Card.Header>
    <Card.Title>模块标题（16px / Bold / --color-text-primary）</Card.Title>
  </Card.Header>
  <Card.Content>
    {/* 图表 / Table(removeWrapper) / Meter / 列表等 */}
  </Card.Content>
</Card>
```

- **表格嵌套规范**：`Table` 放入 `Card.Content` 作为工作台或详情页子模块时，必须传入 `removeWrapper`，避免出现双层边框与双重阴影。
- **文本防折行规范**：KPI 核心数值（`--font-family-number`）与表格单元格保持 `white-space: nowrap`，表格外层由 `Table.ScrollContainer` 承接横向滚动，避免中文逐字竖排折行。

---

## 5. 表面层级与色彩纪律

### 四层表面体系（对应 `tokens.css`）
1. **底层画布**：`--color-background-layout`（`#F5F5F5`）—— 主内容区底板。
2. **一级容器表面**：`--color-background-container`（`#FFFFFF`）+ `1px solid --color-border-secondary` + `--shadow-sm` + `--radius-xl`（`12px`）—— `PageHeader`、`Card`、`StatCard`、`Surface`、`Table`、筛选面板与表单操作栏统一使用 `--radius-xl`。
3. **卡内次级表面**：`--color-background-canvas`（`#F8F8F8`，无阴影）+ `--radius-lg`（`8px`）—— 图表底板、表头背景、摘要内嵌区。
4. **浮层表面**：`--color-background-elevated` + `--shadow-lg` + `--radius-lg` / `--radius-xl` —— `Popover`、`Drawer`、`Modal`、`Tooltip`。

### 三级圆角层级纪律
- **一级页面模块容器**：统一 `--radius-xl`（`12px`），禁止出现 `PageHeader` 无圆角或同级卡片圆角混用。
- **卡内嵌套子区域**：统一 `--radius-lg`（`8px`），形成自然的内外圆角嵌套过渡。
- **表单输入框与常规控件**：统一 `--radius-md`（`6px`）；标签/徽标/胶囊按钮使用 `--radius-full`（`999px`）。

### 语义色 80 / 15 / 5 原则
- **80% 中性色**：白底 + 浅灰画布 + 分级黑灰文字，保证高密度信息场景下长时间阅读不疲劳。
- **15% 柔和浅底语义色**：状态 `Chip`、环比涨跌、`Alert` 优先使用 `soft` 变体。
- **5% 高饱和主色/告警色**：仅用于页面唯一主 CTA 按钮、主图表/进度条填充及高优先级异常提醒。

---

## 6. 五大标准页面模板选型（`@next-design/patterns`）

所有业务页面均在 `AppShell` 内选用以下 5 套标准模板之一，禁止手写一次性页面骨架：

| 页面类型 | 模板组件 | 8 列栅格骨架 | 常用组合组件 |
| :--- | :--- | :--- | :--- |
| **数据仪表盘 / 工作台** | `DashboardPage` + `StatCard` | `8`（页头）→ `2×4`（KPI）→ `5+3`（趋势+配额）→ `5+3`（表格+动态） | `Card`, `Table(removeWrapper)`, `ProgressCircle`, `Meter`, `ProgressBar`, `Avatar` |
| **查询列表 / 管理台** | `ListPage` | `8`（页头）→ `8`（筛选条）→ `8`（工具栏+表格+分页） | `SearchField`, `Select`, `Toolbar`, `Table`, `Pagination`, `Drawer` |
| **新建 / 编辑表单** | `FormPage` | `6`（页头 + 提示 + 分组卡片 + 底部操作栏） | `Form`, `Fieldset`, `Input`, `Select`, `DatePicker`, `Switch`, `Alert` |
| **实体详情 / 监控页** | `DetailPage` | `8`（面包屑+页头+指标条）→ `6+2`（主标签页+右侧辅助栏） | `Breadcrumbs`, `Surface`, `Tabs`, `Card`, `Meter`, `AvatarGroup` |
| **系统 / 空间设置** | `SettingsPage` + `Row` | `8`（页头）→ `2+6`（左侧分区导航 + 右侧配置卡片） | `Surface`, `Switch`, `Select`, `Meter`, `ProgressBar`, `Separator` |
