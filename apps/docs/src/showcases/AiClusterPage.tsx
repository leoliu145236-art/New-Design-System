import { useMemo, useState } from "react";
import { DashboardPage, PageHeader } from "@next-design/patterns";
import {
  Alert,
  AlertDialog,
  Avatar,
  Badge,
  Button,
  Card,
  Chip,
  Drawer,
  Form,
  Input,
  Label,
  ListBox,
  Meter,
  Modal,
  NumberField,
  ProgressBar,
  SearchField,
  Select,
  Separator,
  Surface,
  Table,
  TextArea,
  Tooltip,
} from "@next-design/react";
import {
  Activity,
  Cpu,
  Eye,
  Flame,
  Gauge,
  Layers,
  Plus,
  PowerOff,
  RefreshCw,
} from "lucide-react";

type ClusterRegion = "all" | "sh-h100" | "bj-a100" | "sg-h200";
type NodeStatus = "healthy" | "busy" | "draining";

interface GpuNode {
  id: string;
  cluster: Exclude<ClusterRegion, "all">;
  clusterLabel: string;
  model: string;
  cards: string;
  vram: number;
  util: number;
  temp: string;
  status: NodeStatus;
  jobs: number;
}

interface QuotaRequest {
  id: string;
  team: string;
  requester: string;
  initials: string;
  color: "accent" | "success" | "warning" | "danger";
  request: string;
  reason: string;
  status: "pending" | "approved";
  time: string;
}

const CLUSTER_NODES: GpuNode[] = [
  { id: "gpu-sh-01", cluster: "sh-h100", clusterLabel: "华东-上海 H100", model: "NVIDIA H100 80G", cards: "8 / 8", vram: 86, util: 91, temp: "68°C", status: "healthy", jobs: 4 },
  { id: "gpu-sh-02", cluster: "sh-h100", clusterLabel: "华东-上海 H100", model: "NVIDIA H100 80G", cards: "8 / 8", vram: 79, util: 84, temp: "65°C", status: "healthy", jobs: 3 },
  { id: "gpu-sh-04", cluster: "sh-h100", clusterLabel: "华东-上海 H100", model: "NVIDIA H100 80G", cards: "8 / 8", vram: 96, util: 97, temp: "78°C", status: "busy", jobs: 6 },
  { id: "gpu-bj-01", cluster: "bj-a100", clusterLabel: "华北-北京 A100", model: "NVIDIA A100 80G", cards: "8 / 8", vram: 74, util: 80, temp: "63°C", status: "healthy", jobs: 4 },
  { id: "gpu-bj-03", cluster: "bj-a100", clusterLabel: "华北-北京 A100", model: "NVIDIA A100 80G", cards: "6 / 8", vram: 52, util: 58, temp: "56°C", status: "draining", jobs: 1 },
  { id: "gpu-sg-01", cluster: "sg-h200", clusterLabel: "亚太-新加坡 H200", model: "NVIDIA H200 141G", cards: "8 / 8", vram: 82, util: 88, temp: "66°C", status: "healthy", jobs: 5 },
];

const INITIAL_REQUESTS: QuotaRequest[] = [
  { id: "QR-309", team: "基础模型预训练组", requester: "林语微", initials: "LW", color: "accent", request: "+32 卡 H100", reason: "v3.2 长上下文预训练阶段扩卡", status: "pending", time: "12 分钟前" },
  { id: "QR-308", team: "多模态推理平台组", requester: "陈子昂", initials: "CZ", color: "success", request: "+16 卡 H200", reason: "晚高峰视觉推理弹性副本扩容", status: "pending", time: "45 分钟前" },
  { id: "QR-305", team: "企业 Agent 研发组", requester: "周明远", initials: "ZM", color: "warning", request: "+8 卡 A100", reason: "强化学习评测基准集群", status: "approved", time: "3 小时前" },
  { id: "QR-301", team: "安全对齐评测组", requester: "苏清禾", initials: "SQ", color: "danger", request: "+8 卡 A100", reason: "红队自动化安全压测任务", status: "approved", time: "昨天 17:40" },
];

