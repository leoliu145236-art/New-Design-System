import { useState } from "react";
import {
  Autocomplete,
  type AutocompleteSelectionMode,
  type AutocompleteSize,
  type AutocompleteVariant,
  Badge,
  Card,
  ComboBox,
  type ComboBoxSize,
  type ComboBoxVariant,
  Description,
  FieldError,
  Label,
  ListBox,
  Select,
  type SelectSelectionMode,
  type SelectSize,
  type SelectVariant,
} from "@next-design/react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

const REGION_OPTIONS = [
  { id: "cn-east", label: "华东（上海）", desc: "主数据中心 · 低延迟" },
  { id: "cn-north", label: "华北（北京）", desc: "政企合规可用区" },
  { id: "cn-south", label: "华南（深圳）", desc: "跨境边缘节点" },
  { id: "ap-sg", label: "亚太（新加坡）", desc: "海外业务主集群" },
  { id: "us-west", label: "北美（硅谷）", desc: "全球多活灾备" },
];

const FRAMEWORK_OPTIONS = [
  { id: "react", label: "React 19", desc: "现代声明式前端框架" },
  { id: "vite", label: "Vite 8", desc: "极速构建与热更新工具" },
  { id: "ts", label: "TypeScript", desc: "强类型工程化语言" },
  { id: "nextjs", label: "Next.js", desc: "全栈 React 应用框架" },
  { id: "tailwind", label: "Tailwind CSS", desc: "原子化样式体系" },
  { id: "storybook", label: "Storybook", desc: "组件文档与可视化调试" },
];

