---
name: next-design-system
description: >-
  Use this skill when building Web UIs, implementing enterprise React pages,
  selecting components from @next-design/react or page templates from
  @next-design/patterns, initializing design tokens, or reviewing UI consistency
  with Next Design System. Covers 99+ semantic CSS variables, 60+ compound React
  components, 5 standard desktop page templates, and the 1440px 8-column grid spec.
---

# Next Design System — Engineering & UI Specification

Next Design System is an enterprise Web design system providing semantic CSS custom properties (`@next-design/tokens`), compound React components (`@next-design/react`), and standard desktop page templates (`@next-design/patterns`).

---

## 1. Non-Negotiable Engineering Rules

1. **Strict Component Reuse (Never Improvise)**:
   - Always reuse components from `@next-design/react` and page templates from `@next-design/patterns`.
   - **Never** hand-code raw `<select>`, custom tooltip `<div>`s, hand-drawn modal overlays, custom asterisks `*`, or ad-hoc CSS grids that break the 8-column alignment.
2. **Ask Before Designing When Unspecified**:
   - Whenever a visual, layout, color, or interaction decision is not explicitly defined by `tokens.css`, existing components, or [page-architecture.md](./references/page-architecture.md), stop and ask the user before implementing.
3. **No Unrequested Decorative Elements**:
   - Do not add unsolicited dividers, unnecessary card subtitles on high-density dashboards/details, or non-business topbar buttons.
4. **Zero Hardcoded Design Values**:
   - Always reference CSS custom properties from [tokens.css](./resources/tokens.css) (e.g., `var(--color-primary-default)`, `var(--color-text-primary)`, `var(--spacing-md)`, `var(--radius-xl)`).

---

## 2. Token & Structural Invariants

### Surface Hierarchy
| Layer | CSS Variable | Usage |
| --- | --- | --- |
| Page Canvas | `var(--color-background-layout)` | Full-page background inside `AppShell` main area |
| Primary Container | `var(--color-background-container)` | `PageHeader`, `Card`, `StatCard`, `Table` inner rows |
| Nested Block | `var(--color-background-canvas)` | `Surface variant="secondary"`, inner stat tiles, secondary trays |
| Overlay / Floating | `var(--color-background-elevated)` | `Modal`, `Drawer`, `Popover`, `Tooltip`, `AlertDialog` |

### Radius Hierarchy
- `var(--radius-xl)` (`12px`): Primary page containers (`PageHeader`, `Card`, `StatCard`, `Surface`, `Table`)
- `var(--radius-lg)` (`8px`): Nested blocks & form controls (`Input`, `SearchField`, `Select`, `ComboBox`, `Autocomplete`, `TextArea`)
- `var(--radius-full)`: Pill buttons (`Button`), `Chip`, `Badge`, `Tabs` primary track & indicator

### Control Size Scale (Must Align Across Sibling Controls)
Keep `Button`, `Input`, `SearchField`, `Select`, `ComboBox`, and `Autocomplete` on the same size tier within any toolbar or filter row:
- `sm`: `32px` height / `12px` font (preferred for filter bars, table row actions, header actions)
- `md`: `36px` height / `14px` font (default for standard forms)
- `lg`: `40px` height / `16px` font

### Desktop Grid Standard (1440px / 8-Column Stretch)
Read [page-architecture.md](./references/page-architecture.md) for the full layout specification:
- Canvas: `1440px` (scales up to `1920px` max container width, **zero right-side dead space**)
- Sidebar: `240px` expanded / `64px` collapsed; Topbar: `56px` sticky
- Main padding: `24px` (`--spacing-lg`); Grid: **8 equal columns** (`repeat(8, minmax(0, 1fr))`) with `16px` (`--spacing-md`) gutter
- Always use true 8-column `grid-column: span N` tracks (never `6fr 2fr` or `5fr 3fr`, which cause 8px gutter misalignment against 4-card KPI rows)

---

## 3. `@next-design/react` Component Catalog

### 按钮（Actions）
`Button` (`variant`: `primary | secondary | tertiary | outline | ghost | danger | danger-light`; `size`: `sm | md | lg`; `iconOnly`), `ButtonGroup`, `CloseButton`, `ToggleButton`, `ToggleButtonGroup`

### 表单（Forms）
`Form`, `Fieldset` (`Legend`, `Group`, `Actions`), `Input`, `TextField`, `TextArea`, `InputGroup` (`Prefix`, `Input`, `TextArea`, `Suffix`), `InputOTP` (`Group`, `Slot`, `Separator`), `NumberField` (`Group`, `DecrementButton`, `Input`, `IncrementButton`), `SearchField` (`Group`, `SearchIcon`, `Input`, `ClearButton`), `Label` (`isRequired` renders danger red `*`), `Description`, `FieldError`, `ErrorMessage`, `Checkbox` (`Control`, `Indicator`, `Content`), `CheckboxGroup`, `RadioGroup`, `Radio` (`Control`, `Indicator`, `Content`)

### 日期与时间（Date & Time）
`Calendar`, `RangeCalendar`, `DateField` (`Group`, `Input`, `Segment`, `Prefix`, `Suffix`), `DatePicker` (`Trigger`, `TriggerIndicator`, `Popover`), `DateRangePicker`, `TimeField`, `TimePicker`

### 导航（Navigation）
`Breadcrumbs` (`Item`), `Link` (`Icon`), `Tabs` (`ListContainer`, `List`, `Tab`, `Indicator`, `Separator`, `Panel`), `Pagination` (`Content`, `Item`, `Previous`, `Link`, `Ellipsis`, `Next`, `Summary`), `Accordion`, `Disclosure`, `DisclosureGroup`

