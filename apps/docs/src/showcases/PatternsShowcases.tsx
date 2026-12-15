import { useMemo, useState } from "react";
import { AiClusterPage } from "./AiClusterPage";
import { IotRechargePage } from "./IotRechargePage";
import {
  AppShell,
  DashboardPage,
  DetailPage,
  FormPage,
  ListPage,
  PageHeader,
  SettingsPage,
} from "@next-design/patterns";
import {
  Alert,
  AlertDialog,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  CheckboxGroup,
  Chip,
  DateField,
  DatePicker,
  Drawer,
  Fieldset,
  Form,
  Input,
  Label,
  ListBox,
  Meter,
  NumberField,
  Pagination,
  ProgressBar,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  Separator,
  Surface,
  Switch,
  Table,
  type TableKey,
  Tabs,
  TextArea,
  Toolbar,
  Tooltip,
} from "@next-design/react";
import {
  Activity,
  ArrowLeft,
  Bell,
  Check,
  Copy,
  Cpu,
  DollarSign,
  Download,
  ExternalLink,
  Eye,
  FileEdit,
  FileText,
  LayoutDashboard,
  ListFilter,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  Wifi,
} from "lucide-react";

export type PatternTemplateId = "dashboard" | "list" | "form" | "detail" | "settings" | "ai-cluster" | "iot-recharge";

interface ServiceItem {
  id: string;
  code: string;
  name: string;
  region: string;
  owner: string;
  ownerInitials: string;
  ownerEmail: string;
  ownerColor: "accent" | "success" | "warning" | "danger" | "default";
  status: "running" | "deploying" | "warning";
  qps: string;
  updatedAt: string;
}

const SERVICE_ROWS: ServiceItem[] = [
  { id: "svc-01", code: "#4586936", name: "auth-gateway", region: "华东（上海）", owner: "林语微", ownerInitials: "LW", ownerEmail: "linyuwei@next.io", ownerColor: "accent", status: "running", qps: "12,480", updatedAt: "2026-12-14 14:20" },
  { id: "svc-02", code: "#4586937", name: "billing-core", region: "华北（北京）", owner: "陈子昂", ownerInitials: "CZ", ownerEmail: "chenziang@next.io", ownerColor: "danger", status: "running", qps: "4,920", updatedAt: "2026-12-14 13:45" },
  { id: "svc-03", code: "#4586933", name: "workflow-engine", region: "华南（深圳）", owner: "周明远", ownerInitials: "ZM", ownerEmail: "zhoumingyuan@next.io", ownerColor: "accent", status: "deploying", qps: "2,150", updatedAt: "2026-12-14 11:30" },
  { id: "svc-04", code: "#4586932", name: "search-indexer", region: "亚太（新加坡）", owner: "苏清禾", ownerInitials: "SQ", ownerEmail: "suqinghe@next.io", ownerColor: "warning", status: "warning", qps: "8,760", updatedAt: "2026-12-14 09:15" },
  { id: "svc-05", code: "#4586935", name: "notify-dispatcher", region: "华东（上海）", owner: "顾怀川", ownerInitials: "GH", ownerEmail: "guhuaichuan@next.io", ownerColor: "success", status: "running", qps: "6,310", updatedAt: "2026-12-13 22:10" },
  { id: "svc-06", code: "#4586934", name: "order-settlement", region: "华北（北京）", owner: "许知行", ownerInitials: "XZ", ownerEmail: "xuzhixing@next.io", ownerColor: "accent", status: "running", qps: "9,140", updatedAt: "2026-12-13 19:50" },
  { id: "svc-07", code: "#4586931", name: "audit-log-collector", region: "华南（深圳）", owner: "沈清晏", ownerInitials: "SQ", ownerEmail: "shenqingyan@next.io", ownerColor: "success", status: "running", qps: "15,200", updatedAt: "2026-12-13 17:25" },
  { id: "svc-08", code: "#4586930", name: "analytics-pipeline", region: "亚太（新加坡）", owner: "陆沉舟", ownerInitials: "LC", ownerEmail: "luchenzhou@next.io", ownerColor: "warning", status: "deploying", qps: "5,480", updatedAt: "2026-12-13 15:40" },
  { id: "svc-09", code: "#4586929", name: "file-storage-proxy", region: "华东（上海）", owner: "程星野", ownerInitials: "CX", ownerEmail: "chengxingye@next.io", ownerColor: "default", status: "running", qps: "7,820", updatedAt: "2026-12-13 11:05" },
  { id: "svc-10", code: "#4586928", name: "webhook-relay", region: "北美（硅谷）", owner: "温知夏", ownerInitials: "WZ", ownerEmail: "wenzhixia@next.io", ownerColor: "danger", status: "warning", qps: "3,690", updatedAt: "2026-12-12 20:15" },
  { id: "svc-11", code: "#4586927", name: "tenant-directory", region: "华北（北京）", owner: "江亦白", ownerInitials: "JY", ownerEmail: "jiangyibai@next.io", ownerColor: "accent", status: "running", qps: "4,310", updatedAt: "2026-12-12 16:30" },
  { id: "svc-12", code: "#4586926", name: "metrics-aggregator", region: "华南（深圳）", owner: "谢云舒", ownerInitials: "XY", ownerEmail: "xieyunshu@next.io", ownerColor: "success", status: "running", qps: "11,050", updatedAt: "2026-12-12 10:12" },
];

function ServiceStatusChip({ status }: { status: ServiceItem["status"] }) {
  if (status === "running") {
    return (
      <Chip size="sm" color="success" variant="soft">
        运行中
      </Chip>
    );
  }
  if (status === "deploying") {
    return (
      <Chip size="sm" color="accent" variant="soft">
        发布中
      </Chip>
    );
  }
  return (
    <Chip size="sm" color="warning" variant="soft">
      负载预警
    </Chip>
  );
}

const LIST_PAGE_SIZE = 8;