export function AutocompleteShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgMode, setPgMode] = useState<AutocompleteSelectionMode>("single");
  const [pgVariant, setPgVariant] = useState<AutocompleteVariant>("primary");
  const [pgSize, setPgSize] = useState<AutocompleteSize>("md");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgMode("single");
    setPgVariant("primary");
    setPgSize("md");
    setPgDisabled(false);
    setPgInvalid(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Autocomplete 自动完成</h2>
          <p className="docs-section-header__desc">
            带内置搜索过滤面板的选择器，采用 <code>Autocomplete.Trigger</code> /{" "}
            <code>Autocomplete.Value</code> / <code>Autocomplete.ClearButton</code> /{" "}
            <code>Autocomplete.Popover</code> / <code>Autocomplete.Filter</code>{" "}
            组合结构，适合选项较多的单选与多选场景。
          </p>
        </div>
        <Badge tone="primary">Pickers</Badge>
      </div>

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

          <div className="docs-playground__canvas" style={{ minHeight: "260px", alignItems: "flex-start", paddingTop: "32px" }}>
            <Autocomplete
              key={pgMode}
              selectionMode={pgMode}
              variant={pgVariant}
              size={pgSize}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              defaultSelectedKey={pgMode === "single" ? "react" : undefined}
              defaultSelectedKeys={pgMode === "multiple" ? ["react", "ts"] : undefined}
              placeholder="搜索并选择技术栈..."
            >
              <Label>技术栈标签</Label>
              <Autocomplete.Trigger>
                <Autocomplete.Value />
                <Autocomplete.ClearButton />
                <Autocomplete.Indicator />
              </Autocomplete.Trigger>
              {pgInvalid ? (
                <FieldError>请至少选择一项有效技术栈</FieldError>
              ) : (
                <Description>点击展开后可直接键入关键字实时筛选</Description>
              )}
              <Autocomplete.Popover>
                <Autocomplete.Filter searchPlaceholder="搜索技术栈...">
                  <ListBox>
                    {FRAMEWORK_OPTIONS.map((item) => (
                      <ListBox.Item
                        key={item.id}
                        id={item.id}
                        textValue={item.label}
                        description={item.desc}
                      >
                        {item.label}
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Autocomplete.Filter>
              </Autocomplete.Popover>
            </Autocomplete>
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
                  <div className="docs-playground__segmented docs-playground__segmented--2">
                    {(["single", "multiple"] as const).map((m) => (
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

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented docs-playground__segmented--2">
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换禁用"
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
                    aria-label="切换校验失败"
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

      <Card title="1. 自定义选中值展示（Render Prop）" extra={<Badge>Custom Value</Badge>}>
        <p className="docs-card-desc">
          <code>Autocomplete.Value</code> 支持传入函数子节点，灵活渲染已选数量徽标或自定义标签。
        </p>
        <div className="docs-demo-stage" style={{ minHeight: "140px", alignItems: "flex-start" }}>
          <Autocomplete
            selectionMode="multiple"
            defaultSelectedKeys={["cn-east", "ap-sg"]}
            placeholder="请选择发布区域"
          >
            <Label>多区域发布</Label>
            <Autocomplete.Trigger>
              <Autocomplete.Value>
                {({ selectedLabels, isPlaceholder }) =>
                  isPlaceholder ? (
                    "请选择发布区域"
                  ) : (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <span>{selectedLabels[0]}</span>
                      {selectedLabels.length > 1 && (
                        <Badge tone="primary">+{selectedLabels.length - 1}</Badge>
                      )}
                    </span>
                  )
                }
              </Autocomplete.Value>
              <Autocomplete.ClearButton />
              <Autocomplete.Indicator />
            </Autocomplete.Trigger>
            <Autocomplete.Popover>
              <Autocomplete.Filter searchPlaceholder="搜索区域名称...">
                <ListBox>
                  {REGION_OPTIONS.map((r) => (
                    <ListBox.Item key={r.id} id={r.id} textValue={r.label}>
                      {r.label}
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Autocomplete.Filter>
            </Autocomplete.Popover>
          </Autocomplete>
        </div>
      </Card>
    </div>
  );
}

export function ComboBoxShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgVariant, setPgVariant] = useState<ComboBoxVariant>("primary");
  const [pgSize, setPgSize] = useState<ComboBoxSize>("md");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgVariant("primary");
    setPgSize("md");
    setPgDisabled(false);
    setPgInvalid(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ComboBox 组合框</h2>
          <p className="docs-section-header__desc">
            将行内文本输入与可筛选下拉列表结合，采用 <code>ComboBox.InputGroup</code> /{" "}
            <code>ComboBox.Input</code> / <code>ComboBox.ClearButton</code> /{" "}
            <code>ComboBox.Trigger</code> / <code>ComboBox.Popover</code> 组合结构。
          </p>
        </div>
        <Badge tone="primary">Pickers</Badge>
      </div>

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

          <div className="docs-playground__canvas" style={{ minHeight: "260px", alignItems: "flex-start", paddingTop: "32px" }}>
            <ComboBox
              variant={pgVariant}
              size={pgSize}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              defaultSelectedKey="cn-east"
              placeholder="输入关键字搜索部署区域..."
            >
              <Label>部署区域</Label>
              <ComboBox.InputGroup>
                <ComboBox.Input />
                <ComboBox.ClearButton />
                <ComboBox.Trigger />
              </ComboBox.InputGroup>
              {pgInvalid ? (
                <FieldError>请选择有效的可用区</FieldError>
              ) : (
                <Description>支持直接输入筛选，或点击右侧箭头查看全部选项</Description>
              )}
              <ComboBox.Popover>
                <ListBox>
                  {REGION_OPTIONS.map((r) => (
                    <ListBox.Item
                      key={r.id}
                      id={r.id}
                      textValue={r.label}
                      description={r.desc}
                    >
                      {r.label}
                    </ListBox.Item>
                  ))}
                </ListBox>
              </ComboBox.Popover>
            </ComboBox>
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
                  <div className="docs-playground__segmented docs-playground__segmented--2">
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换禁用"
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
                    aria-label="切换校验失败"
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

      <Card title="1. 分组选项" extra={<Badge>With Sections</Badge>}>
        <p className="docs-card-desc">
          可在 <code>ComboBox.Popover</code> 内组合 <code>ListBox.Section</code> 对候选项进行分类。
        </p>
        <div className="docs-demo-stage" style={{ minHeight: "140px", alignItems: "flex-start" }}>
          <ComboBox placeholder="搜索前端工具...">
            <Label>工程化工具</Label>
            <ComboBox.InputGroup>
              <ComboBox.Input />
              <ComboBox.ClearButton />
              <ComboBox.Trigger />
            </ComboBox.InputGroup>
            <ComboBox.Popover>
              <ListBox>
                <ListBox.Section title="核心框架">
                  <ListBox.Item id="react" textValue="React 19">React 19</ListBox.Item>
                  <ListBox.Item id="nextjs" textValue="Next.js">Next.js</ListBox.Item>
                </ListBox.Section>
                <ListBox.Section title="构建与样式">
                  <ListBox.Item id="vite" textValue="Vite 8">Vite 8</ListBox.Item>
                  <ListBox.Item id="tailwind" textValue="Tailwind CSS">Tailwind CSS</ListBox.Item>
                </ListBox.Section>
              </ListBox>
            </ComboBox.Popover>
          </ComboBox>
        </div>
      </Card>
    </div>
  );
}

export function SelectShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgMode, setPgMode] = useState<SelectSelectionMode>("single");
  const [pgVariant, setPgVariant] = useState<SelectVariant>("primary");
  const [pgSize, setPgSize] = useState<SelectSize>("md");
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgInvalid, setPgInvalid] = useState(false);

  const resetPlayground = () => {
    setPgMode("single");
    setPgVariant("primary");
    setPgSize("md");
    setPgDisabled(false);
    setPgInvalid(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Select 选择器</h2>
          <p className="docs-section-header__desc">
            标准下拉选择器，采用 <code>Select.Trigger</code> / <code>Select.Value</code> /{" "}
            <code>Select.ClearButton</code> / <code>Select.Indicator</code> /{" "}
            <code>Select.Popover</code> 组合结构，支持单选、多选与表单校验状态。
          </p>
        </div>
        <Badge tone="primary">Pickers</Badge>
      </div>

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

          <div className="docs-playground__canvas" style={{ minHeight: "260px", alignItems: "flex-start", paddingTop: "32px" }}>
            <Select
              key={pgMode}
              selectionMode={pgMode}
              variant={pgVariant}
              size={pgSize}
              isDisabled={pgDisabled}
              isInvalid={pgInvalid}
              defaultSelectedKey={pgMode === "single" ? "cn-east" : undefined}
              defaultSelectedKeys={pgMode === "multiple" ? ["cn-east", "cn-south"] : undefined}
              placeholder="请选择部署区域"
            >
              <Label>部署区域</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.ClearButton />
                <Select.Indicator />
              </Select.Trigger>
              {pgInvalid ? (
                <FieldError>请选择至少一个目标集群</FieldError>
              ) : (
                <Description>用于确定新实例的默认机房位置</Description>
              )}
              <Select.Popover>
                <ListBox>
                  {REGION_OPTIONS.map((r) => (
                    <ListBox.Item
                      key={r.id}
                      id={r.id}
                      textValue={r.label}
                      description={r.desc}
                    >
                      {r.label}
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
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
                  <div className="docs-playground__segmented docs-playground__segmented--2">
                    {(["single", "multiple"] as const).map((m) => (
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

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented docs-playground__segmented--2">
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isDisabled</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换禁用"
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
                    aria-label="切换校验失败"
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

      <Card title="1. 尺寸对比" extra={<Badge>3 Sizes</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>（32px）、<code>md</code>（36px）、<code>lg</code>（40px）三档高度，与表单控件规范严格对齐。
        </p>
        <div className="docs-demo-stage" style={{ minHeight: "140px", alignItems: "flex-start" }}>
          <div className="docs-row" style={{ gap: "16px", flexWrap: "wrap", alignItems: "flex-end" }}>
            {(["sm", "md", "lg"] as const).map((s) => (
              <Select key={s} size={s} defaultSelectedKey="cn-east" style={{ width: "200px" }}>
                <Label>尺寸：{s}</Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    {REGION_OPTIONS.map((r) => (
                      <ListBox.Item key={r.id} id={r.id} textValue={r.label}>
                        {r.label}
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