### 浮层（Overlays）
`Modal`, `Drawer`, `AlertDialog` (`Backdrop`, `Container`, `Dialog`, `Header`, `Icon`, `Heading`, `Body`, `Footer`, `CloseTrigger`), `Popover`, `Sheet`, `Tooltip` (`Trigger`, `Content`, `Arrow`), `ToastProvider` + `toast`

### 集合与控件（Collections & Controls）
`ListBox` (`Section`, `Header`, `Item`, `ItemIndicator`), `Dropdown` (`Trigger`, `Popover`, `Menu`, `Section`, `Header`, `Item`, `Separator`), `TagGroup` (`List`, `Tag`), `Switch` (`Control`, `Thumb`, `Icon`, `Content`), `Slider` (`Track`, `Fill`, `Thumb`, `Output`, `Marks`)

### 反馈（Feedback）
`Alert` (`Indicator`, `Content`, `Title`, `Description`; `status`: `default | accent | success | warning | danger`), `Meter` (`Output`, `Track`, `Fill`), `ProgressBar` (`Output`, `Track`, `Fill`), `ProgressCircle`, `Skeleton`, `Spinner`

### 布局与媒体（Layout & Media）
`Card` (`Header`, `Title`, `Description`, `Content`, `Footer`; `variant`: `default | secondary | tertiary | transparent`), `Surface`, `Separator`, `Toolbar`, `Avatar` (`Image`, `Fallback`), `AvatarGroup`

### 选择器（Pickers）
`Select` (`Trigger`, `Value`, `Indicator`, `ClearButton`, `Popover` + `ListBox`), `ComboBox` (`InputGroup`, `Input`, `Trigger`, `ClearButton`, `Popover` + `ListBox`), `Autocomplete` (`Trigger`, `Value`, `Indicator`, `ClearButton`, `Popover` + `Autocomplete.Filter` + `ListBox`)

### 数据展示与工具（Data Display & Utilities）
`Badge` (`Anchor`, `Label`; `color`: `default | accent | success | warning | danger`), `Chip` (`color`, `variant`: `primary | secondary | tertiary | soft`), `Table` (`ScrollContainer`, `Content`, `Header`, `Column`, `Body`, `Row`, `Cell`, `Footer`; `variant`: `primary | secondary`; `removeWrapper`), `ScrollShadow`

### Critical Compound API Rules (Do Not Omit Subcomponents)
- **`Tabs`**: Always place `<Tabs.Indicator />` inside every `<Tabs.Tab>` so the active pill/underline renders.
- **`Radio` / `Checkbox`**: Always include `<Radio.Indicator />` inside `<Radio.Control>` and `<Checkbox.Indicator />` inside `<Checkbox.Control>`.
- **`SearchField`**: Always wrap `<SearchField.SearchIcon />`, `<SearchField.Input />`, and `<SearchField.ClearButton />` inside `<SearchField.Group>`. Use `onChange={setValue}` (not `onValueChange`).
- **`Select`**: Use `selectedKey` + `onChange={(key) => ...}` and render `<ListBox><ListBox.Item id="..." textValue="...">...</ListBox.Item></ListBox>` inside `<Select.Popover>`.
- **`DatePicker`**: Wrap `<DateField.Input>` + `<DatePicker.Trigger>` inside `<DateField.Group>` so the input and calendar button share one bordered control.
- **`Button` icon-only**: Use `iconOnly` (not `isIconOnly`).
- **`Table` inside `Card`**: Use `removeWrapper` when embedding a table inside a `Card` that already provides the header/border; use `variant="secondary"` for standalone list/detail data tables.

---

## 4. `@next-design/patterns` Page Templates

| Template | Layout & Grid | Primary Use Case |
| --- | --- | --- |
| `AppShell` | `240px`/`64px` sidebar + `56px` sticky topbar + `24px` padded main | Standard desktop application chrome |
| `PageHeader` | Full-width 8-col card (`--radius-xl`), title, optional status badge & actions | Top header of every page |
| `DashboardPage` | 4-col KPI row (`DashboardPage.StatCard`) + `5:3` stretch split rows (slots: `header`, `alert`, `kpis`, `primary`, `secondary`, `children`, `aside`) | Executive/operations overview |
| `ListPage` | `32px` (`size="sm"`) filter card + toolbar + `Table variant="secondary"` + `Pagination` | Searchable resource tables with `Drawer` detail & `AlertDialog` delete |
| `FormPage` | Full-width single-Card sectioned form (`Fieldset` + `Separator` + `Card.Footer`) | Create/edit flows or card-list-to-form editors |
| `DetailPage` | 4-col summary row + `6:2` stretch split (`Tabs` main Card + stacked aside Cards) | Object/service inspection pages |
| `SettingsPage` | Horizontal `Tabs` over full-width 8-col Cards (`SettingsPage.Row` for switches) | Workspace/account configuration |

---

## 5. Reference Files & Workflow

1. **Initialize tokens**: Import `@next-design/tokens/tokens.css` (or copy [tokens.css](./resources/tokens.css)) before `@next-design/react/style.css` and `@next-design/patterns/style.css`.
2. **Look up full token definitions**: Read [web-design-spec.md](./references/web-design-spec.md) for the complete 99-token table and typography/spacing scales.
3. **Look up layout & grid rules**: Read [page-architecture.md](./references/page-architecture.md) before designing or auditing any desktop page layout.
4. **Visual reference**: Open [web-design-spec.html](./resources/web-design-spec.html) or run `pnpm dev` in the monorepo to inspect live interactive playgrounds and all 5 standard page previews.