function ListPageDemo() {
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedKeys, setSelectedKeys] = useState<Set<TableKey>>(new Set());
  const [page, setPage] = useState(1);
  const [detailItem, setDetailItem] = useState<ServiceItem | null>(null);
  const [pendingDeleteItem, setPendingDeleteItem] = useState<ServiceItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [rows, setRows] = useState<ServiceItem[]>(SERVICE_ROWS);

  const handleCopyCode = (id: string, code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(code);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1500);
  };

  const handleConfirmDelete = () => {
    if (!pendingDeleteItem) return;
    const targetId = pendingDeleteItem.id;
    setRows((prev) => prev.filter((item) => item.id !== targetId));
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      next.delete(targetId);
      return next;
    });
    setPendingDeleteItem(null);
  };

  const filtered = useMemo(() => {
    return rows.filter((row) => {
      const q = keyword.trim().toLowerCase();
      const matchKeyword =
        !q ||
        row.name.toLowerCase().includes(q) ||
        row.code.toLowerCase().includes(q) ||
        row.owner.includes(keyword.trim());
      const matchStatus = statusFilter === "all" || row.status === statusFilter;
      return matchKeyword && matchStatus;
    });
  }, [keyword, rows, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / LIST_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedRows = useMemo(() => {
    const start = (safePage - 1) * LIST_PAGE_SIZE;
    return filtered.slice(start, start + LIST_PAGE_SIZE);
  }, [filtered, safePage]);

  return (
    <>
      <ListPage
        header={
          <PageHeader
            title="微服务实例列表"
            subtitle="统一管理各可用区核心服务的运行状态、流量指标与发布操作。"
            status={<Badge tone="success">运行正常</Badge>}
            actions={
              <>
                <Button variant="secondary" size="sm">
                  <Download size={14} aria-hidden="true" />
                  导出清单
                </Button>
                <Button variant="primary" size="sm">
                  <Plus size={14} aria-hidden="true" />
                  新建服务
                </Button>
              </>
            }
          />
        }
        filters={
          <>
            <SearchField
              size="sm"
              value={keyword}
              onChange={setKeyword}
              aria-label="搜索服务名称或负责人"
              style={{ width: "240px" }}
            >
              <Label>关键字</Label>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="服务名 / 负责人..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>

            <Select
              size="sm"
              selectedKey={statusFilter}
              onChange={(key) => setStatusFilter(String(key ?? "all"))}
              style={{ width: "180px" }}
            >
              <Label>运行状态</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="all" textValue="全部状态">全部状态</ListBox.Item>
                  <ListBox.Item id="running" textValue="运行中">运行中</ListBox.Item>
                  <ListBox.Item id="deploying" textValue="发布中">发布中</ListBox.Item>
                  <ListBox.Item id="warning" textValue="负载预警">负载预警</ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>

            <Button
              size="sm"
              variant="tertiary"
              onClick={() => {
                setKeyword("");
                setStatusFilter("all");
              }}
            >
              <RefreshCw size={14} aria-hidden="true" />
              重置筛选
            </Button>
          </>
        }
        toolbar={
          <>
            <span style={{ fontSize: "13px", color: "var(--color-text-secondary)" }}>
              共 {filtered.length} 条记录
              {selectedKeys.size > 0 ? ` · 已勾选 ${selectedKeys.size} 项` : ""}
            </span>
            <Toolbar aria-label="列表操作栏">
              <Button size="sm" variant="secondary" disabled={selectedKeys.size === 0}>
                批量重启
              </Button>
              <Button
                size="sm"
                variant="ghost"
                disabled={selectedKeys.size === 0}
                onClick={() => setSelectedKeys(new Set())}
              >
                取消勾选
              </Button>
            </Toolbar>
          </>
        }
        footer={
          <>
            <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
              第 {safePage} / {totalPages} 页 · 每页 {LIST_PAGE_SIZE} 条
            </span>
            <Pagination size="sm">
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous
                    isDisabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  />
                </Pagination.Item>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Pagination.Item key={p}>
                    <Pagination.Link isActive={safePage === p} onClick={() => setPage(p)}>
                      {p}
                    </Pagination.Link>
                  </Pagination.Item>
                ))}
                <Pagination.Item>
                  <Pagination.Next
                    isDisabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  />
                </Pagination.Item>
              </Pagination.Content>
            </Pagination>
          </>
        }
      >
        <Table variant="secondary">
          <Table.ScrollContainer>
            <Table.Content
              aria-label="微服务列表"
              selectionMode="multiple"
              selectedKeys={selectedKeys}
              onSelectionChange={setSelectedKeys}
            >
              <Table.Header>
                <Table.Column id="code">服务编号</Table.Column>
                <Table.Column id="owner" isRowHeader>负责人</Table.Column>
                <Table.Column id="name">服务名称</Table.Column>
                <Table.Column id="region">可用区</Table.Column>
                <Table.Column id="status">状态</Table.Column>
                <Table.Column id="action" align="right">操作</Table.Column>
              </Table.Header>
              <Table.Body emptyContent="没有匹配的微服务记录">
                {pagedRows.map((row) => (
                  <Table.Row key={row.id} id={row.id}>
                    <Table.Cell>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span
                          style={{
                            fontWeight: 500,
                            fontFamily: "var(--font-family-number)",
                            color: "var(--color-text-primary)",
                          }}
                        >
                          {row.code}
                        </span>
                        <Tooltip delay={0} closeDelay={0}>
                          <Tooltip.Trigger>
                            <button
                              type="button"
                              aria-label={`复制编号 ${row.code}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopyCode(row.id, row.code);
                              }}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "22px",
                                height: "22px",
                                padding: 0,
                                border: "none",
                                borderRadius: "var(--radius-sm)",
                                background: "transparent",
                                color:
                                  copiedId === row.id
                                    ? "var(--color-functional-success-default)"
                                    : "var(--color-text-tertiary)",
                                cursor: "pointer",
                              }}
                            >
                              {copiedId === row.id ? (
                                <Check size={13} aria-hidden="true" />
                              ) : (
                                <Copy size={13} aria-hidden="true" />
                              )}
                            </button>
                          </Tooltip.Trigger>
                          <Tooltip.Content placement="top" showArrow>
                            {copiedId === row.id ? "已复制" : "复制编号"}
                          </Tooltip.Content>
                        </Tooltip>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                        <Avatar size="sm" color={row.ownerColor} variant="soft">
                          <Avatar.Fallback>{row.ownerInitials}</Avatar.Fallback>
                        </Avatar>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                          <span style={{ fontWeight: 500, fontSize: "13px", lineHeight: "18px", color: "var(--color-text-primary)" }}>
                            {row.owner}
                          </span>
                          <span style={{ fontSize: "12px", lineHeight: "16px", color: "var(--color-text-tertiary)" }}>
                            {row.ownerEmail}
                          </span>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <span style={{ fontWeight: 500 }}>{row.name}</span>
                    </Table.Cell>
                    <Table.Cell>{row.region}</Table.Cell>
                    <Table.Cell>
                      <ServiceStatusChip status={row.status} />
                    </Table.Cell>
                    <Table.Cell align="right">
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Tooltip delay={0} closeDelay={0}>
                          <Tooltip.Trigger>
                            <Button
                              size="sm"
                              iconOnly
                              variant="tertiary"
                              aria-label="查看详情"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDetailItem(row);
                              }}
                            >
                              <Eye size={14} aria-hidden="true" />
                            </Button>
                          </Tooltip.Trigger>
                          <Tooltip.Content placement="top" showArrow>
                            查看详情
                          </Tooltip.Content>
                        </Tooltip>

                        <Tooltip delay={0} closeDelay={0}>
                          <Tooltip.Trigger>
                            <Button
                              size="sm"
                              iconOnly
                              variant="tertiary"
                              aria-label="编辑服务"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDetailItem(row);
                              }}
                            >
                              <Pencil size={14} aria-hidden="true" />
                            </Button>
                          </Tooltip.Trigger>
                          <Tooltip.Content placement="top" showArrow>
                            编辑
                          </Tooltip.Content>
                        </Tooltip>

                        <Tooltip delay={0} closeDelay={0}>
                          <Tooltip.Trigger>
                            <Button
                              size="sm"
                              iconOnly
                              variant="danger-light"
                              aria-label="删除服务"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPendingDeleteItem(row);
                              }}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </Button>
                          </Tooltip.Trigger>
                          <Tooltip.Content placement="top" showArrow>
                            删除
                          </Tooltip.Content>
                        </Tooltip>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </ListPage>

      <Drawer
        isOpen={detailItem !== null}
        onOpenChange={(open) => {
          if (!open) setDetailItem(null);
        }}
      >
        <Drawer.Backdrop>
          <Drawer.Content placement="right" size="md">
            <Drawer.Dialog>
              <Drawer.Header>
                <Drawer.Heading>{detailItem?.name ?? "服务详情"}</Drawer.Heading>
                <Drawer.CloseTrigger />
              </Drawer.Header>
              <Drawer.Body>
                {detailItem && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <Surface variant="secondary" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span style={{ color: "var(--color-text-secondary)" }}>部署区域</span>
                        <span>{detailItem.region}</span>
                      </div>
                      <Separator variant="secondary" />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span style={{ color: "var(--color-text-secondary)" }}>负责人</span>
                        <span>{detailItem.owner}</span>
                      </div>
                      <Separator variant="secondary" />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span style={{ color: "var(--color-text-secondary)" }}>峰值 QPS</span>
                        <span style={{ fontFamily: "var(--font-family-number)" }}>{detailItem.qps}</span>
                      </div>
                      <Separator variant="secondary" />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span style={{ color: "var(--color-text-secondary)" }}>最近更新</span>
                        <span>{detailItem.updatedAt}</span>
                      </div>
                    </Surface>
                  </div>
                )}
              </Drawer.Body>
              <Drawer.Footer>
                <Button variant="secondary" onClick={() => setDetailItem(null)}>
                  关闭
                </Button>
                <Button variant="primary" onClick={() => setDetailItem(null)}>
                  触发灰度发布
                </Button>
              </Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>

      <AlertDialog
        isOpen={pendingDeleteItem !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDeleteItem(null);
        }}
      >
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog>
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading>确认删除该微服务？</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                {pendingDeleteItem && (
                  <>
                    即将从列表中移除服务 <strong>{pendingDeleteItem.name}</strong>（编号{" "}
                    <code>{pendingDeleteItem.code}</code>），此操作将停止关联路由且不可恢复。
                  </>
                )}
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button variant="tertiary" onClick={() => setPendingDeleteItem(null)}>
                  取消
                </Button>
                <Button variant="danger" onClick={handleConfirmDelete}>
                  确认删除
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </>
  );
}

interface PipelineFormItem {
  id: string;
  name: string;
  region: string;
  repo: string;
  branch: string;
  effectiveDate: string;
  batches: number;
  strategy: "canary" | "blue-green" | "all";
  channels: string[];
  description: string;
  autoRollback: boolean;
  requireApproval: boolean;
  status: "active" | "draft";
  owner: string;
  ownerInitials: string;
  updatedAt: string;
}

const REGION_LABEL_MAP: Record<string, string> = {
  "cn-east": "华东（上海）",
  "cn-north": "华北（北京）",
  "cn-south": "华南（深圳）",
  "ap-sg": "亚太（新加坡）",
};

const STRATEGY_LABEL_MAP: Record<PipelineFormItem["strategy"], string> = {
  canary: "滚动灰度",
  "blue-green": "蓝绿发布",
  all: "全量发布",
};

const INITIAL_PIPELINES: PipelineFormItem[] = [
  {
    id: "pl-01",
    name: "web-portal-prod",
    region: "cn-east",
    repo: "git@github.com:acme/web-portal.git",
    branch: "main",
    effectiveDate: "2026-12-20",
    batches: 4,
    strategy: "canary",
    channels: ["im", "email"],
    description: "门户主站生产发布流水线，按 25% 批次渐进切流。",
    autoRollback: true,
    requireApproval: true,
    status: "active",
    owner: "林语微",
    ownerInitials: "LW",
    updatedAt: "10 分钟前",
  },
  {
    id: "pl-02",
    name: "billing-core-release",
    region: "cn-north",
    repo: "git@github.com:acme/billing-core.git",
    branch: "release",
    effectiveDate: "2026-12-22",
    batches: 5,
    strategy: "blue-green",
    channels: ["im", "email", "sms"],
    description: "计费核心交易集群蓝绿切换方案，强制双人审批。",
    autoRollback: true,
    requireApproval: true,
    status: "active",
    owner: "陈子昂",
    ownerInitials: "CZ",
    updatedAt: "1 小时前",
  },
  {
    id: "pl-03",
    name: "auth-gateway-edge",
    region: "cn-south",
    repo: "git@github.com:acme/auth-gateway.git",
    branch: "main",
    effectiveDate: "2026-12-25",
    batches: 3,
    strategy: "canary",
    channels: ["im"],
    description: "边缘鉴权节点同步升级流程，优先覆盖华南可用区。",
    autoRollback: true,
    requireApproval: false,
    status: "active",
    owner: "周明远",
    ownerInitials: "ZM",
    updatedAt: "3 小时前",
  },
  {
    id: "pl-04",
    name: "search-indexer-ap",
    region: "ap-sg",
    repo: "git@github.com:acme/search-indexer.git",
    branch: "staging",
    effectiveDate: "2026-12-28",
    batches: 2,
    strategy: "all",
    channels: ["email"],
    description: "新加坡海外检索索引重建与配置推送流水线。",
    autoRollback: false,
    requireApproval: true,
    status: "draft",
    owner: "苏清禾",
    ownerInitials: "SQ",
    updatedAt: "昨天 18:40",
  },
  {
    id: "pl-05",
    name: "notify-dispatcher-v2",
    region: "cn-east",
    repo: "git@github.com:acme/notify-dispatcher.git",
    branch: "release",
    effectiveDate: "2026-12-29",
    batches: 4,
    strategy: "canary",
    channels: ["im", "sms"],
    description: "消息触达服务高并发队列升级，内置错误率熔断回滚。",
    autoRollback: true,
    requireApproval: true,
    status: "active",
    owner: "顾怀川",
    ownerInitials: "GH",
    updatedAt: "2 天前",
  },
  {
    id: "pl-06",
    name: "analytics-etl-nightly",
    region: "cn-north",
    repo: "git@github.com:acme/analytics-etl.git",
    branch: "staging",
    effectiveDate: "2027-01-03",
    batches: 2,
    strategy: "blue-green",
    channels: ["email"],
    description: "离线数仓调度脚本定时构建与数据一致性校对。",
    autoRollback: true,
    requireApproval: false,
    status: "draft",
    owner: "许知行",
    ownerInitials: "XZ",
    updatedAt: "3 天前",
  },
];

function createEmptyPipeline(): PipelineFormItem {
  return {
    id: `pl-${Date.now()}`,
    name: "",
    region: "cn-east",
    repo: "",
    branch: "main",
    effectiveDate: "2026-12-20",
    batches: 4,
    strategy: "canary",
    channels: ["im"],
    description: "",
    autoRollback: true,
    requireApproval: true,
    status: "draft",
    owner: "林语微",
    ownerInitials: "LW",
    updatedAt: "刚刚",
  };
}

function FormPageDemo() {
  const [pipelines, setPipelines] = useState<PipelineFormItem[]>(INITIAL_PIPELINES);
  const [mode, setMode] = useState<"list" | "edit" | "create">("list");
  const [draft, setDraft] = useState<PipelineFormItem>(createEmptyPipeline);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  const openEditForm = (item: PipelineFormItem) => {
    setDraft({ ...item, channels: [...item.channels] });
    setMode("edit");
    setBannerMessage(null);
  };

  const openCreateForm = () => {
    setDraft(createEmptyPipeline());
    setMode("create");
    setBannerMessage(null);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const savedItem: PipelineFormItem = {
      ...draft,
      name: draft.name.trim() || "untitled-pipeline",
      repo: draft.repo.trim() || "git@github.com:acme/new-service.git",
      status: "active",
      updatedAt: "刚刚",
    };

    if (mode === "create") {
      setPipelines((prev) => [savedItem, ...prev]);
      setBannerMessage(`已创建新表单「${savedItem.name}」并同步到列表。`);
    } else {
      setPipelines((prev) =>
        prev.map((item) => (item.id === savedItem.id ? savedItem : item)),
      );
      setBannerMessage(`已保存对「${savedItem.name}」的配置更新。`);
    }
    setMode("list");
  };

  if (mode === "list") {
    return (
      <FormPage
        header={
          <PageHeader
            title="发布流水线表单管理"
            subtitle="查看并管理已创建的发布配置表单，点击任意卡片进入详情编辑，或新建一条流水线配置。"
            status={<Badge tone="primary">{pipelines.length} 个表单</Badge>}
            actions={
              <Button size="sm" variant="primary" onClick={openCreateForm}>
                <Plus size={14} aria-hidden="true" />
                新建表单
              </Button>
            }
          />
        }
        alert={
          bannerMessage ? (
            <Alert status="success">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>操作成功</Alert.Title>
                <Alert.Description>{bannerMessage}</Alert.Description>
              </Alert.Content>
            </Alert>
          ) : undefined
        }
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "16px",
          }}
        >
          {pipelines.map((item) => (
            <Card
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => openEditForm(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openEditForm(item);
                }
              }}
              style={{
                cursor: "pointer",
                transition:
                  "border-color var(--motion-duration-fast) var(--motion-easing-ease), box-shadow var(--motion-duration-fast) var(--motion-easing-ease)",
              }}
            >
              <Card.Header>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <Card.Title>{item.name}</Card.Title>
                  <Chip
                    size="sm"
                    color={item.status === "active" ? "success" : "default"}
                    variant="soft"
                  >
                    {item.status === "active" ? "已启用" : "草稿"}
                  </Chip>
                </div>
                <Card.Description>
                  {item.description || "点击进入表单详情查看与编辑完整配置"}
                </Card.Description>
              </Card.Header>

              <Card.Content>
                <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                  <Chip size="sm" variant="tertiary">
                    {REGION_LABEL_MAP[item.region] ?? item.region}
                  </Chip>
                  <Chip size="sm" variant="tertiary">
                    {STRATEGY_LABEL_MAP[item.strategy]}
                  </Chip>
                  <Chip size="sm" variant="tertiary">
                    {item.batches} 批次
                  </Chip>
                </div>
              </Card.Content>

              <Separator variant="secondary" />

              <Card.Footer style={{ justifyContent: "space-between" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                  <Avatar size="sm" color="accent" variant="soft">
                    <Avatar.Fallback>{item.ownerInitials}</Avatar.Fallback>
                  </Avatar>
                  <span style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
                    {item.owner} · {item.updatedAt}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: "var(--color-primary-default)",
                  }}
                >
                  编辑配置 →
                </span>
              </Card.Footer>
            </Card>
          ))}
        </div>
      </FormPage>
    );
  }

  return (
    <Form onSubmit={handleSubmitForm}>
      <FormPage
        header={
          <PageHeader
            title={mode === "create" ? "新建发布流水线" : `编辑流水线 · ${draft.name}`}
            subtitle="配置代码仓库、目标环境、发布策略与自动化回滚规则。"
            status={
              <Badge tone={mode === "create" ? "primary" : "success"}>
                {mode === "create" ? "新建表单" : "编辑中"}
              </Badge>
            }
            actions={
              <Button
                type="button"
                size="sm"
                variant="tertiary"
                onClick={() => setMode("list")}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                返回表单列表
              </Button>
            }
          />
        }
        alert={
          <Alert status="accent">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>生产环境发布提示</Alert.Title>
              <Alert.Description>涉及核心交易链路的服务需开启自动回滚与审批门禁。</Alert.Description>
            </Alert.Content>
          </Alert>
        }
      >
        <Card>
          <Card.Content>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* 分区 1：基础信息 */}
              <Fieldset>
                <Fieldset.Legend>基础信息</Fieldset.Legend>
                <Fieldset.Group>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                      gap: "16px",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label htmlFor="pattern-form-name" isRequired>
                        流水线名称
                      </Label>
                      <Input
                        id="pattern-form-name"
                        value={draft.name}
                        onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="例如：order-service-prod"
                        fullWidth
                        required
                      />
                    </div>

                    <Select
                      selectedKey={draft.region}
                      onChange={(k) =>
                        setDraft((prev) => ({ ...prev, region: String(k ?? "cn-east") }))
                      }
                      isRequired
                      fullWidth
                    >
                      <Label isRequired>目标部署区域</Label>
                      <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>
                      <Select.Popover>
                        <ListBox>
                          <ListBox.Item id="cn-east" textValue="华东（上海）">华东（上海）</ListBox.Item>
                          <ListBox.Item id="cn-north" textValue="华北（北京）">华北（北京）</ListBox.Item>
                          <ListBox.Item id="cn-south" textValue="华南（深圳）">华南（深圳）</ListBox.Item>
                          <ListBox.Item id="ap-sg" textValue="亚太（新加坡）">亚太（新加坡）</ListBox.Item>
                        </ListBox>
                      </Select.Popover>
                    </Select>

                    <DatePicker
                      value={draft.effectiveDate}
                      onChange={(val) =>
                        setDraft((prev) => ({ ...prev, effectiveDate: val ?? "" }))
                      }
                      fullWidth
                    >
                      <Label>计划生效日期</Label>
                      <DateField.Group>
                        <DateField.Input>
                          {(segment) => <DateField.Segment segment={segment} />}
                        </DateField.Input>
                        <DateField.Suffix>
                          <DatePicker.Trigger />
                        </DateField.Suffix>
                      </DateField.Group>
                      <DatePicker.Popover />
                    </DatePicker>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                      gap: "16px",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label htmlFor="pattern-form-repo" isRequired>
                        代码仓库地址
                      </Label>
                      <Input
                        id="pattern-form-repo"
                        value={draft.repo}
                        onChange={(e) => setDraft((prev) => ({ ...prev, repo: e.target.value }))}
                        placeholder="git@github.com:acme/service.git"
                        fullWidth
                        required
                      />
                    </div>

                    <Select
                      selectedKey={draft.branch}
                      onChange={(k) =>
                        setDraft((prev) => ({ ...prev, branch: String(k ?? "main") }))
                      }
                      fullWidth
                    >
                      <Label>触发分支</Label>
                      <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>
                      <Select.Popover>
                        <ListBox>
                          <ListBox.Item id="main" textValue="main（生产主干）">main（生产主干）</ListBox.Item>
                          <ListBox.Item id="release" textValue="release/*（发布分支）">release/*（发布分支）</ListBox.Item>
                          <ListBox.Item id="staging" textValue="staging（预发环境）">staging（预发环境）</ListBox.Item>
                        </ListBox>
                      </Select.Popover>
                    </Select>

                    <NumberField
                      value={draft.batches}
                      onChange={(val) =>
                        setDraft((prev) => ({
                          ...prev,
                          batches: Number.isFinite(val) ? val : 1,
                        }))
                      }
                      minValue={1}
                      maxValue={10}
                      fullWidth
                    >
                      <Label>灰度发布批次数</Label>
                      <NumberField.Group>
                        <NumberField.DecrementButton />
                        <NumberField.Input />
                        <NumberField.IncrementButton />
                      </NumberField.Group>
                    </NumberField>
                  </div>
                </Fieldset.Group>
              </Fieldset>

              <Separator variant="secondary" />

              {/* 分区 2：发布策略与通知 */}
              <Fieldset>
                <Fieldset.Legend>发布策略与通知</Fieldset.Legend>
                <Fieldset.Group>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                      gap: "16px",
                    }}
                  >
                    <RadioGroup
                      value={draft.strategy}
                      onChange={(val) =>
                        setDraft((prev) => ({
                          ...prev,
                          strategy: val as PipelineFormItem["strategy"],
                        }))
                      }
                      orientation="horizontal"
                    >
                      <Label>切流策略</Label>
                      <Radio value="canary">
                        <Radio.Control>
                          <Radio.Indicator />
                        </Radio.Control>
                        <Radio.Content>
                          <Label>滚动灰度</Label>
                        </Radio.Content>
                      </Radio>
                      <Radio value="blue-green">
                        <Radio.Control>
                          <Radio.Indicator />
                        </Radio.Control>
                        <Radio.Content>
                          <Label>蓝绿发布</Label>
                        </Radio.Content>
                      </Radio>
                      <Radio value="all">
                        <Radio.Control>
                          <Radio.Indicator />
                        </Radio.Control>
                        <Radio.Content>
                          <Label>全量发布</Label>
                        </Radio.Content>
                      </Radio>
                    </RadioGroup>

                    <CheckboxGroup
                      value={draft.channels}
                      onChange={(vals) =>
                        setDraft((prev) => ({ ...prev, channels: vals }))
                      }
                      orientation="horizontal"
                    >
                      <Label>变更通知渠道</Label>
                      <Checkbox value="im">
                        <Checkbox.Control>
                          <Checkbox.Indicator />
                        </Checkbox.Control>
                        <Checkbox.Content>
                          <Label>企微群机器人</Label>
                        </Checkbox.Content>
                      </Checkbox>
                      <Checkbox value="email">
                        <Checkbox.Control>
                          <Checkbox.Indicator />
                        </Checkbox.Control>
                        <Checkbox.Content>
                          <Label>邮件通知</Label>
                        </Checkbox.Content>
                      </Checkbox>
                      <Checkbox value="sms">
                        <Checkbox.Control>
                          <Checkbox.Indicator />
                        </Checkbox.Control>
                        <Checkbox.Content>
                          <Label>短信告警</Label>
                        </Checkbox.Content>
                      </Checkbox>
                    </CheckboxGroup>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <Label htmlFor="pattern-form-desc">变更说明</Label>
                    <TextArea
                      id="pattern-form-desc"
                      rows={3}
                      value={draft.description}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, description: e.target.value }))
                      }
                      fullWidth
                      placeholder="填写本次发布的核心变更、依赖项与回滚预案..."
                    />
                  </div>
                </Fieldset.Group>
              </Fieldset>

              <Separator variant="secondary" />

              {/* 分区 3：安全门禁 */}
              <Fieldset>
                <Fieldset.Legend>安全门禁</Fieldset.Legend>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <SettingsPage.Row
                    title="异常指标自动回滚"
                    description="当错误率超过 1% 或 P99 延迟异常时自动切回上一稳定版本"
                    control={
                      <Switch
                        isSelected={draft.autoRollback}
                        onValueChange={(v) =>
                          setDraft((prev) => ({ ...prev, autoRollback: v }))
                        }
                      >
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="生产发布双人审批"
                    description="需至少两位代码所有者确认后方可进入正式集群发布阶段"
                    control={
                      <Switch
                        isSelected={draft.requireApproval}
                        onValueChange={(v) =>
                          setDraft((prev) => ({ ...prev, requireApproval: v }))
                        }
                      >
                        <Switch.Control />
                      </Switch>
                    }
                  />
                </div>
              </Fieldset>
            </div>
          </Card.Content>

          <Separator variant="secondary" />

          <Card.Footer style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
              所有带{" "}
              <span style={{ color: "var(--color-functional-danger-default)", fontWeight: 600 }}>
                *
              </span>{" "}
              的字段为必填项
            </span>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <Button type="button" variant="tertiary" onClick={() => setMode("list")}>
                取消
              </Button>
              <Button type="submit" variant="primary">
                {mode === "create" ? "创建并保存" : "保存更新"}
              </Button>
            </div>
          </Card.Footer>
        </Card>
      </FormPage>
    </Form>
  );
}

const DETAIL_ATTRIBUTES = [
  { label: "服务编号", value: "#4586936", mono: true },
  { label: "通信协议", value: "HTTPS / gRPC", mono: false },
  { label: "内部入口域名", value: "auth.next-cloud.internal", mono: true },
  { label: "当前镜像版本", value: "v2.14.0-rc2", mono: true },
  { label: "部署可用区", value: "华东（上海）AZ1 / AZ2", mono: false },
  { label: "创建时间", value: "2025-08-12 10:30", mono: true },
];

const DETAIL_POLICIES = [
  { label: "全局限流阈值", value: "15,000 QPS", mono: true },
  { label: "自动熔断条件", value: "错误率 > 1.0% / 30s", mono: false },
  { label: "传输加密标准", value: "TLS 1.3 双向认证", mono: false },
  { label: "健康检查探针", value: "GET /healthz · 5s", mono: true },
  { label: "最大并发连接", value: "4,000 Conn", mono: true },
  { label: "审计日志采样", value: "100% 全量落盘", mono: false },
];

const DETAIL_INSTANCES = [
  { id: "pod-az1-01", ip: "10.24.12.101", zone: "上海 AZ1", status: "running" as const, cpu: "58%", mem: "72%", uptime: "14d 06h" },
  { id: "pod-az1-02", ip: "10.24.12.102", zone: "上海 AZ1", status: "running" as const, cpu: "64%", mem: "76%", uptime: "14d 06h" },
  { id: "pod-az1-03", ip: "10.24.12.103", zone: "上海 AZ1", status: "running" as const, cpu: "52%", mem: "68%", uptime: "14d 06h" },
  { id: "pod-az1-04", ip: "10.24.12.104", zone: "上海 AZ1", status: "running" as const, cpu: "60%", mem: "71%", uptime: "09d 12h" },
  { id: "pod-az2-01", ip: "10.24.18.201", zone: "上海 AZ2", status: "running" as const, cpu: "61%", mem: "74%", uptime: "11d 19h" },
  { id: "pod-az2-02", ip: "10.24.18.202", zone: "上海 AZ2", status: "warning" as const, cpu: "82%", mem: "89%", uptime: "03d 04h" },
  { id: "pod-az2-03", ip: "10.24.18.203", zone: "上海 AZ2", status: "running" as const, cpu: "55%", mem: "69%", uptime: "11d 19h" },
  { id: "pod-az2-04", ip: "10.24.18.204", zone: "上海 AZ2", status: "running" as const, cpu: "59%", mem: "73%", uptime: "07d 08h" },
];

const DETAIL_RELEASES = [
  { version: "v2.14.0", commit: "8f3c2a1", summary: "优化 OAuth2 令牌刷新并发锁与连接复用", strategy: "滚动灰度", owner: "林语微", initials: "LW", status: "success" as const, time: "2026-12-14 14:20" },
  { version: "v2.13.4", commit: "5e1b9d4", summary: "修复弱网下签名校验重试抖动问题", strategy: "滚动灰度", owner: "陈子昂", initials: "CZ", status: "default" as const, time: "2026-12-10 19:05" },
  { version: "v2.13.3", commit: "a24c7f0", summary: "升级 TLS 1.3 加密套件并补充审计字段", strategy: "蓝绿切流", owner: "周明远", initials: "ZM", status: "default" as const, time: "2026-12-03 11:40" },
  { version: "v2.13.2", commit: "c91d0e8", summary: "限流阈值热更新配置同步", strategy: "滚动灰度", owner: "苏清禾", initials: "SQ", status: "default" as const, time: "2026-11-26 16:15" },
  { version: "v2.13.1", commit: "7b2a6c3", summary: "新增多租户 JWKS 公钥缓存预热机制", strategy: "金丝雀", owner: "顾怀川", initials: "GH", status: "default" as const, time: "2026-11-18 10:30" },
  { version: "v2.13.0", commit: "4d8e1f5", summary: "支持国密 SM2 签名验签扩展协议", strategy: "蓝绿切流", owner: "林语微", initials: "LW", status: "default" as const, time: "2026-11-05 15:50" },
];

const DETAIL_ALERTS = [
  { id: "ALT-9042", level: "P1" as const, title: "节点内存使用率超过 85% 阈值（当前 89%）", target: "pod-az2-02", time: "今日 13:42", status: "active" as const },
  { id: "ALT-9038", level: "P2" as const, title: "下游 redis-cluster-01 短时连接超时（3 次重试成功）", target: "pod-az1-02", time: "今日 09:15", status: "resolved" as const },
  { id: "ALT-9029", level: "P3" as const, title: "单节点 P99 响应耗时短时波动至 68 ms", target: "pod-az2-01", time: "昨天 21:08", status: "resolved" as const },
  { id: "ALT-9017", level: "P2" as const, title: "数据库连接池活跃连接占比触及 75% 预警线", target: "auth-gateway", time: "2026-12-12 18:30", status: "resolved" as const },
  { id: "ALT-9004", level: "P3" as const, title: "定时证书巡检完成（16/16 实例有效期 > 90 天）", target: "全集群", time: "2026-12-11 04:00", status: "muted" as const },
  { id: "ALT-8991", level: "P2" as const, title: "灰度切流期间旧实例优雅退出超时告警", target: "pod-az1-04", time: "2026-12-10 19:08", status: "resolved" as const },
];

const DETAIL_AUDIT_LOGS = [
  { initials: "LW", name: "林语微", action: "完成 v2.14.0 生产全量切流", time: "20 分钟前", color: "accent" as const },
  { initials: "CZ", name: "陈子昂", action: "将最大连接数配额调整至 4,000", time: "3 小时前", color: "success" as const },
  { initials: "ZM", name: "周明远", action: "确认 pod-az2-02 内存告警工单", time: "昨天 21:15", color: "warning" as const },
];

function DetailPageDemo() {
  const [instanceQuery, setInstanceQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState<string>("all");
  const [alertAcked, setAlertAcked] = useState(false);

  const filteredInstances = useMemo(() => {
    const q = instanceQuery.trim().toLowerCase();
    return DETAIL_INSTANCES.filter((inst) => {
      if (zoneFilter !== "all" && inst.zone !== zoneFilter) return false;
      if (!q) return true;
      return inst.id.toLowerCase().includes(q) || inst.ip.includes(q);
    });
  }, [instanceQuery, zoneFilter]);

  return (
    <DetailPage
      header={
        <PageHeader
          title="auth-gateway"
          subtitle="统一身份认证与令牌签发网关 · v2.14.0"
          status={<Badge tone="success">健康</Badge>}
          actions={
            <>
              <Button size="sm" variant="tertiary">查看监控</Button>
              <Button size="sm" variant="primary">发布新版本</Button>
            </>
          }
        />
      }
      summary={
        <>
          <DashboardPage.StatCard
            label="近 24h 可用性"
            value="99.98%"
            trend={<Chip size="sm" color="success" variant="soft">达标</Chip>}
            caption="SLO 目标 ≥ 99.95%"
            icon={<ShieldCheck size={15} aria-hidden="true" />}
          />
          <DashboardPage.StatCard
            label="P99 响应耗时"
            value="42 ms"
            trend={<Chip size="sm" color="success" variant="soft">-6.2%</Chip>}
            caption="较昨日均值降低 3 ms"
            icon={<Activity size={15} aria-hidden="true" />}
          />
          <DashboardPage.StatCard
            label="峰值吞吐 QPS"
            value="12,480"
            trend={<Chip size="sm" color="accent" variant="soft">+11.4%</Chip>}
            caption="今日高峰 10:30"
            icon={<DollarSign size={15} aria-hidden="true" />}
          />
          <DashboardPage.StatCard
            label="活跃实例数"
            value="16 / 16"
            trend={<Chip size="sm" color="success" variant="soft">全部就绪</Chip>}
            caption="跨 2 个可用区双活"
            icon={<Users size={15} aria-hidden="true" />}
          />
        </>
      }
      aside={
        <>
          <Card>
            <Card.Header>
              <Card.Title>维护团队</Card.Title>
            </Card.Header>
            <Card.Content>
              <AvatarGroup max={4}>
                <Avatar color="accent" variant="soft"><Avatar.Fallback>LW</Avatar.Fallback></Avatar>
                <Avatar color="success" variant="soft"><Avatar.Fallback>CZ</Avatar.Fallback></Avatar>
                <Avatar color="warning" variant="soft"><Avatar.Fallback>ZM</Avatar.Fallback></Avatar>
                <Avatar color="danger" variant="soft"><Avatar.Fallback>SQ</Avatar.Fallback></Avatar>
                <Avatar><Avatar.Fallback>GH</Avatar.Fallback></Avatar>
              </AvatarGroup>
            </Card.Content>
            <Separator variant="secondary" />
            <Card.Footer style={{ justifyContent: "space-between", fontSize: "12px", color: "var(--color-text-secondary)" }}>
              <span>值班轮值：林语微</span>
              <Chip size="sm" color="success" variant="soft">在线</Chip>
            </Card.Footer>
          </Card>

          <Card>
            <Card.Header>
              <Card.Title>服务元信息与依赖</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>所属业务域</span>
                  <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>基础安全平台</span>
                </div>
                <Separator variant="tertiary" />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>安全分级</span>
                  <Chip size="sm" color="danger" variant="soft">P0 核心链路</Chip>
                </div>
                <Separator variant="tertiary" />
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>关联下游依赖</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    <Chip size="sm" variant="tertiary">tenant-directory</Chip>
                    <Chip size="sm" variant="tertiary">redis-cluster-01</Chip>
                    <Chip size="sm" variant="tertiary">audit-log-collector</Chip>
                  </div>
                </div>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header>
              <Card.Title>最近操作记录</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {DETAIL_AUDIT_LOGS.map((log, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <Avatar size="sm" color={log.color} variant="soft">
                      <Avatar.Fallback>{log.initials}</Avatar.Fallback>
                    </Avatar>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "13px", lineHeight: "18px", color: "var(--color-text-primary)" }}>
                        <strong>{log.name}</strong> {log.action}
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--color-text-tertiary)", marginTop: "2px" }}>
                        {log.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Content>
          </Card>
        </>
      }
    >
      <Card>
        <Tabs defaultSelectedKey="overview">
          <Tabs.ListContainer>
            <Tabs.List aria-label="服务详情标签页">
              <Tabs.Tab id="overview">
                基础配置
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="instances">
                运行实例
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="releases">
                发布记录
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="alerts">
                告警事件
                <Tabs.Indicator />
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>

          <Tabs.Panel id="overview">
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", paddingTop: "16px" }}>
              {/* 基础属性键值网格 */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "var(--spacing-md)",
                }}
              >
                {DETAIL_ATTRIBUTES.map((attr) => (
                  <Surface
                    key={attr.label}
                    variant="secondary"
                    style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}
                  >
                    <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                      {attr.label}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        fontFamily: attr.mono ? "var(--font-family-number)" : "inherit",
                        color: "var(--color-text-primary)",
                        marginTop: "4px",
                      }}
                    >
                      {attr.value}
                    </div>
                  </Surface>
                ))}
              </div>

              <Separator variant="secondary" />

              <Alert status="default">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>已开启零停机滚动升级</Alert.Title>
                  <Alert.Description>每次发布按 25% 批次切流，健康检查通过后继续推进。</Alert.Description>
                </Alert.Content>
              </Alert>

              {/* 资源水位 */}
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <Meter value={64} color="accent">
                  <Label>CPU 资源水位</Label>
                  <Meter.Output />
                  <Meter.Track />
                </Meter>
                <Meter value={78} color="warning">
                  <Label>内存使用率</Label>
                  <Meter.Output />
                  <Meter.Track />
                </Meter>
                <ProgressBar value={52} color="success">
                  <Label>数据库连接池占用</Label>
                  <ProgressBar.Output />
                  <ProgressBar.Track />
                </ProgressBar>
              </div>

              <Separator variant="secondary" />

              {/* 网络与安全治理策略 */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-primary)" }}>
                  流量治理与安全策略
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "var(--spacing-md)",
                  }}
                >
                  {DETAIL_POLICIES.map((item) => (
                    <Surface
                      key={item.label}
                      variant="secondary"
                      style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}
                    >
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                        {item.label}
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 500,
                          fontFamily: item.mono ? "var(--font-family-number)" : "inherit",
                          color: "var(--color-text-primary)",
                          marginTop: "4px",
                        }}
                      >
                        {item.value}
                      </div>
                    </Surface>
                  ))}
                </div>
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel id="instances">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingTop: "16px" }}>
              {/* 可用区实例摘要 */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "var(--spacing-md)",
                }}
              >
                <Surface variant="secondary" style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>华东（上海）AZ1</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "4px" }}>
                    <span style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)" }}>
                      4 / 4
                    </span>
                    <Chip size="sm" color="success" variant="soft">全部健康</Chip>
                  </div>
                </Surface>
                <Surface variant="secondary" style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>华东（上海）AZ2</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "4px" }}>
                    <span style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)" }}>
                      3 / 4
                    </span>
                    <Chip size="sm" color="warning" variant="soft">1 节点预警</Chip>
                  </div>
                </Surface>
                <Surface variant="secondary" style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>集群平均负载</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "4px" }}>
                    <span style={{ fontSize: "14px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)" }}>
                      CPU 61% · 内存 74%
                    </span>
                  </div>
                </Surface>
              </div>

              {/* 筛选栏 */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <SearchField
                  size="sm"
                  value={instanceQuery}
                  onChange={setInstanceQuery}
                  aria-label="搜索运行实例"
                  style={{ width: "220px" }}
                >
                  <SearchField.Group>
                    <SearchField.SearchIcon />
                    <SearchField.Input placeholder="搜索实例 ID / IP..." />
                    <SearchField.ClearButton />
                  </SearchField.Group>
                </SearchField>
                <Select
                  size="sm"
                  selectedKey={zoneFilter}
                  onChange={(k) => setZoneFilter(String(k ?? "all"))}
                  style={{ width: "160px" }}
                >
                  <Select.Trigger aria-label="按可用区筛选">
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      <ListBox.Item id="all" textValue="全部可用区">全部可用区</ListBox.Item>
                      <ListBox.Item id="上海 AZ1" textValue="上海 AZ1">上海 AZ1</ListBox.Item>
                      <ListBox.Item id="上海 AZ2" textValue="上海 AZ2">上海 AZ2</ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
                {(instanceQuery || zoneFilter !== "all") && (
                  <Button
                    size="sm"
                    variant="tertiary"
                    onClick={() => {
                      setInstanceQuery("");
                      setZoneFilter("all");
                    }}
                  >
                    重置
                  </Button>
                )}
              </div>

              <Table variant="secondary">
                <Table.ScrollContainer>
                  <Table.Content aria-label="运行实例列表">
                    <Table.Header>
                      <Table.Column id="id" isRowHeader>实例 ID</Table.Column>
                      <Table.Column id="ip">内网 IP</Table.Column>
                      <Table.Column id="zone">可用区</Table.Column>
                      <Table.Column id="status">状态</Table.Column>
                      <Table.Column id="cpu" align="right">CPU</Table.Column>
                      <Table.Column id="mem" align="right">内存</Table.Column>
                      <Table.Column id="uptime" align="right">运行时长</Table.Column>
                    </Table.Header>
                    <Table.Body>
                      {filteredInstances.map((inst) => (
                        <Table.Row key={inst.id} id={inst.id}>
                          <Table.Cell>
                            <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                              {inst.id}
                            </span>
                          </Table.Cell>
                          <Table.Cell>
                            <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                              {inst.ip}
                            </span>
                          </Table.Cell>
                          <Table.Cell>{inst.zone}</Table.Cell>
                          <Table.Cell>
                            <ServiceStatusChip status={inst.status} />
                          </Table.Cell>
                          <Table.Cell align="right">
                            <span style={{ fontFamily: "var(--font-family-number)" }}>{inst.cpu}</span>
                          </Table.Cell>
                          <Table.Cell align="right">
                            <span style={{ fontFamily: "var(--font-family-number)" }}>{inst.mem}</span>
                          </Table.Cell>
                          <Table.Cell align="right">
                            <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                              {inst.uptime}
                            </span>
                          </Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table.Content>
                </Table.ScrollContainer>
              </Table>
            </div>
          </Tabs.Panel>

          <Tabs.Panel id="releases">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingTop: "16px" }}>
              <Alert status="default">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>当前线上版本 v2.14.0（Commit 8f3c2a1）</Alert.Title>
                  <Alert.Description>
                    由林语微通过「滚动灰度」完成 100% 全量切流，发布耗时 4 分 18 秒，零异常回滚。
                  </Alert.Description>
                </Alert.Content>
              </Alert>

              <Table variant="secondary">
                <Table.ScrollContainer>
                  <Table.Content aria-label="版本发布记录">
                    <Table.Header>
                      <Table.Column id="version" isRowHeader>版本号</Table.Column>
                      <Table.Column id="summary">变更摘要</Table.Column>
                      <Table.Column id="strategy">发布策略</Table.Column>
                      <Table.Column id="owner">发布人</Table.Column>
                      <Table.Column id="status">状态</Table.Column>
                      <Table.Column id="time" align="right">发布时间</Table.Column>
                    </Table.Header>
                    <Table.Body>
                      {DETAIL_RELEASES.map((rel) => (
                        <Table.Row key={rel.version} id={rel.version}>
                          <Table.Cell>
                            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                              <span style={{ fontWeight: 600, fontFamily: "var(--font-family-number)" }}>
                                {rel.version}
                              </span>
                              <span style={{ fontSize: "11px", fontFamily: "var(--font-family-number)", color: "var(--color-text-tertiary)" }}>
                                {rel.commit}
                              </span>
                            </div>
                          </Table.Cell>
                          <Table.Cell>{rel.summary}</Table.Cell>
                          <Table.Cell>
                            <Chip size="sm" variant="tertiary">{rel.strategy}</Chip>
                          </Table.Cell>
                          <Table.Cell>
                            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                              <Avatar size="sm" color="accent" variant="soft">
                                <Avatar.Fallback>{rel.initials}</Avatar.Fallback>
                              </Avatar>
                              <span>{rel.owner}</span>
                            </div>
                          </Table.Cell>
                          <Table.Cell>
                            <Chip size="sm" color={rel.status === "success" ? "success" : "default"} variant="soft">
                              {rel.status === "success" ? "线上运行" : "历史归档"}
                            </Chip>
                          </Table.Cell>
                          <Table.Cell align="right">
                            <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                              {rel.time}
                            </span>
                          </Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table.Content>
                </Table.ScrollContainer>
              </Table>
            </div>
          </Tabs.Panel>

          <Tabs.Panel id="alerts">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingTop: "16px" }}>
              <Alert status={alertAcked ? "success" : "warning"}>
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>
                    {alertAcked
                      ? "节点 pod-az2-02 内存告警已确认处理"
                      : "节点 pod-az2-02 内存使用率达到 89%"}
                  </Alert.Title>
                  <Alert.Description>
                    {alertAcked
                      ? "已通知值班工程师林语微跟进并触发弹性扩容评估（确认于刚刚）。"
                      : "已触发自动弹性扩容评估，建议关注高峰期 GC 回收耗时（触发于 13:42）。"}
                  </Alert.Description>
                </Alert.Content>
                <Button
                  size="sm"
                  variant={alertAcked ? "tertiary" : "primary"}
                  onClick={() => setAlertAcked((prev) => !prev)}
                >
                  {alertAcked ? "撤销确认" : "确认告警"}
                </Button>
              </Alert>

              {/* 告警统计概览 */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "var(--spacing-md)",
                }}
              >
                <Surface variant="secondary" style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>待处理告警</div>
                  <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                    {alertAcked ? "0" : "1"} 条
                  </div>
                </Surface>
                <Surface variant="secondary" style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>近 7 日已恢复</div>
                  <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                    5 条
                  </div>
                </Surface>
                <Surface variant="secondary" style={{ padding: "10px 14px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>平均响应时长 MTTR</div>
                  <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                    12 min
                  </div>
                </Surface>
              </div>

              <Table variant="secondary">
                <Table.ScrollContainer>
                  <Table.Content aria-label="告警事件记录">
                    <Table.Header>
                      <Table.Column id="id" isRowHeader>事件编号</Table.Column>
                      <Table.Column id="level">级别</Table.Column>
                      <Table.Column id="title">告警内容</Table.Column>
                      <Table.Column id="target">关联对象</Table.Column>
                      <Table.Column id="status">状态</Table.Column>
                      <Table.Column id="time" align="right">触发时间</Table.Column>
                    </Table.Header>
                    <Table.Body>
                      {DETAIL_ALERTS.map((evt) => {
                        const isResolved = evt.status === "resolved" || (evt.status === "active" && alertAcked);
                        return (
                          <Table.Row key={evt.id} id={evt.id}>
                            <Table.Cell>
                              <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                                {evt.id}
                              </span>
                            </Table.Cell>
                            <Table.Cell>
                              <Chip
                                size="sm"
                                color={evt.level === "P1" ? "danger" : evt.level === "P2" ? "warning" : "default"}
                                variant="soft"
                              >
                                {evt.level}
                              </Chip>
                            </Table.Cell>
                            <Table.Cell>{evt.title}</Table.Cell>
                            <Table.Cell>
                              <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                                {evt.target}
                              </span>
                            </Table.Cell>
                            <Table.Cell>
                              <Chip
                                size="sm"
                                color={
                                  evt.status === "active" && !alertAcked
                                    ? "warning"
                                    : isResolved
                                      ? "success"
                                      : "default"
                                }
                                variant="soft"
                              >
                                {evt.status === "active"
                                  ? alertAcked
                                    ? "已确认"
                                    : "待处理"
                                  : evt.status === "resolved"
                                    ? "已恢复"
                                    : "已归档"}
                              </Chip>
                            </Table.Cell>
                            <Table.Cell align="right">
                              <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                                {evt.time}
                              </span>
                            </Table.Cell>
                          </Table.Row>
                        );
                      })}
                    </Table.Body>
                  </Table.Content>
                </Table.ScrollContainer>
              </Table>
            </div>
          </Tabs.Panel>
        </Tabs>
      </Card>
    </DetailPage>
  );
}

const SETTINGS_BILLING_HISTORY = [
  { period: "2026-12", plan: "企业旗舰版（月付）", overage: "¥ 0.00", total: "¥ 18,000.00", status: "pending" as const },
  { period: "2026-11", plan: "企业旗舰版（月付）", overage: "¥ 420.00", total: "¥ 18,420.00", status: "paid" as const },
  { period: "2026-10", plan: "企业旗舰版（月付）", overage: "¥ 0.00", total: "¥ 18,000.00", status: "paid" as const },
  { period: "2026-09", plan: "企业旗舰版（月付）", overage: "¥ 180.00", total: "¥ 18,180.00", status: "paid" as const },
];

const SETTINGS_API_TOKENS = [
  { id: "tok-1", name: "CI/CD 自动发布流水线", prefix: "nds_live_9a4f...", scope: "部署读写", lastUsed: "5 分钟前", status: "active" as const },
  { id: "tok-2", name: "Prometheus 监控采集", prefix: "nds_live_3c8e...", scope: "只读监控", lastUsed: "刚刚", status: "active" as const },
  { id: "tok-3", name: "审计日志同步服务", prefix: "nds_live_7b1d...", scope: "审计只读", lastUsed: "2 小时前", status: "active" as const },
  { id: "tok-4", name: "历史灰度脚本（已停用）", prefix: "nds_live_0e2a...", scope: "部署读写", lastUsed: "32 天前", status: "revoked" as const },
];

const SETTINGS_MEMBERS = [
  { id: "m-1", name: "林语微", email: "lin.yuwei@acme.cn", initials: "LW", color: "accent" as const, dept: "基础平台部", role: "超级管理员", status: "active" as const, activeAt: "在线" },
  { id: "m-2", name: "陈子昂", email: "chen.ziang@acme.cn", initials: "CZ", color: "success" as const, dept: "架构研发组", role: "管理员", status: "active" as const, activeAt: "10 分钟前" },
  { id: "m-3", name: "周明远", email: "zhou.mingyuan@acme.cn", initials: "ZM", color: "warning" as const, dept: "安全合规部", role: "安全审计员", status: "active" as const, activeAt: "1 小时前" },
  { id: "m-4", name: "苏清禾", email: "su.qinghe@acme.cn", initials: "SQ", color: "danger" as const, dept: "产品效能部", role: "普通成员", status: "active" as const, activeAt: "3 小时前" },
  { id: "m-5", name: "顾怀川", email: "gu.huaichuan@acme.cn", initials: "GH", color: "default" as const, dept: "质量保障部", role: "普通成员", status: "pending" as const, activeAt: "待激活" },
];

function SettingsPageDemo() {
  const [section, setSection] = useState<"general" | "quota" | "security" | "members">("general");
  const [workspaceName, setWorkspaceName] = useState("Next Cloud 华东核心研发空间");
  const [workspaceSlug, setWorkspaceSlug] = useState("next-cloud-east-prod");
  const [defaultRegion, setDefaultRegion] = useState("cn-east");
  const [timezone, setTimezone] = useState("asia-shanghai");
  const [workspaceDesc, setWorkspaceDesc] = useState(
    "承载核心认证网关、计费引擎与企业协作服务的生产研发工作空间。",
  );
  const [selfServicePerm, setSelfServicePerm] = useState(true);
  const [autoArchive, setAutoArchive] = useState(true);
  const [auditWatermark, setAuditWatermark] = useState(false);

  const [quotaAlert, setQuotaAlert] = useState(true);
  const [autoScaleQuota, setAutoScaleQuota] = useState(false);

  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [ssoEnabled, setSsoEnabled] = useState(true);
  const [ipAllowlist, setIpAllowlist] = useState(false);
  const [auditWebhook, setAuditWebhook] = useState(true);
  const [sessionTtl, setSessionTtl] = useState("8h");
  const [revokedTokens, setRevokedTokens] = useState<string[]>(["tok-4"]);

  const [notifyChannels, setNotifyChannels] = useState<string[]>(["im", "email", "inbox"]);
  const [savedNotice, setSavedNotice] = useState(false);
  const [dangerDialogOpen, setDangerDialogOpen] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
  };

  return (
    <>
      <SettingsPage
        header={
          <PageHeader
            title="工作空间设置"
            subtitle="管理团队基础资料、资源配额、安全策略与成员权限。"
            status={<Badge color="accent" variant="soft">企业旗舰版</Badge>}
          />
        }
      >
        {savedNotice && (
          <Alert status="success">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>工作空间设置已保存</Alert.Title>
              <Alert.Description>最新配置已同步至全集群节点并写入审计日志。</Alert.Description>
            </Alert.Content>
          </Alert>
        )}

        <Tabs
          selectedKey={section}
          onSelectionChange={(key) => {
            setSection(key as "general" | "quota" | "security" | "members");
            setSavedNotice(false);
          }}
        >
          <Tabs.ListContainer>
            <Tabs.List aria-label="设置分区导航">
              <Tabs.Tab id="general">
                常规信息
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="quota">
                配额与账单
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="security">
                安全与令牌
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="members">
                成员与通知
                <Tabs.Indicator />
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>

          <Tabs.Panel id="general">
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
            <Card>
              <Card.Header>
                <Card.Title>工作空间资料</Card.Title>
              </Card.Header>
              <Card.Content>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: "var(--spacing-md)",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label htmlFor="ws-name" isRequired>工作空间名称</Label>
                      <Input
                        id="ws-name"
                        size="md"
                        fullWidth
                        value={workspaceName}
                        onChange={(e) => setWorkspaceName(e.target.value)}
                      />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label htmlFor="ws-slug" isRequired>空间唯一标识</Label>
                      <Input
                        id="ws-slug"
                        size="md"
                        fullWidth
                        value={workspaceSlug}
                        onChange={(e) => setWorkspaceSlug(e.target.value)}
                        style={{ fontFamily: "var(--font-family-number)" }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                      gap: "var(--spacing-md)",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label>默认部署区域</Label>
                      <Select
                        size="md"
                        fullWidth
                        selectedKey={defaultRegion}
                        onChange={(k) => setDefaultRegion(String(k ?? "cn-east"))}
                      >
                        <Select.Trigger>
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>
                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="cn-east" textValue="华东（上海）">华东（上海）</ListBox.Item>
                            <ListBox.Item id="cn-north" textValue="华北（北京）">华北（北京）</ListBox.Item>
                            <ListBox.Item id="cn-south" textValue="华南（深圳）">华南（深圳）</ListBox.Item>
                            <ListBox.Item id="ap-sg" textValue="亚太（新加坡）">亚太（新加坡）</ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label>系统时区</Label>
                      <Select
                        size="md"
                        fullWidth
                        selectedKey={timezone}
                        onChange={(k) => setTimezone(String(k ?? "asia-shanghai"))}
                      >
                        <Select.Trigger>
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>
                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="asia-shanghai" textValue="UTC+08:00 北京 / 上海">UTC+08:00 北京 / 上海</ListBox.Item>
                            <ListBox.Item id="utc" textValue="UTC+00:00 协调世界时">UTC+00:00 协调世界时</ListBox.Item>
                            <ListBox.Item id="america-la" textValue="UTC-08:00 洛杉矶">UTC-08:00 洛杉矶</ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <Label htmlFor="ws-desc">空间说明</Label>
                    <TextArea
                      id="ws-desc"
                      rows={3}
                      fullWidth
                      value={workspaceDesc}
                      onChange={(e) => setWorkspaceDesc(e.target.value)}
                    />
                  </div>
                </div>
              </Card.Content>
              <Separator variant="secondary" />
              <Card.Footer style={{ justifyContent: "flex-end" }}>
                <Button size="sm" variant="primary" onClick={handleSave}>
                  保存更改
                </Button>
              </Card.Footer>
            </Card>

            <Card>
              <Card.Header>
                <Card.Title>协作与治理偏好</Card.Title>
              </Card.Header>
              <Card.Content>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <SettingsPage.Row
                    title="允许成员自助申请项目权限"
                    description="开启后成员可发起工单申请只读或发布权限，经项目负责人审批后生效"
                    control={
                      <Switch isSelected={selfServicePerm} onValueChange={setSelfServicePerm}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="自动归档 90 天未活跃分支"
                    description="定期清理长期未合并的临时分支，保持仓库与流水线列表整洁"
                    control={
                      <Switch isSelected={autoArchive} onValueChange={setAutoArchive}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="控制台敏感页面暗水印"
                    description="在账单、密钥与审计日志页面叠加当前登录人姓名与工号水印"
                    control={
                      <Switch isSelected={auditWatermark} onValueChange={setAuditWatermark}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Header>
                <Card.Title>危险操作区</Card.Title>
              </Card.Header>
              <Card.Content>
                <SettingsPage.Row
                  title="归档或注销当前工作空间"
                  description="注销前需清空所有运行中实例与未结清账单，操作不可撤销"
                  control={
                    <Button
                      size="sm"
                      variant="danger-light"
                      onClick={() => setDangerDialogOpen(true)}
                    >
                      申请注销
                    </Button>
                  }
                />
              </Card.Content>
            </Card>
            </div>
          </Tabs.Panel>

          <Tabs.Panel id="quota">
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
            <Card>
              <Card.Header>
                <Card.Title>本月资源配额</Card.Title>
              </Card.Header>
              <Card.Content>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: "var(--spacing-md)",
                    }}
                  >
                    <Surface variant="secondary" style={{ padding: "12px 14px", borderRadius: "var(--radius-lg)" }}>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>当前套餐等级</div>
                      <div style={{ fontSize: "15px", fontWeight: 600, color: "var(--color-text-primary)", marginTop: "4px" }}>
                        企业旗舰版
                      </div>
                    </Surface>
                    <Surface variant="secondary" style={{ padding: "12px 14px", borderRadius: "var(--radius-lg)" }}>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>当前计费周期</div>
                      <div style={{ fontSize: "15px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                        2026-12-01 ~ 12-31
                      </div>
                    </Surface>
                    <Surface variant="secondary" style={{ padding: "12px 14px", borderRadius: "var(--radius-lg)" }}>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>已启用微服务项目</div>
                      <div style={{ fontSize: "15px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                        18 / 30
                      </div>
                    </Surface>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <Meter value={72} color="accent" valueLabel="720 GB / 1 TB">
                      <Label>对象存储用量</Label>
                      <Meter.Output />
                      <Meter.Track />
                    </Meter>
                    <ProgressBar value={88} color="warning">
                      <Label>构建分钟数消耗（8,800 / 10,000 分钟）</Label>
                      <ProgressBar.Output />
                      <ProgressBar.Track />
                    </ProgressBar>
                    <Meter value={64} color="accent" valueLabel="6.4M / 10M 次">
                      <Label>网关 API 调用配额</Label>
                      <Meter.Output />
                      <Meter.Track />
                    </Meter>
                    <ProgressBar value={48} color="success">
                      <Label>活跃成员席位（24 / 50 席）</Label>
                      <ProgressBar.Output />
                      <ProgressBar.Track />
                    </ProgressBar>
                  </div>
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Header>
                <Card.Title>预警与弹性扩容</Card.Title>
              </Card.Header>
              <Card.Content>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <SettingsPage.Row
                    title="配额达到 85% 自动发送预警"
                    description="向工作空间管理员与财务联系人推送企业 IM 与邮件提醒"
                    control={
                      <Switch isSelected={quotaAlert} onValueChange={setQuotaAlert}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="构建分钟数超额自动启用弹性资源包"
                    description="避免高峰期 CI/CD 流水线排队阻塞，按实际超额用量月结"
                    control={
                      <Switch isSelected={autoScaleQuota} onValueChange={setAutoScaleQuota}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Header>
                <Card.Title>近期月度账单</Card.Title>
              </Card.Header>
              <Card.Content>
                <Table variant="secondary">
                  <Table.ScrollContainer>
                    <Table.Content aria-label="近期月度账单">
                      <Table.Header>
                        <Table.Column id="period" isRowHeader>账期</Table.Column>
                        <Table.Column id="plan">套餐方案</Table.Column>
                        <Table.Column id="overage" align="right">弹性超额</Table.Column>
                        <Table.Column id="total" align="right">应付金额</Table.Column>
                        <Table.Column id="status">结算状态</Table.Column>
                      </Table.Header>
                      <Table.Body>
                        {SETTINGS_BILLING_HISTORY.map((bill) => (
                          <Table.Row key={bill.period} id={bill.period}>
                            <Table.Cell>
                              <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                                {bill.period}
                              </span>
                            </Table.Cell>
                            <Table.Cell>{bill.plan}</Table.Cell>
                            <Table.Cell align="right">
                              <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                                {bill.overage}
                              </span>
                            </Table.Cell>
                            <Table.Cell align="right">
                              <span style={{ fontWeight: 600, fontFamily: "var(--font-family-number)" }}>
                                {bill.total}
                              </span>
                            </Table.Cell>
                            <Table.Cell>
                              <Chip size="sm" color={bill.status === "paid" ? "success" : "warning"} variant="soft">
                                {bill.status === "paid" ? "已结清" : "待出账"}
                              </Chip>
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table.Content>
                  </Table.ScrollContainer>
                </Table>
              </Card.Content>
            </Card>
            </div>
          </Tabs.Panel>

          <Tabs.Panel id="security">
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
            <Card>
              <Card.Header>
                <Card.Title>身份认证与访问控制</Card.Title>
              </Card.Header>
              <Card.Content>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <SettingsPage.Row
                    title="强制双因素认证（MFA）"
                    description="所有管理员与生产发布成员登录控制台时需完成二次动态口令校验"
                    control={
                      <Switch isSelected={mfaEnabled} onValueChange={setMfaEnabled}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="企业 SSO 单点登录（SAML 2.0）"
                    description="接入集团统一身份目录，员工离职后自动同步撤销工作空间会话"
                    control={
                      <Switch isSelected={ssoEnabled} onValueChange={setSsoEnabled}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="办公网 IP 白名单限制"
                    description="仅允许公司 VPN 及指定办公出口 IP 访问生产集群管理接口"
                    control={
                      <Switch isSelected={ipAllowlist} onValueChange={setIpAllowlist}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="审计日志实时推送"
                    description="将角色变更、密钥创建与生产切流操作实时同步至安全审计群"
                    control={
                      <Switch isSelected={auditWebhook} onValueChange={setAuditWebhook}>
                        <Switch.Control />
                      </Switch>
                    }
                  />
                  <Separator variant="tertiary" />
                  <SettingsPage.Row
                    title="控制台登录会话有效期"
                    description="超过有效期未操作将自动登出并要求重新认证"
                    control={
                      <Select
                        size="sm"
                        selectedKey={sessionTtl}
                        onChange={(k) => setSessionTtl(String(k ?? "8h"))}
                        style={{ width: "140px" }}
                      >
                        <Select.Trigger aria-label="会话有效期">
                          <Select.Value />
                          <Select.Indicator />
                        </Select.Trigger>
                        <Select.Popover>
                          <ListBox>
                            <ListBox.Item id="2h" textValue="2 小时">2 小时</ListBox.Item>
                            <ListBox.Item id="8h" textValue="8 小时">8 小时</ListBox.Item>
                            <ListBox.Item id="24h" textValue="24 小时">24 小时</ListBox.Item>
                            <ListBox.Item id="7d" textValue="7 天">7 天</ListBox.Item>
                          </ListBox>
                        </Select.Popover>
                      </Select>
                    }
                  />
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Header>
                <Card.Title>API 访问令牌</Card.Title>
              </Card.Header>
              <Card.Content>
                <Table variant="secondary">
                  <Table.ScrollContainer>
                    <Table.Content aria-label="API 访问令牌列表">
                      <Table.Header>
                        <Table.Column id="name" isRowHeader>令牌名称</Table.Column>
                        <Table.Column id="prefix">密钥前缀</Table.Column>
                        <Table.Column id="scope">权限范围</Table.Column>
                        <Table.Column id="lastUsed">最近调用</Table.Column>
                        <Table.Column id="status">状态</Table.Column>
                        <Table.Column id="action" align="right">操作</Table.Column>
                      </Table.Header>
                      <Table.Body>
                        {SETTINGS_API_TOKENS.map((tok) => {
                          const isRevoked = revokedTokens.includes(tok.id);
                          return (
                            <Table.Row key={tok.id} id={tok.id}>
                              <Table.Cell>
                                <span style={{ fontWeight: 500 }}>{tok.name}</span>
                              </Table.Cell>
                              <Table.Cell>
                                <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                                  {tok.prefix}
                                </span>
                              </Table.Cell>
                              <Table.Cell>
                                <Chip size="sm" variant="tertiary">{tok.scope}</Chip>
                              </Table.Cell>
                              <Table.Cell>
                                <span style={{ color: "var(--color-text-secondary)" }}>{tok.lastUsed}</span>
                              </Table.Cell>
                              <Table.Cell>
                                <Chip size="sm" color={isRevoked ? "default" : "success"} variant="soft">
                                  {isRevoked ? "已吊销" : "生效中"}
                                </Chip>
                              </Table.Cell>
                              <Table.Cell align="right">
                                <Button
                                  size="sm"
                                  variant="danger-light"
                                  disabled={isRevoked}
                                  onClick={() => setRevokedTokens((prev) => [...prev, tok.id])}
                                >
                                  {isRevoked ? "已吊销" : "吊销"}
                                </Button>
                              </Table.Cell>
                            </Table.Row>
                          );
                        })}
                      </Table.Body>
                    </Table.Content>
                  </Table.ScrollContainer>
                </Table>
              </Card.Content>
            </Card>
            </div>
          </Tabs.Panel>

          <Tabs.Panel id="members">
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
            <Card>
              <Card.Header>
                <Card.Title>工作空间成员</Card.Title>
              </Card.Header>
              <Card.Content>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: "var(--spacing-md)",
                    }}
                  >
                    <Surface variant="secondary" style={{ padding: "12px 14px", borderRadius: "var(--radius-lg)" }}>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>全部成员</div>
                      <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                        24 人
                      </div>
                    </Surface>
                    <Surface variant="secondary" style={{ padding: "12px 14px", borderRadius: "var(--radius-lg)" }}>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>管理员席位</div>
                      <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                        4 人
                      </div>
                    </Surface>
                    <Surface variant="secondary" style={{ padding: "12px 14px", borderRadius: "var(--radius-lg)" }}>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>待激活邀请</div>
                      <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                        2 人
                      </div>
                    </Surface>
                  </div>

                  <Table variant="secondary">
                    <Table.ScrollContainer>
                      <Table.Content aria-label="工作空间成员列表">
                        <Table.Header>
                          <Table.Column id="member" isRowHeader>成员</Table.Column>
                          <Table.Column id="dept">所属部门</Table.Column>
                          <Table.Column id="role">角色</Table.Column>
                          <Table.Column id="status">状态</Table.Column>
                          <Table.Column id="activeAt" align="right">最近活跃</Table.Column>
                        </Table.Header>
                        <Table.Body>
                          {SETTINGS_MEMBERS.map((m) => (
                            <Table.Row key={m.id} id={m.id}>
                              <Table.Cell>
                                <div style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                                  <Avatar size="sm" color={m.color} variant="soft">
                                    <Avatar.Fallback>{m.initials}</Avatar.Fallback>
                                  </Avatar>
                                  <div style={{ display: "flex", flexDirection: "column" }}>
                                    <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{m.name}</span>
                                    <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>{m.email}</span>
                                  </div>
                                </div>
                              </Table.Cell>
                              <Table.Cell>{m.dept}</Table.Cell>
                              <Table.Cell>
                                <Chip size="sm" variant="tertiary">{m.role}</Chip>
                              </Table.Cell>
                              <Table.Cell>
                                <Chip size="sm" color={m.status === "active" ? "success" : "warning"} variant="soft">
                                  {m.status === "active" ? "正常" : "待激活"}
                                </Chip>
                              </Table.Cell>
                              <Table.Cell align="right">
                                <span style={{ color: "var(--color-text-secondary)" }}>{m.activeAt}</span>
                              </Table.Cell>
                            </Table.Row>
                          ))}
                        </Table.Body>
                      </Table.Content>
                    </Table.ScrollContainer>
                  </Table>
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Header>
                <Card.Title>全局通知渠道</Card.Title>
              </Card.Header>
              <Card.Content>
                <CheckboxGroup
                  orientation="horizontal"
                  value={notifyChannels}
                  onChange={setNotifyChannels}
                  aria-label="全局通知渠道"
                >
                  <Checkbox value="im">
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    <Checkbox.Content>
                      <Label>企微群机器人</Label>
                    </Checkbox.Content>
                  </Checkbox>
                  <Checkbox value="email">
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    <Checkbox.Content>
                      <Label>邮件通知</Label>
                    </Checkbox.Content>
                  </Checkbox>
                  <Checkbox value="inbox">
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    <Checkbox.Content>
                      <Label>站内消息中心</Label>
                    </Checkbox.Content>
                  </Checkbox>
                  <Checkbox value="sms">
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                    <Checkbox.Content>
                      <Label>短信紧急告警</Label>
                    </Checkbox.Content>
                  </Checkbox>
                </CheckboxGroup>
              </Card.Content>
              <Separator variant="secondary" />
              <Card.Footer style={{ justifyContent: "flex-end" }}>
                <Button size="sm" variant="primary" onClick={handleSave}>
                  保存更改
                </Button>
              </Card.Footer>
            </Card>
            </div>
          </Tabs.Panel>
        </Tabs>
      </SettingsPage>

      <AlertDialog isOpen={dangerDialogOpen} onOpenChange={setDangerDialogOpen}>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog>
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading>确认申请注销工作空间？</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                提交后将进入 7 天冷静期，期间所有生产集群仍保持只读运行；冷静期满后将彻底销毁配置与历史快照。
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button variant="tertiary" onClick={() => setDangerDialogOpen(false)}>
                  取消
                </Button>
                <Button variant="danger" onClick={() => setDangerDialogOpen(false)}>
                  确认提交申请
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </>
  );
}

const DASHBOARD_SERIES: Record<
  "7d" | "30d" | "90d",
  {
    revenue: string;
    revenueTrend: string;
    users: string;
    usersTrend: string;
    conversion: string;
    conversionTrend: string;
    sla: string;
    periodSales: string;
    periodSalesTrend: string;
    dailySales: string;
    dailySalesTrend: string;
    totalOrders: string;
    totalOrdersTrend: string;
    bars: ReadonlyArray<{ label: string; value: number; amount: string }>;
  }
> = {
  "7d": {
    revenue: "¥ 184,260",
    revenueTrend: "+12.4%",
    users: "18,420",
    usersTrend: "+8.1%",
    conversion: "4.82%",
    conversionTrend: "+0.6%",
    sla: "99.98%",
    periodSales: "¥ 184,260",
    periodSalesTrend: "↑ 12.4%",
    dailySales: "¥ 26,323",
    dailySalesTrend: "↑ 8.1%",
    totalOrders: "1,284",
    totalOrdersTrend: "↑ 6.2%",
    bars: [
      { label: "周一", value: 32, amount: "¥ 21,400" },
      { label: "周二", value: 44, amount: "¥ 28,600" },
      { label: "周三", value: 36, amount: "¥ 23,800" },
      { label: "周四", value: 52, amount: "¥ 33,200" },
      { label: "周五", value: 56, amount: "¥ 35,900" },
      { label: "周六", value: 28, amount: "¥ 18,960" },
      { label: "周日", value: 35, amount: "¥ 22,400" },
    ],
  },
  "30d": {
    revenue: "¥ 762,900",
    revenueTrend: "+18.9%",
    users: "64,310",
    usersTrend: "+14.2%",
    conversion: "5.14%",
    conversionTrend: "+1.1%",
    sla: "99.96%",
    periodSales: "¥ 762,900",
    periodSalesTrend: "↑ 18.9%",
    dailySales: "¥ 25,430",
    dailySalesTrend: "↑ 14.2%",
    totalOrders: "5,184",
    totalOrdersTrend: "↑ 11.8%",
    bars: [
      { label: "1-5日", value: 34, amount: "¥ 108,400" },
      { label: "6-10日", value: 41, amount: "¥ 124,200" },
      { label: "11-15日", value: 46, amount: "¥ 132,600" },
      { label: "16-20日", value: 39, amount: "¥ 118,500" },
      { label: "21-25日", value: 52, amount: "¥ 138,400" },
      { label: "26-30日", value: 56, amount: "¥ 140,800" },
    ],
  },
  "90d": {
    revenue: "¥ 2,148,500",
    revenueTrend: "+24.6%",
    users: "152,800",
    usersTrend: "+21.5%",
    conversion: "5.36%",
    conversionTrend: "+1.4%",
    sla: "99.97%",
    periodSales: "¥ 2,148,500",
    periodSalesTrend: "↑ 24.6%",
    dailySales: "¥ 23,872",
    dailySalesTrend: "↑ 19.3%",
    totalOrders: "14,620",
    totalOrdersTrend: "↑ 16.5%",
    bars: [
      { label: "10月", value: 42, amount: "¥ 642,000" },
      { label: "11月", value: 50, amount: "¥ 728,500" },
      { label: "12月", value: 57, amount: "¥ 778,000" },
    ],
  },
};

const RECENT_ACTIVITIES = [
  { user: "LW", name: "林语微", action: "发布了 auth-gateway v2.14.0 至华东生产集群", time: "5 分钟前", color: "accent" as const },
  { user: "CZ", name: "陈子昂", action: "审批通过了「企业版配额扩容」工单 #4821", time: "22 分钟前", color: "success" as const },
  { user: "ZM", name: "周明远", action: "触发了 search-indexer 内存水位告警复查", time: "1 小时前", color: "warning" as const },
  { user: "SQ", name: "苏清禾", action: "导出了 12 月账单明细与结算汇总报表", time: "2 小时前", color: "default" as const },
];

function DashboardPageDemo() {
  const [range, setRange] = useState<"7d" | "30d" | "90d">("7d");
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);
  const current = DASHBOARD_SERIES[range];

  return (
    <DashboardPage
      header={
          <PageHeader
            title="运营总览工作台"
            subtitle="实时掌握核心营收、活跃规模、系统健康度与近期变更动态。"
            status={<Badge tone="success">实时同步</Badge>}
            actions={
              <>
                <Select
                  size="sm"
                  selectedKey={range}
                  onChange={(k) => setRange((k as "7d" | "30d" | "90d") ?? "7d")}
                  style={{ width: "128px" }}
                >
                  <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      <ListBox.Item id="7d" textValue="近 7 天">近 7 天</ListBox.Item>
                      <ListBox.Item id="30d" textValue="近 30 天">近 30 天</ListBox.Item>
                      <ListBox.Item id="90d" textValue="本季度">本季度</ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
                <Button size="sm" variant="primary">
                  <Plus size={14} aria-hidden="true" />
                  新建报表
                </Button>
              </>
            }
          />
        }
        kpis={
          <>
            <DashboardPage.StatCard
              label="累计营收"
              value={current.revenue}
              trend={<Chip size="sm" color="success" variant="soft">{current.revenueTrend}</Chip>}
              caption="较上一统计周期"
              icon={<DollarSign size={15} aria-hidden="true" />}
            />
            <DashboardPage.StatCard
              label="活跃企业用户"
              value={current.users}
              trend={<Chip size="sm" color="success" variant="soft">{current.usersTrend}</Chip>}
              caption="日活占比 68.4%"
              icon={<Users size={15} aria-hidden="true" />}
            />
            <DashboardPage.StatCard
              label="付费转化率"
              value={current.conversion}
              trend={<Chip size="sm" color="accent" variant="soft">{current.conversionTrend}</Chip>}
              caption="目标基准 4.50%"
              icon={<Activity size={15} aria-hidden="true" />}
            />
            <DashboardPage.StatCard
              label="核心服务 SLA"
              value={current.sla}
              trend={<Chip size="sm" color="success" variant="soft">达标</Chip>}
              caption="0 次 P0 级故障"
              icon={<ShieldCheck size={15} aria-hidden="true" />}
            />
          </>
        }
        primary={
          <Card>
            <Card.Header>
              <Card.Title>业务流量与营收趋势</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {/* Adaptive 3-column inline KPI summary strip */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "var(--spacing-md)",
                  }}
                >
                  {[
                    { value: current.periodSales, delta: current.periodSalesTrend, label: "周期销售额" },
                    { value: current.dailySales, delta: current.dailySalesTrend, label: "日均销售额" },
                    { value: current.totalOrders, delta: current.totalOrdersTrend, label: "成交订单数" },
                  ].map((stat) => (
                    <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
                        <span
                          style={{
                            fontSize: "20px",
                            lineHeight: "26px",
                            fontWeight: 600,
                            fontFamily: "var(--font-family-number)",
                            color: "var(--color-text-primary)",
                            fontVariantNumeric: "tabular-nums",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {stat.value}
                        </span>
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 500,
                            fontFamily: "var(--font-family-number)",
                            color: "var(--color-functional-success-active)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {stat.delta}
                        </span>
                      </div>
                      <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Clean Pill Bar Chart with horizontal gridlines & hover tooltip */}
                <div
                  role="img"
                  aria-label="业务流量与营收趋势柱状图"
                  style={{ display: "flex", flexDirection: "column" }}
                  onMouseLeave={() => setHoveredBarIdx(null)}
                >
                  <div style={{ display: "flex", alignItems: "stretch", height: "132px" }}>
                    {/* Y-axis ticks (60 / 40 / 20 / 0) */}
                    <div
                      style={{
                        width: "28px",
                        flexShrink: 0,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        paddingRight: "10px",
                        fontSize: "11px",
                        lineHeight: "1",
                        fontFamily: "var(--font-family-number)",
                        color: "var(--color-text-tertiary)",
                      }}
                    >
                      {[60, 40, 20, 0].map((tick) => (
                        <span key={tick}>{tick}</span>
                      ))}
                    </div>

                    {/* Horizontal gridlines + interactive pill bars */}
                    <div
                      style={{
                        position: "relative",
                        flex: 1,
                        display: "flex",
                        alignItems: "flex-end",
                        gap: "8px",
                        padding: "0 8px",
                      }}
                    >
                      {[0, 33.33, 66.66, 100].map((topPct) => (
                        <div
                          key={topPct}
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            top: `${topPct}%`,
                            borderTop: "1px solid var(--color-border-secondary)",
                            pointerEvents: "none",
                          }}
                        />
                      ))}

                      {current.bars.map((bar, idx) => {
                        const isHovered = hoveredBarIdx === idx;
                        const isDimmed = hoveredBarIdx !== null && !isHovered;
                        const barHeightPx = Math.max(16, Math.round((bar.value / 60) * 132));
                        return (
                          <div
                            key={bar.label}
                            onMouseEnter={() => setHoveredBarIdx(idx)}
                            style={{
                              position: "relative",
                              zIndex: isHovered ? 5 : 1,
                              flex: 1,
                              height: "100%",
                              display: "flex",
                              alignItems: "flex-end",
                              justifyContent: "center",
                              cursor: "pointer",
                            }}
                          >
                            <Tooltip isOpen={isHovered} delay={0} closeDelay={0}>
                              <Tooltip.Trigger>
                                <div
                                  style={{
                                    width: "16px",
                                    height: `${barHeightPx}px`,
                                    borderRadius: "var(--radius-full)",
                                    backgroundColor: isHovered
                                      ? "var(--color-primary-active)"
                                      : "var(--color-primary-default)",
                                    opacity: isDimmed ? 0.35 : 1,
                                    transform: isHovered ? "scaleX(1.12)" : "scaleX(1)",
                                    transition:
                                      "height var(--motion-duration-base) var(--motion-easing-standard), opacity var(--motion-duration-fast) var(--motion-easing-ease), transform var(--motion-duration-fast) var(--motion-easing-ease), background-color var(--motion-duration-fast) var(--motion-easing-ease)",
                                  }}
                                />
                              </Tooltip.Trigger>
                              <Tooltip.Content placement="top" showArrow offset={8}>
                                <span style={{ color: "var(--color-text-secondary)", marginRight: "6px" }}>
                                  {bar.label}
                                </span>
                                <strong style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)" }}>
                                  {bar.amount}
                                </strong>
                                <span style={{ color: "var(--color-text-tertiary)", marginLeft: "6px", fontFamily: "var(--font-family-number)" }}>
                                  ({bar.value}w)
                                </span>
                              </Tooltip.Content>
                            </Tooltip>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* X-axis ticks */}
                  <div style={{ display: "flex", paddingLeft: "28px", paddingTop: "8px" }}>
                    <div style={{ flex: 1, display: "flex", gap: "8px", padding: "0 8px" }}>
                      {current.bars.map((bar, idx) => (
                        <span
                          key={`x-${bar.label}`}
                          style={{
                            flex: 1,
                            textAlign: "center",
                            fontSize: "12px",
                            fontWeight: hoveredBarIdx === idx ? 600 : 400,
                            color:
                              hoveredBarIdx === idx
                                ? "var(--color-text-primary)"
                                : "var(--color-text-tertiary)",
                            transition: "color var(--motion-duration-fast) var(--motion-easing-ease)",
                          }}
                        >
                          {bar.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card.Content>
          </Card>
        }
        secondary={
          <Card>
            <Card.Header>
              <Card.Title>季度目标与配额</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <ProgressBar value={82} color="accent">
                  <Label>Q4 营收目标达成进度</Label>
                  <ProgressBar.Output />
                  <ProgressBar.Track />
                </ProgressBar>
                <Meter value={68} color="success" valueLabel="68% · 正常">
                  <Label>计算节点容量</Label>
                  <Meter.Output />
                  <Meter.Track />
                </Meter>
                <ProgressBar value={86} color="warning">
                  <Label>API 调用配额</Label>
                  <ProgressBar.Output />
                  <ProgressBar.Track />
                </ProgressBar>
                <Meter value={54} color="default" valueLabel="540 GB / 1 TB">
                  <Label>对象存储空间</Label>
                  <Meter.Output />
                  <Meter.Track />
                </Meter>

                <Separator variant="secondary" />

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "12px",
                  }}
                >
                  <Surface
                    variant="secondary"
                    style={{ padding: "8px 12px", borderRadius: "var(--radius-lg)" }}
                  >
                    <div style={{ fontSize: "11px", color: "var(--color-text-tertiary)" }}>
                      预计达标时间
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        fontFamily: "var(--font-family-number)",
                        color: "var(--color-text-primary)",
                        marginTop: "2px",
                      }}
                    >
                      12 月 26 日
                    </div>
                  </Surface>
                  <Surface
                    variant="secondary"
                    style={{ padding: "8px 12px", borderRadius: "var(--radius-lg)" }}
                  >
                    <div style={{ fontSize: "11px", color: "var(--color-text-tertiary)" }}>
                      配额重置倒计时
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        fontFamily: "var(--font-family-number)",
                        color: "var(--color-text-primary)",
                        marginTop: "2px",
                      }}
                    >
                      17 天
                    </div>
                  </Surface>
                </div>
              </div>
            </Card.Content>
          </Card>
        }
        aside={
          <Card>
            <Card.Header>
              <Card.Title>实时变更动态</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {RECENT_ACTIVITIES.map((act, idx) => (
                  <div
                    key={idx}
                    style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}
                  >
                    <Avatar size="sm" color={act.color} variant="soft">
                      <Avatar.Fallback>{act.user}</Avatar.Fallback>
                    </Avatar>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "13px", lineHeight: "18px", color: "var(--color-text-primary)" }}>
                        <strong>{act.name}</strong> {act.action}
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--color-text-tertiary)", marginTop: "2px" }}>
                        {act.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Content>
          </Card>
        }
      >
        <Card>
          <Card.Header>
            <Card.Title>核心服务实时状态</Card.Title>
          </Card.Header>
          <Card.Content>
            <Table removeWrapper>
              <Table.ScrollContainer>
                <Table.Content aria-label="核心服务实时状态">
                  <Table.Header>
                    <Table.Column id="name" isRowHeader>服务名称</Table.Column>
                    <Table.Column id="region">可用区</Table.Column>
                    <Table.Column id="status">状态</Table.Column>
                    <Table.Column id="qps" align="right">峰值 QPS</Table.Column>
                  </Table.Header>
                  <Table.Body>
                    {SERVICE_ROWS.slice(0, 4).map((row) => (
                      <Table.Row key={row.id} id={row.id}>
                        <Table.Cell>
                          <span style={{ fontWeight: 500 }}>{row.name}</span>
                        </Table.Cell>
                        <Table.Cell>{row.region}</Table.Cell>
                        <Table.Cell>
                          <ServiceStatusChip status={row.status} />
                        </Table.Cell>
                        <Table.Cell align="right">
                          <span style={{ fontFamily: "var(--font-family-number)" }}>{row.qps}</span>
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
            </Table>
          </Card.Content>
        </Card>
      </DashboardPage>
  );
}

interface PatternCatalogItem {
  id: PatternTemplateId;
  name: string;
  code: string;
  desc: string;
  tags: string[];
  Icon: typeof LayoutDashboard;
}

const PATTERN_CATALOG: ReadonlyArray<PatternCatalogItem> = [
  {
    id: "dashboard",
    name: "运营总览工作台",
    code: "DashboardPage",
    desc: "基于 1440px 8 列弹性栅格：240px 侧边栏 + 56px 顶栏 + 2×4 KPI 行 + 5:3 趋势与配额 + 5:3 表格与动态。",
    tags: ["AppShell", "8-Col Grid", "StatCard", "Table"],
    Icon: LayoutDashboard,
  },
  {
    id: "list",
    name: "标准查询列表页",
    code: "ListPage",
    desc: "8 列通栏筛选面板 + 批量操作工具栏 + 多选数据表格 + 分页器 + 右侧详情抽屉，覆盖 80% 后台管理页。",
    tags: ["SearchField", "Toolbar", "Table", "Drawer"],
    Icon: ListFilter,
  },
  {
    id: "form",
    name: "标准表单编辑页",
    code: "FormPage",
    desc: "6 列聚焦阅读宽度（860px）、顶部状态提示、Fieldset 逻辑分组与底部操作栏。",
    tags: ["Form", "Fieldset", "Select", "DatePicker"],
    Icon: FileEdit,
  },
  {
    id: "detail",
    name: "实体详情页",
    code: "DetailPage",
    desc: "面包屑导航、关键指标摘要条、6:2 主内容标签页与右侧团队/元数据辅助栏。",
    tags: ["Breadcrumbs", "Tabs", "Meter", "AvatarGroup"],
    Icon: FileText,
  },
  {
    id: "settings",
    name: "工作空间设置中心",
    code: "SettingsPage",
    desc: "水平 Tabs 分区与全宽 8 列配置区，支持资源配额可视化、令牌管理与标准 SettingsPage.Row 配置项行。",
    tags: ["Tabs", "SettingsRow", "Switch", "Meter"],
    Icon: Settings,
  },
  {
    id: "ai-cluster",
    name: "AI 算力集群监控与配额",
    code: "AI Acceptance",
    desc: "基于新版 SKILL.md 与 AGENTS.md 实测生成的真实业务页：集群切换、GPU 节点监控、团队配额水位、抽屉遥测与扩容审批。",
    tags: ["DashboardPage", "Drawer", "Modal", "AlertDialog"],
    Icon: Cpu,
  },
  {
    id: "iot-recharge",
    name: "物联网流量充值",
    code: "IoT Business",
    desc: "冷热通云平台真实业务原型改造：设备流量查询、包年套餐订购、模拟支付/生效状态机、套餐段记录与演示场景控制台。",
    tags: ["PageHeader", "Tabs", "Modal", "Disclosure"],
    Icon: Wifi,
  },
];

function TemplateWireframePreview({ id }: { id: PatternTemplateId }) {
  return (
    <div
      style={{
        position: "relative",
        height: "184px",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--color-border-secondary)",
        backgroundColor: "var(--color-background-layout)",
        overflow: "hidden",
        display: "flex",
      }}
      aria-hidden="true"
    >
      {/* Mini left sidebar */}
      <div
        style={{
          width: "44px",
          flexShrink: 0,
          backgroundColor: "var(--color-background-container)",
          borderRight: "1px solid var(--color-border-secondary)",
          padding: "10px 8px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <div style={{ width: "20px", height: "20px", borderRadius: "6px", backgroundColor: "var(--color-primary-default)", margin: "0 auto 4px" }} />
        {[0, 1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            style={{
              height: "8px",
              borderRadius: "4px",
              backgroundColor:
                (id === "dashboard" && idx === 0) ||
                (id === "list" && idx === 1) ||
                (id === "form" && idx === 2) ||
                (id === "detail" && idx === 3) ||
                (id === "settings" && idx === 4)
                  ? "var(--color-primary-bg-hover)"
                  : "var(--color-fill-secondary)",
            }}
          />
        ))}
      </div>

      {/* Mini body (topbar + page wireframe) */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Mini topbar */}
        <div
          style={{
            height: "24px",
            backgroundColor: "var(--color-background-container)",
            borderBottom: "1px solid var(--color-border-secondary)",
            padding: "0 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ width: "60px", height: "6px", borderRadius: "3px", backgroundColor: "var(--color-fill-default)" }} />
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <div style={{ width: "44px", height: "10px", borderRadius: "4px", backgroundColor: "var(--color-fill-secondary)" }} />
            <div style={{ width: "12px", height: "12px", borderRadius: "999px", backgroundColor: "var(--color-primary-bg-hover)" }} />
          </div>
        </div>

        {/* Mini content by template */}
        <div style={{ flex: 1, padding: "10px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {id === "dashboard" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px" }}>
                {[0, 1, 2, 3].map((k) => (
                  <div
                    key={k}
                    style={{
                      height: "32px",
                      borderRadius: "6px",
                      backgroundColor: "var(--color-background-container)",
                      border: "1px solid var(--color-border-secondary)",
                      padding: "5px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ width: "55%", height: "4px", borderRadius: "2px", backgroundColor: "var(--color-fill-default)" }} />
                    <div style={{ width: "80%", height: "7px", borderRadius: "2px", backgroundColor: "var(--color-text-secondary)", opacity: 0.45 }} />
                  </div>
                ))}
              </div>
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "2fr 1fr", gap: "6px" }}>
                <div
                  style={{
                    borderRadius: "6px",
                    backgroundColor: "var(--color-background-container)",
                    border: "1px solid var(--color-border-secondary)",
                    padding: "8px",
                    display: "flex",
                    alignItems: "flex-end",
                    gap: "6px",
                  }}
                >
                  {[42, 66, 52, 82, 92, 60, 74].map((h, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${h}%`,
                        borderRadius: "2px 2px 0 0",
                        backgroundColor: "var(--color-primary-default)",
                        opacity: 0.85,
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    borderRadius: "6px",
                    backgroundColor: "var(--color-background-container)",
                    border: "1px solid var(--color-border-secondary)",
                    padding: "8px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <div style={{ width: "32px", height: "32px", borderRadius: "999px", border: "4px solid var(--color-primary-default)", margin: "0 auto" }} />
                  <div style={{ height: "5px", borderRadius: "999px", backgroundColor: "var(--color-functional-success-default)", width: "75%" }} />
                  <div style={{ height: "5px", borderRadius: "999px", backgroundColor: "var(--color-functional-warning-default)", width: "88%" }} />
                </div>
              </div>
            </>
          )}

          {id === "list" && (
            <>
              <div style={{ height: "24px", borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)", display: "flex", alignItems: "center", gap: "6px", padding: "0 8px" }}>
                <div style={{ width: "72px", height: "10px", borderRadius: "4px", backgroundColor: "var(--color-fill-secondary)" }} />
                <div style={{ width: "48px", height: "10px", borderRadius: "4px", backgroundColor: "var(--color-fill-secondary)" }} />
                <div style={{ marginLeft: "auto", width: "32px", height: "12px", borderRadius: "4px", backgroundColor: "var(--color-primary-default)" }} />
              </div>
              <div style={{ flex: 1, borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)", padding: "8px", display: "flex", flexDirection: "column", gap: "7px" }}>
                <div style={{ height: "10px", borderRadius: "3px", backgroundColor: "var(--color-fill-secondary)" }} />
                {[0, 1, 2, 3].map((r) => (
                  <div key={r} style={{ height: "10px", borderRadius: "3px", backgroundColor: "var(--color-fill-tertiary)" }} />
                ))}
              </div>
            </>
          )}

          {id === "form" && (
            <div style={{ flex: 1, width: "78%", margin: "0 auto", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ flex: 1, borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)", padding: "8px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                {[0, 1, 2, 3].map((f) => (
                  <div key={f} style={{ height: "16px", borderRadius: "4px", backgroundColor: "var(--color-fill-tertiary)", border: "1px solid var(--color-border-secondary)" }} />
                ))}
              </div>
              <div style={{ height: "22px", borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "6px", padding: "0 8px" }}>
                <div style={{ width: "26px", height: "10px", borderRadius: "3px", backgroundColor: "var(--color-fill-secondary)" }} />
                <div style={{ width: "32px", height: "10px", borderRadius: "3px", backgroundColor: "var(--color-primary-default)" }} />
              </div>
            </div>
          )}

          {id === "detail" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{ height: "26px", borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)" }} />
                ))}
              </div>
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "2fr 1fr", gap: "6px" }}>
                <div style={{ borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)" }} />
                <div style={{ borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)" }} />
              </div>
            </>
          )}

          {id === "settings" && (
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "64px 1fr", gap: "8px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ height: "14px", borderRadius: "4px", backgroundColor: "var(--color-primary-bg-hover)" }} />
                <div style={{ height: "14px", borderRadius: "4px", backgroundColor: "var(--color-fill-secondary)" }} />
              </div>
              <div style={{ borderRadius: "6px", backgroundColor: "var(--color-background-container)", border: "1px solid var(--color-border-secondary)", padding: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {[0, 1, 2].map((r) => (
                  <div key={r} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ width: "55%", height: "8px", borderRadius: "3px", backgroundColor: "var(--color-fill-secondary)" }} />
                    <div style={{ width: "22px", height: "12px", borderRadius: "999px", backgroundColor: r === 0 ? "var(--color-primary-default)" : "var(--color-fill-default)" }} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const GRID_SPEC_ITEMS = [
  { label: "画布宽度", value: "1440px" },
  { label: "左侧导航面板", value: "240px" },
  { label: "顶部导航高度", value: "56px" },
  { label: "主内容区", value: "1200px" },
  { label: "栅格列数", value: "8 列（Stretch）" },
  { label: "栅格间距", value: "16px" },
  { label: "页面边距", value: "24px" },
  { label: "最小页面高度", value: "1024px" },
];

export function PatternsShowcase({
  onOpenTemplate,
}: {
  onOpenTemplate: (id: PatternTemplateId) => void;
}) {
  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">页面工程标准</h2>
          <p className="docs-section-header__desc">
            采用 <strong>1440px 标准桌面端 8 列弹性栅格系统</strong>（<code>AppShell</code> + 5 套业务模板），右侧无额外留白、主内容区占满剩余宽度。点击任意卡片进入
            <strong>全屏二级预览页</strong>体验完整布局。
          </p>
        </div>
        <Badge tone="primary">1440px · 8-Col</Badge>
      </div>

      {/* 1440px Grid Core Spec Summary */}
      <Card>
        <Card.Header>
          <Card.Title>1440px 桌面端栅格核心参数</Card.Title>
          <Card.Description>
            基准校验：1440px = 240px 导航 + 1200px 主内容区；主内容可用宽 1152px = 8 × 130px + 7 × 16px（右侧无额外留白）。
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "12px",
            }}
          >
            {GRID_SPEC_ITEMS.map((spec) => (
              <Surface
                key={spec.label}
                variant="secondary"
                style={{ padding: "10px 12px", borderRadius: "var(--radius-md)" }}
              >
                <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                  {spec.label}
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    fontFamily: "var(--font-family-number)",
                    color: "var(--color-text-primary)",
                    marginTop: "2px",
                  }}
                >
                  {spec.value}
                </div>
              </Surface>
            ))}
          </div>
        </Card.Content>
      </Card>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "20px",
        }}
      >
        {PATTERN_CATALOG.map((item) => {
          const IconComp = item.Icon;
          return (
            <Card key={item.id} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <TemplateWireframePreview id={item.id} />

              <Card.Header>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <IconComp size={16} aria-hidden="true" style={{ color: "var(--color-primary-default)" }} />
                    <Card.Title>{item.name}</Card.Title>
                  </div>
                  <Badge variant="soft" color="accent">{item.code}</Badge>
                </div>
                <Card.Description>{item.desc}</Card.Description>
              </Card.Header>

              <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                {item.tags.map((tag) => (
                  <Chip key={tag} size="sm" variant="tertiary">
                    {tag}
                  </Chip>
                ))}
              </div>

              <Card.Footer style={{ marginTop: "auto", paddingTop: "4px", justifyContent: "flex-end" }}>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => onOpenTemplate(item.id)}
                >
                  打开全屏预览
                  <ExternalLink size={14} aria-hidden="true" />
                </Button>
              </Card.Footer>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function PatternFullPageView({
  templateId,
  onSelectTemplate,
  onBack,
}: {
  templateId: PatternTemplateId;
  onSelectTemplate: (id: PatternTemplateId) => void;
  onBack: () => void;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const activeMeta =
    PATTERN_CATALOG.find((item) => item.id === templateId) ?? PATTERN_CATALOG[0];

  const renderTemplate = () => {
    switch (templateId) {
      case "list":
        return <ListPageDemo />;
      case "form":
        return <FormPageDemo />;
      case "detail":
        return <DetailPageDemo />;
      case "settings":
        return <SettingsPageDemo />;
      case "ai-cluster":
        return <AiClusterPage />;
      case "iot-recharge":
        return <IotRechargePage />;
      case "dashboard":
      default:
        return <DashboardPageDemo />;
    }
  };

  return (
    <AppShell
      isSidebarCollapsed={sidebarCollapsed}
      sidebar={
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            padding: sidebarCollapsed ? "14px 10px" : "14px 12px",
            gap: "16px",
          }}
        >
          {/* Brand row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: sidebarCollapsed ? "center" : "flex-start",
              gap: "10px",
              minHeight: "32px",
              padding: sidebarCollapsed ? "0" : "0 4px",
            }}
          >
            <img
              src="/new-logo-mark.svg"
              alt=""
              aria-hidden="true"
              style={{ width: "26px", height: "26px", flexShrink: 0 }}
            />
            {!sidebarCollapsed && (
              <span
                style={{
                  fontWeight: 600,
                  fontSize: "15px",
                  color: "var(--color-text-primary)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Next Console
              </span>
            )}
          </div>

          {/* Sidebar Nav Items */}
          <div style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
            {!sidebarCollapsed && (
              <div
                style={{
                  padding: "4px 8px",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--color-text-tertiary)",
                  letterSpacing: "0.04em",
                }}
              >
                页面标准模板
              </div>
            )}
            {PATTERN_CATALOG.map((item) => {
              const IconComp = item.Icon;
              const isActive = item.id === templateId;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.name}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectTemplate(item.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: sidebarCollapsed ? "center" : "flex-start",
                    gap: "10px",
                    height: "36px",
                    padding: sidebarCollapsed ? "0" : "0 10px",
                    borderRadius: "var(--radius-md)",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: "13px",
                    fontWeight: isActive ? 600 : 400,
                    backgroundColor: isActive
                      ? "var(--color-primary-bg-default)"
                      : "transparent",
                    color: isActive
                      ? "var(--color-primary-default)"
                      : "var(--color-text-secondary)",
                    transition: "background-color var(--motion-duration-fast) var(--motion-easing-ease)",
                  }}
                >
                  <IconComp size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                  {!sidebarCollapsed && (
                    <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {item.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom User Footer */}
          <Separator variant="secondary" />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: sidebarCollapsed ? "center" : "flex-start",
              gap: "10px",
              padding: "2px 4px",
            }}
          >
            <Avatar size="sm" color="accent" variant="soft">
              <Avatar.Fallback>LW</Avatar.Fallback>
            </Avatar>
            {!sidebarCollapsed && (
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--color-text-primary)" }}>
                  林语微
                </div>
                <div style={{ fontSize: "11px", color: "var(--color-text-tertiary)" }}>
                  系统管理员
                </div>
              </div>
            )}
          </div>
        </div>
      }
      topbar={
        <>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
            <Button
              size="sm"
              variant="ghost"
              aria-label={sidebarCollapsed ? "展开侧边栏" : "收起侧边栏"}
              title={sidebarCollapsed ? "展开侧边栏" : "收起侧边栏"}
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              style={{ padding: "0 6px" }}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen size={16} aria-hidden="true" />
              ) : (
                <PanelLeftClose size={16} aria-hidden="true" />
              )}
            </Button>
            <Breadcrumbs>
              <Breadcrumbs.Item href="#console" onClick={(e) => e.preventDefault()}>
                控制台
              </Breadcrumbs.Item>
              <Breadcrumbs.Item>{activeMeta.name}</Breadcrumbs.Item>
            </Breadcrumbs>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <SearchField aria-label="全局搜索" style={{ width: "220px" }}>
              <SearchField.Group>
                <SearchField.SearchIcon />
                <SearchField.Input placeholder="搜索服务、工单、文档..." />
                <SearchField.ClearButton />
              </SearchField.Group>
            </SearchField>
            <Badge.Anchor>
              <Button size="sm" variant="ghost" aria-label="消息通知" style={{ padding: "0 8px" }}>
                <Bell size={16} aria-hidden="true" />
              </Button>
              <Badge color="danger" size="sm">3</Badge>
            </Badge.Anchor>
          </div>
        </>
      }
    >
      {renderTemplate()}

      <div
        style={{
          position: "fixed",
          right: "20px",
          bottom: "20px",
          zIndex: 100,
        }}
      >
        <Button
          size="sm"
          variant="secondary"
          onClick={onBack}
          style={{
            borderRadius: "var(--radius-full)",
            boxShadow: "var(--shadow-lg)",
            backgroundColor: "var(--color-background-elevated)",
            border: "1px solid var(--color-border-default)",
            paddingInline: "14px",
          }}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          返回设计文档
        </Button>
      </div>
    </AppShell>
  );
}