const CLUSTER_EVENTS = [
  { initials: "LW", name: "林语微", action: "将 gpu-bj-03 设为维护排空状态以升级驱动", time: "18 分钟前", color: "accent" as const },
  { initials: "CZ", name: "陈子昂", action: "启用华东 H100 集群推理弹性抢占策略", time: "1 小时前", color: "success" as const },
  { initials: "ZM", name: "周明远", action: "审批通过「企业 Agent 研发组」+8 卡配额申请", time: "3 小时前", color: "warning" as const },
  { initials: "SQ", name: "苏清禾", action: "导出 12 月 GPU 算力分账与利用率周报", time: "昨天 19:20", color: "danger" as const },
];

function NodeStatusChip({ status }: { status: NodeStatus }) {
  if (status === "healthy") {
    return <Chip size="sm" color="success" variant="soft">运行中</Chip>;
  }
  if (status === "busy") {
    return <Chip size="sm" color="warning" variant="soft">高负载</Chip>;
  }
  return <Chip size="sm" color="default" variant="soft">排空中</Chip>;
}

export function AiClusterPage() {
  const [region, setRegion] = useState<ClusterRegion>("all");
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | NodeStatus>("all");
  const [nodes, setNodes] = useState<GpuNode[]>(CLUSTER_NODES);
  const [requests, setRequests] = useState<QuotaRequest[]>(INITIAL_REQUESTS);

  const [inspectNode, setInspectNode] = useState<GpuNode | null>(null);
  const [pendingDrain, setPendingDrain] = useState<GpuNode | null>(null);
  const [quotaModalOpen, setQuotaModalOpen] = useState(false);
  const [newTeam, setNewTeam] = useState("基础模型预训练组");
  const [newCards, setNewCards] = useState(16);
  const [newReason, setNewReason] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const regionNodes = useMemo(
    () => (region === "all" ? nodes : nodes.filter((n) => n.cluster === region)),
    [nodes, region],
  );

  const filteredNodes = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return regionNodes.filter((n) => {
      if (statusFilter !== "all" && n.status !== statusFilter) return false;
      if (!q) return true;
      return n.id.toLowerCase().includes(q) || n.model.toLowerCase().includes(q);
    });
  }, [regionNodes, keyword, statusFilter]);

  const avgUtil = useMemo(() => {
    if (regionNodes.length === 0) return 0;
    return Math.round(regionNodes.reduce((sum, n) => sum + n.util, 0) / regionNodes.length);
  }, [regionNodes]);

  const totalJobs = useMemo(
    () => regionNodes.reduce((sum, n) => sum + n.jobs, 0),
    [regionNodes],
  );

  const handleApprove = (id: string) => {
    setRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "approved" } : item)),
    );
    setFeedbackMsg(`已批准配额工单 ${id}，调度器正在分配目标算力卡。`);
  };

  const handleConfirmDrain = () => {
    if (!pendingDrain) return;
    const targetId = pendingDrain.id;
    setNodes((prev) =>
      prev.map((n) => (n.id === targetId ? { ...n, status: "draining" } : n)),
    );
    setPendingDrain(null);
    setFeedbackMsg(`节点 ${targetId} 已进入排空状态，停止接收新训练任务。`);
  };

  const handleSubmitQuota = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `QR-${310 + requests.length}`;
    setRequests((prev) => [
      {
        id,
        team: newTeam,
        requester: "林语微",
        initials: "LW",
        color: "accent",
        request: `+${newCards} 卡 H100`,
        reason: newReason.trim() || "常规算力池弹性扩容申请",
        status: "pending",
        time: "刚刚",
      },
      ...prev,
    ]);
    setQuotaModalOpen(false);
    setNewReason("");
    setFeedbackMsg(`已提交配额扩容工单 ${id}（${newTeam} +${newCards} 卡）。`);
  };

  return (
    <>
      <DashboardPage
        header={
          <PageHeader
            title="AI 算力集群监控与配额管理"
            subtitle="实时监控 GPU 算力集群利用率、任务队列负载与多团队配额水位。"
            status={<Badge color="success" variant="soft">集群运行中</Badge>}
            actions={
              <>
                <Select
                  size="sm"
                  selectedKey={region}
                  onChange={(k) => setRegion((k as ClusterRegion) ?? "all")}
                  style={{ width: "172px" }}
                >
                  <Select.Trigger aria-label="选择算力集群">
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      <ListBox.Item id="all" textValue="全部算力集群">全部算力集群</ListBox.Item>
                      <ListBox.Item id="sh-h100" textValue="华东-上海 H100">华东-上海 H100</ListBox.Item>
                      <ListBox.Item id="bj-a100" textValue="华北-北京 A100">华北-北京 A100</ListBox.Item>
                      <ListBox.Item id="sg-h200" textValue="亚太-新加坡 H200">亚太-新加坡 H200</ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
                <Button size="sm" variant="primary" onClick={() => setQuotaModalOpen(true)}>
                  <Plus size={14} aria-hidden="true" />
                  申请配额扩容
                </Button>
              </>
            }
          />
        }
        kpis={
          <>
            <DashboardPage.StatCard
              label="在线 GPU 算力卡"
              value={`${regionNodes.length * 8} 卡`}
              trend={<Chip size="sm" color="success" variant="soft">99.2% 在线</Chip>}
              caption={`覆盖 ${regionNodes.length} 台高密计算节点`}
              icon={<Cpu size={15} aria-hidden="true" />}
            />
            <DashboardPage.StatCard
              label="平均 GPU 利用率"
              value={`${avgUtil}%`}
              trend={<Chip size="sm" color={avgUtil > 85 ? "warning" : "accent"} variant="soft">+5.4%</Chip>}
              caption="近 1 小时集群均值"
              icon={<Gauge size={15} aria-hidden="true" />}
            />
            <DashboardPage.StatCard
              label="运行中训练/推理任务"
              value={`${totalJobs} 个`}
              trend={<Chip size="sm" color="accent" variant="soft">排队 3 个</Chip>}
              caption="平均调度等待 1.8 min"
              icon={<Layers size={15} aria-hidden="true" />}
            />
            <DashboardPage.StatCard
              label="本月算力预算消耗"
              value="78.4%"
              trend={<Chip size="sm" color="success" variant="soft">预算可控</Chip>}
              caption="剩余可用额度 ¥ 428,000"
              icon={<Activity size={15} aria-hidden="true" />}
            />
          </>
        }
        primary={
          <Card>
            <Card.Header>
              <Card.Title>GPU 计算节点实时状态</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
                {feedbackMsg && (
                  <Alert status="success">
                    <Alert.Indicator />
                    <Alert.Content>
                      <Alert.Title>{feedbackMsg}</Alert.Title>
                    </Alert.Content>
                  </Alert>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                  <SearchField
                    size="sm"
                    value={keyword}
                    onChange={setKeyword}
                    aria-label="搜索计算节点"
                    style={{ width: "220px" }}
                  >
                    <SearchField.Group>
                      <SearchField.SearchIcon />
                      <SearchField.Input placeholder="节点 ID / GPU 型号..." />
                      <SearchField.ClearButton />
                    </SearchField.Group>
                  </SearchField>
                  <Select
                    size="sm"
                    selectedKey={statusFilter}
                    onChange={(k) => setStatusFilter((k as "all" | NodeStatus) ?? "all")}
                    style={{ width: "140px" }}
                  >
                    <Select.Trigger aria-label="按节点状态筛选">
                      <Select.Value />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        <ListBox.Item id="all" textValue="全部状态">全部状态</ListBox.Item>
                        <ListBox.Item id="healthy" textValue="运行中">运行中</ListBox.Item>
                        <ListBox.Item id="busy" textValue="高负载">高负载</ListBox.Item>
                        <ListBox.Item id="draining" textValue="排空中">排空中</ListBox.Item>
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  {(keyword || statusFilter !== "all") && (
                    <Button
                      size="sm"
                      variant="tertiary"
                      onClick={() => {
                        setKeyword("");
                        setStatusFilter("all");
                      }}
                    >
                      <RefreshCw size={14} aria-hidden="true" />
                      重置
                    </Button>
                  )}
                </div>

                <Table removeWrapper>
                  <Table.ScrollContainer>
                    <Table.Content aria-label="GPU 计算节点列表">
                      <Table.Header>
                        <Table.Column id="id" isRowHeader>节点 ID</Table.Column>
                        <Table.Column id="model">GPU 规格</Table.Column>
                        <Table.Column id="status">状态</Table.Column>
                        <Table.Column id="vram" align="right">显存</Table.Column>
                        <Table.Column id="temp" align="right">温度</Table.Column>
                        <Table.Column id="action" align="right">操作</Table.Column>
                      </Table.Header>
                      <Table.Body emptyContent="没有匹配的计算节点">
                        {filteredNodes.map((node) => (
                          <Table.Row key={node.id} id={node.id}>
                            <Table.Cell>
                              <div style={{ display: "flex", flexDirection: "column" }}>
                                <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                                  {node.id}
                                </span>
                                <span style={{ fontSize: "11px", color: "var(--color-text-tertiary)" }}>
                                  {node.clusterLabel}
                                </span>
                              </div>
                            </Table.Cell>
                            <Table.Cell>{node.model}</Table.Cell>
                            <Table.Cell>
                              <NodeStatusChip status={node.status} />
                            </Table.Cell>
                            <Table.Cell align="right">
                              <span style={{ fontFamily: "var(--font-family-number)" }}>{node.vram}%</span>
                            </Table.Cell>
                            <Table.Cell align="right">
                              <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-secondary)" }}>
                                {node.temp}
                              </span>
                            </Table.Cell>
                            <Table.Cell align="right">
                              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                                <Tooltip delay={0} closeDelay={0}>
                                  <Tooltip.Trigger>
                                    <Button
                                      size="sm"
                                      iconOnly
                                      variant="tertiary"
                                      aria-label="查看节点详情"
                                      onClick={() => setInspectNode(node)}
                                    >
                                      <Eye size={14} aria-hidden="true" />
                                    </Button>
                                  </Tooltip.Trigger>
                                  <Tooltip.Content placement="top" showArrow>
                                    查看遥测详情
                                  </Tooltip.Content>
                                </Tooltip>
                                <Tooltip delay={0} closeDelay={0}>
                                  <Tooltip.Trigger>
                                    <Button
                                      size="sm"
                                      iconOnly
                                      variant="danger-light"
                                      aria-label="排空节点"
                                      disabled={node.status === "draining"}
                                      onClick={() => setPendingDrain(node)}
                                    >
                                      <PowerOff size={14} aria-hidden="true" />
                                    </Button>
                                  </Tooltip.Trigger>
                                  <Tooltip.Content placement="top" showArrow>
                                    排空维护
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
              </div>
            </Card.Content>
          </Card>
        }
        secondary={
          <Card>
            <Card.Header>
              <Card.Title>团队算力配额水位</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <Meter value={92} color="danger" valueLabel="236 / 256 卡">
                  <Label>基础模型预训练组</Label>
                  <Meter.Output />
                  <Meter.Track />
                </Meter>
                <Meter value={76} color="accent" valueLabel="98 / 128 卡">
                  <Label>多模态推理平台组</Label>
                  <Meter.Output />
                  <Meter.Track />
                </Meter>
                <ProgressBar value={68} color="warning">
                  <Label>企业 Agent 研发组（44 / 64 卡）</Label>
                  <ProgressBar.Output />
                  <ProgressBar.Track />
                </ProgressBar>
                <Meter value={58} color="success" valueLabel="58 / 100 TB">
                  <Label>高速 NVMe 训练缓存</Label>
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
                  <Surface variant="secondary" style={{ padding: "10px 12px", borderRadius: "var(--radius-lg)" }}>
                    <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                      空闲可调度算力
                    </div>
                    <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                      42 卡
                    </div>
                  </Surface>
                  <Surface variant="secondary" style={{ padding: "10px 12px", borderRadius: "var(--radius-lg)" }}>
                    <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                      配额重置周期
                    </div>
                    <div style={{ fontSize: "16px", fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)", marginTop: "4px" }}>
                      17 天后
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
              <Card.Title>集群告警与调度动态</Card.Title>
            </Card.Header>
            <Card.Content>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <Alert status="warning">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Title>gpu-sh-04 显存占用达 96%</Alert.Title>
                    <Alert.Description>温度 78°C，建议限制新推理副本调度至该节点。</Alert.Description>
                  </Alert.Content>
                </Alert>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {CLUSTER_EVENTS.map((evt, idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      <Avatar size="sm" color={evt.color} variant="soft">
                        <Avatar.Fallback>{evt.initials}</Avatar.Fallback>
                      </Avatar>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: "13px", lineHeight: "18px", color: "var(--color-text-primary)" }}>
                          <strong>{evt.name}</strong> {evt.action}
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--color-text-tertiary)", marginTop: "2px" }}>
                          {evt.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card.Content>
          </Card>
        }
      >
        <Card>
          <Card.Header>
            <Card.Title>配额扩容审批队列</Card.Title>
          </Card.Header>
          <Card.Content>
            <Table removeWrapper>
              <Table.ScrollContainer>
                <Table.Content aria-label="配额扩容审批队列">
                  <Table.Header>
                    <Table.Column id="id" isRowHeader>工单号</Table.Column>
                    <Table.Column id="team">申请团队</Table.Column>
                    <Table.Column id="request">申请规格</Table.Column>
                    <Table.Column id="requester">申请人</Table.Column>
                    <Table.Column id="status">状态</Table.Column>
                    <Table.Column id="action" align="right">操作</Table.Column>
                  </Table.Header>
                  <Table.Body>
                    {requests.map((req) => (
                      <Table.Row key={req.id} id={req.id}>
                        <Table.Cell>
                          <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                            {req.id}
                          </span>
                        </Table.Cell>
                        <Table.Cell>
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <span style={{ fontWeight: 500 }}>{req.team}</span>
                            <span style={{ fontSize: "11px", color: "var(--color-text-tertiary)" }}>
                              {req.reason}
                            </span>
                          </div>
                        </Table.Cell>
                        <Table.Cell>
                          <Chip size="sm" variant="tertiary">{req.request}</Chip>
                        </Table.Cell>
                        <Table.Cell>
                          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                            <Avatar size="sm" color={req.color} variant="soft">
                              <Avatar.Fallback>{req.initials}</Avatar.Fallback>
                            </Avatar>
                            <span>{req.requester}</span>
                          </div>
                        </Table.Cell>
                        <Table.Cell>
                          <Chip
                            size="sm"
                            color={req.status === "approved" ? "success" : "warning"}
                            variant="soft"
                          >
                            {req.status === "approved" ? "已批准" : "待审批"}
                          </Chip>
                        </Table.Cell>
                        <Table.Cell align="right">
                          <Button
                            size="sm"
                            variant={req.status === "approved" ? "ghost" : "secondary"}
                            disabled={req.status === "approved"}
                            onClick={() => handleApprove(req.id)}
                          >
                            {req.status === "approved" ? "已生效" : "批准"}
                          </Button>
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

      {/* 节点详情抽屉 */}
      <Drawer
        isOpen={inspectNode !== null}
        onOpenChange={(open) => {
          if (!open) setInspectNode(null);
        }}
      >
        <Drawer.Backdrop>
          <Drawer.Content placement="right" size="md">
            <Drawer.Dialog>
              <Drawer.Header>
                <Drawer.Heading>{inspectNode?.id ?? "节点详情"}</Drawer.Heading>
                <Drawer.CloseTrigger />
              </Drawer.Header>
              <Drawer.Body>
                {inspectNode && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "12px",
                      }}
                    >
                      <Surface variant="secondary" style={{ padding: "10px 12px", borderRadius: "var(--radius-lg)" }}>
                        <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>所属集群</div>
                        <div style={{ fontSize: "14px", fontWeight: 500, marginTop: "4px" }}>{inspectNode.clusterLabel}</div>
                      </Surface>
                      <Surface variant="secondary" style={{ padding: "10px 12px", borderRadius: "var(--radius-lg)" }}>
                        <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>在线卡数</div>
                        <div style={{ fontSize: "14px", fontWeight: 500, fontFamily: "var(--font-family-number)", marginTop: "4px" }}>{inspectNode.cards}</div>
                      </Surface>
                    </div>
                    <Meter value={inspectNode.util} color={inspectNode.util > 90 ? "warning" : "accent"}>
                      <Label>GPU 算力利用率</Label>
                      <Meter.Output />
                      <Meter.Track />
                    </Meter>
                    <Meter value={inspectNode.vram} color={inspectNode.vram > 90 ? "danger" : "accent"}>
                      <Label>显存使用率</Label>
                      <Meter.Output />
                      <Meter.Track />
                    </Meter>
                    <Alert status="default">
                      <Alert.Indicator />
                      <Alert.Content>
                        <Alert.Title>当前承载 {inspectNode.jobs} 个计算任务</Alert.Title>
                        <Alert.Description>
                          核心温度 {inspectNode.temp} · NVLink 互联带宽正常。
                        </Alert.Description>
                      </Alert.Content>
                    </Alert>
                  </div>
                )}
              </Drawer.Body>
              <Drawer.Footer>
                <Button size="sm" variant="tertiary" onClick={() => setInspectNode(null)}>
                  关闭
                </Button>
              </Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>

      {/* 节点排空确认弹窗 */}
      <AlertDialog
        isOpen={pendingDrain !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDrain(null);
        }}
      >
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog>
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading>确认排空节点 {pendingDrain?.id}？</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                排空后该节点将停止接收新调度任务，现有 {pendingDrain?.jobs ?? 0} 个任务会在保存 Checkpoint 后平滑迁移至空闲节点。
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button size="sm" variant="tertiary" onClick={() => setPendingDrain(null)}>
                  取消
                </Button>
                <Button size="sm" variant="danger" onClick={handleConfirmDrain}>
                  确认排空
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>

      {/* 配额扩容申请弹窗 */}
      <Modal isOpen={quotaModalOpen} onOpenChange={setQuotaModalOpen}>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog>
              <Form onSubmit={handleSubmitQuota}>
                <Modal.Header>
                  <Modal.Icon tone="accent">
                    <Flame size={18} aria-hidden="true" />
                  </Modal.Icon>
                  <Modal.Heading>申请 GPU 配额扩容</Modal.Heading>
                  <Modal.CloseTrigger />
                </Modal.Header>
                <Modal.Body>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label htmlFor="quota-team" isRequired>申请团队</Label>
                      <Input
                        id="quota-team"
                        size="md"
                        fullWidth
                        required
                        value={newTeam}
                        onChange={(e) => setNewTeam(e.target.value)}
                      />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label isRequired>扩容卡数（H100）</Label>
                      <NumberField
                        minValue={8}
                        maxValue={128}
                        step={8}
                        value={newCards}
                        onChange={(v) => {
                          if (typeof v === "number" && !Number.isNaN(v)) setNewCards(v);
                        }}
                      >
                        <NumberField.Group>
                          <NumberField.DecrementButton />
                          <NumberField.Input />
                          <NumberField.IncrementButton />
                        </NumberField.Group>
                      </NumberField>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <Label htmlFor="quota-reason">业务说明</Label>
                      <TextArea
                        id="quota-reason"
                        rows={3}
                        fullWidth
                        placeholder="填写训练周期、预期吞吐提升与回收时间..."
                        value={newReason}
                        onChange={(e) => setNewReason(e.target.value)}
                      />
                    </div>
                  </div>
                </Modal.Body>
                <Modal.Footer>
                  <Button type="button" size="sm" variant="tertiary" onClick={() => setQuotaModalOpen(false)}>
                    取消
                  </Button>
                  <Button type="submit" size="sm" variant="primary">
                    提交申请
                  </Button>
                </Modal.Footer>
              </Form>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}
