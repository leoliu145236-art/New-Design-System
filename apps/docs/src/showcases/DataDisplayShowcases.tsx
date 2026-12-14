import { useState } from "react";
import {
  Avatar,
  Badge,
  type BadgeColor,
  type BadgePlacement,
  type BadgeSize,
  type BadgeVariant,
  Button,
  Card,
  Chip,
  type ChipColor,
  type ChipSize,
  type ChipVariant,
  Table,
  type TableKey,
  type TableSelectionMode,
  type TableVariant,
} from "@next-design/react";
import { Bell, CheckCircle2, Clock, RotateCcw, SlidersHorizontal, Sparkles } from "lucide-react";

const SEMANTIC_COLORS: ReadonlyArray<BadgeColor> = [
  "default",
  "accent",
  "success",
  "warning",
  "danger",
];

const BADGE_PLACEMENTS: ReadonlyArray<BadgePlacement> = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
];

const CHIP_VARIANTS: ReadonlyArray<ChipVariant> = [
  "primary",
  "secondary",
  "tertiary",
  "soft",
];

export function BadgeShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgColor, setPgColor] = useState<BadgeColor>("danger");
  const [pgVariant, setPgVariant] = useState<BadgeVariant>("primary");
  const [pgSize, setPgSize] = useState<BadgeSize>("md");
  const [pgPlacement, setPgPlacement] = useState<BadgePlacement>("top-right");
  const [pgIsDot, setPgIsDot] = useState(false);

  const resetPlayground = () => {
    setPgColor("danger");
    setPgVariant("primary");
    setPgSize("md");
    setPgPlacement("top-right");
    setPgIsDot(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Badge 徽标</h2>
          <p className="docs-section-header__desc">
            用于角标数字提醒、圆点状态指示与语义标签，支持 <code>Badge.Anchor</code>{" "}
            定位容器与 <code>Badge.Label</code> 组合结构。
          </p>
        </div>
        <Badge tone="primary">Data Display</Badge>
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
            <Badge.Anchor>
              <Avatar size="lg" color="accent" variant="soft">
                <Avatar.Fallback>LW</Avatar.Fallback>
              </Avatar>
              <Badge
                color={pgColor}
                variant={pgVariant}
                size={pgSize}
                placement={pgPlacement}
              >
                {pgIsDot ? undefined : "5"}
              </Badge>
            </Badge.Anchor>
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
                  <span className="docs-playground__prop-label">color</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {SEMANTIC_COLORS.map((c) => (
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

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">variant</span>
                  <div className="docs-playground__segmented docs-playground__segmented--3">
                    {(["primary", "secondary", "soft"] as const).map((v) => (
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

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">placement</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {BADGE_PLACEMENTS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        className={
                          pgPlacement === p
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)" }}
                        onClick={() => setPgPlacement(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">圆点模式</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换圆点模式"
                    aria-checked={pgIsDot}
                    className="docs-playground__switch"
                    onClick={() => setPgIsDot((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 锚点角标 */}
      <Card title="1. 锚点角标与圆点" extra={<Badge>Badge.Anchor</Badge>}>
        <p className="docs-card-desc">
          将目标元素包裹在 <code>Badge.Anchor</code> 中，省略 <code>Badge</code> 子节点即可呈现圆点提示。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ gap: "28px", alignItems: "center", flexWrap: "wrap" }}>
            <Badge.Anchor>
              <Button variant="secondary" size="sm" aria-label="消息通知">
                <Bell size={16} aria-hidden="true" />
              </Button>
              <Badge color="danger">9+</Badge>
            </Badge.Anchor>

            <Badge.Anchor>
              <Avatar color="accent" variant="soft">
                <Avatar.Fallback>CZ</Avatar.Fallback>
              </Avatar>
              <Badge color="success" placement="bottom-right" />
            </Badge.Anchor>

            <Badge.Anchor>
              <Avatar color="default">
                <Avatar.Fallback>ZM</Avatar.Fallback>
              </Avatar>
              <Badge color="warning" placement="top-left" size="sm">
                VIP
              </Badge>
            </Badge.Anchor>
          </div>
        </div>
      </Card>

      {/* 2. 行内语义徽标 */}
      <Card title="2. 行内语义徽标" extra={<Badge>Inline</Badge>}>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ gap: "10px", flexWrap: "wrap" }}>
            {SEMANTIC_COLORS.map((c) => (
              <Badge key={c} color={c} variant="soft">
                {c}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

export function ChipShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgColor, setPgColor] = useState<ChipColor>("accent");
  const [pgVariant, setPgVariant] = useState<ChipVariant>("soft");
  const [pgSize, setPgSize] = useState<ChipSize>("md");
  const [pgShowIcon, setPgShowIcon] = useState(true);

  const resetPlayground = () => {
    setPgColor("accent");
    setPgVariant("soft");
    setPgSize("md");
    setPgShowIcon(true);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Chip 纸片</h2>
          <p className="docs-section-header__desc">
            紧凑型实体与状态标签组件，支持 <code>Chip.Label</code> 组合结构、4 种表面变体与 5 种语义色。
          </p>
        </div>
        <Badge tone="primary">Data Display</Badge>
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
            <Chip color={pgColor} variant={pgVariant} size={pgSize}>
              {pgShowIcon && <Sparkles size={13} aria-hidden="true" />}
              <Chip.Label>设计规范 2.0</Chip.Label>
            </Chip>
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
                    {CHIP_VARIANTS.map((v) => (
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

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">color</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {SEMANTIC_COLORS.map((c) => (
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
                  <span className="docs-playground__prop-label">前置图标</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换前置图标"
                    aria-checked={pgShowIcon}
                    className="docs-playground__switch"
                    onClick={() => setPgShowIcon((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 变体矩阵 */}
      <Card title="1. 变体与语义色" extra={<Badge>4 Variants × 5 Colors</Badge>}>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ gap: "12px", alignItems: "center" }}>
            {CHIP_VARIANTS.map((v) => (
              <div key={v} className="docs-row" style={{ gap: "8px", flexWrap: "wrap" }}>
                {SEMANTIC_COLORS.map((c) => (
                  <Chip key={`${v}-${c}`} variant={v} color={c}>
                    {v} / {c}
                  </Chip>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* 2. 带状态图标 */}
      <Card title="2. 状态标签组合" extra={<Badge>With Icons</Badge>}>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ gap: "10px", flexWrap: "wrap" }}>
            <Chip color="success" variant="soft">
              <CheckCircle2 size={13} aria-hidden="true" />
              <Chip.Label>已发布</Chip.Label>
            </Chip>
            <Chip color="warning" variant="soft">
              <Clock size={13} aria-hidden="true" />
              <Chip.Label>审核中</Chip.Label>
            </Chip>
            <Chip color="danger" variant="primary">
              <Chip.Label>高优先级</Chip.Label>
            </Chip>
          </div>
        </div>
      </Card>
    </div>
  );
}

interface MemberRow {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "active" | "pending" | "paused";
  tasks: number;
}

const INITIAL_MEMBERS: MemberRow[] = [
  { id: "m1", name: "林语微", role: "设计系统负责人", department: "体验设计部", status: "active", tasks: 18 },
  { id: "m2", name: "陈子昂", role: "前端架构师", department: "基础平台部", status: "active", tasks: 24 },
  { id: "m3", name: "周明远", role: "交互设计师", department: "体验设计部", status: "pending", tasks: 9 },
  { id: "m4", name: "苏清禾", role: "产品经理", department: "企业协作组", status: "active", tasks: 15 },
  { id: "m5", name: "顾怀川", role: "质量工程师", department: "研发效能部", status: "paused", tasks: 6 },
];

function renderMemberStatus(status: MemberRow["status"]) {
  if (status === "active") {
    return (
      <Chip size="sm" color="success" variant="soft">
        在线
      </Chip>
    );
  }
  if (status === "pending") {
    return (
      <Chip size="sm" color="warning" variant="soft">
        待激活
      </Chip>
    );
  }
  return (
    <Chip size="sm" color="default" variant="tertiary">
      休假中
    </Chip>
  );
}

export function TableShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgVariant, setPgVariant] = useState<TableVariant>("primary");
  const [pgSelectionMode, setPgSelectionMode] = useState<TableSelectionMode>("multiple");
  const [pgStriped, setPgStriped] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<Set<TableKey>>(new Set(["m1"]));

  const resetPlayground = () => {
    setPgVariant("primary");
    setPgSelectionMode("multiple");
    setPgStriped(false);
    setSelectedKeys(new Set(["m1"]));
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Table 表格</h2>
          <p className="docs-section-header__desc">
            结构化数据展示表格，采用 <code>Table.ScrollContainer</code> /{" "}
            <code>Table.Content</code> / <code>Table.Header</code> /{" "}
            <code>Table.Column</code> / <code>Table.Body</code> / <code>Table.Row</code> /{" "}
            <code>Table.Cell</code> / <code>Table.Footer</code> 组合结构，支持列排序、行选中、斑马纹与空态。
          </p>
        </div>
        <Badge tone="primary">Data Display</Badge>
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

          <div className="docs-playground__canvas" style={{ padding: "20px" }}>
            <Table variant={pgVariant}>
              <Table.ScrollContainer>
                <Table.Content
                  aria-label="团队成员列表"
                  selectionMode={pgSelectionMode}
                  selectedKeys={selectedKeys}
                  onSelectionChange={setSelectedKeys}
                  isStriped={pgStriped}
                  disabledKeys={["m5"]}
                >
                  <Table.Header>
                    <Table.Column id="name" isRowHeader>
                      成员
                    </Table.Column>
                    <Table.Column id="role">角色</Table.Column>
                    <Table.Column id="department">部门</Table.Column>
                    <Table.Column id="status">状态</Table.Column>
                    <Table.Column id="tasks" align="right">
                      负责任务数
                    </Table.Column>
                  </Table.Header>
                  <Table.Body>
                    {INITIAL_MEMBERS.map((row) => (
                      <Table.Row key={row.id} id={row.id}>
                        <Table.Cell>
                          <span style={{ fontWeight: 500 }}>{row.name}</span>
                        </Table.Cell>
                        <Table.Cell>{row.role}</Table.Cell>
                        <Table.Cell>{row.department}</Table.Cell>
                        <Table.Cell>{renderMemberStatus(row.status)}</Table.Cell>
                        <Table.Cell align="right">
                          <span style={{ fontFamily: "var(--font-family-number)" }}>
                            {row.tasks}
                          </span>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
              <Table.Footer>
                <span>
                  共 {INITIAL_MEMBERS.length} 位成员
                  {pgSelectionMode !== "none" ? ` · 已选 ${selectedKeys.size} 项` : ""}
                </span>
                {pgSelectionMode !== "none" && selectedKeys.size > 0 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setSelectedKeys(new Set())}
                  >
                    清空选择
                  </Button>
                )}
              </Table.Footer>
            </Table>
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
                  <span className="docs-playground__prop-label">selectionMode</span>
                  <div className="docs-playground__segmented docs-playground__segmented--3">
                    {(["none", "single", "multiple"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={
                          pgSelectionMode === m
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgSelectionMode(m)}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isStriped</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换斑马纹"
                    aria-checked={pgStriped}
                    className="docs-playground__switch"
                    onClick={() => setPgStriped((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 1. 空状态 */}
      <Card title="1. 空数据状态" extra={<Badge>Empty State</Badge>}>
        <p className="docs-card-desc">
          当 <code>Table.Body</code> 无数据行时，自动展示 <code>emptyContent</code> 空态提示。
        </p>
        <div className="docs-demo-stage">
          <Table>
            <Table.ScrollContainer>
              <Table.Content aria-label="空状态示例表">
                <Table.Header>
                  <Table.Column>工单编号</Table.Column>
                  <Table.Column>标题</Table.Column>
                  <Table.Column>状态</Table.Column>
                  <Table.Column align="right">更新时间</Table.Column>
                </Table.Header>
                <Table.Body emptyContent="当前筛选条件下暂无工单记录" />
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>
      </Card>
    </div>
  );
}
