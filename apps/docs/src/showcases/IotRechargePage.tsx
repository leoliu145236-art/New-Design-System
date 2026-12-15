import { useMemo, useState } from "react";
import { PageHeader } from "@next-design/patterns";
import {
  Alert,
  AlertDialog,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Drawer,
  Label,
  ListBox,
  Modal,
  SearchField,
  Select,
  Separator,
  Surface,
  Table,
  Tabs,
} from "@next-design/react";
import { Check, Radio as SignalIcon, SlidersHorizontal, Wifi } from "lucide-react";

type CardStatus = "在用" | "测试期" | "测试流量用尽" | "保号期" | "已销户";
type OrderStatus = "待支付" | "生效中" | "生效延迟" | "已生效" | "已关闭";
type PayChannel = "微信支付" | "支付宝";

interface ProductPlan {
  id: string;
  name: string;
  mb: number;
  price: number;
}

interface QuoteResult {
  old: number;
  start: number;
  end: number;
  test: number;
  extra: number;
  days: number;
  allowed: boolean;
}

interface RechargeOrder {
  id: string;
  created: number;
  product: ProductPlan;
  debt: number;
  q: QuoteResult;
  status: OrderStatus;
  version: number;
  channel: PayChannel | null;
  duplicateRefund: boolean;
}

interface PackageSegment {
  id: string;
  start: number;
  end: number;
  mb: number;
  test: number;
  extra: number;
}

interface NoticeMessage {
  title: string;
  text: string;
}

interface AuditLogEntry {
  time: string;
  card: string;
  operator: string;
  strategy: string;
  action: string;
  input: unknown;
  output: unknown;
}

interface IotState {
  status: CardStatus;
  limit: number;
  extra: number;
  now: number;
  remaining: number;
  expire: number;
  testUsed: boolean;
  debt: number;
  version: number;
  orders: RechargeOrder[];
  segments: PackageSegment[];
  logs: AuditLogEntry[];
  messages: NoticeMessage[];
  reminder: { at: number; version: number } | null;
}

const DAY = 86_400_000;

const PRODUCTS: ProductPlan[] = [
  { id: "basic", name: "基础年包", mb: 500, price: 99 },
  { id: "standard", name: "标准年包", mb: 1024, price: 169 },
  { id: "pro", name: "畅享年包", mb: 3072, price: 299 },
];

const RULES = [
  { title: "有效期顺延", desc: "原有套餐有效期保留，新套餐接续生效。" },
  { title: "测试期权益保留", desc: "剩余测试天数计入有效期，仅计入一次。" },
  { title: "保号费随单结清", desc: "欠费自动并入订单，与套餐费一同支付。" },
  { title: "折算不增加流量", desc: "额外折算仅延长时间，不增加购买额度。" },
];

function fmtDate(ts: number): string {
  return new Date(ts).toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" });
}

function fmtMoney(n: number): string {
  return `¥${n.toFixed(2)}`;
}

function createInitialState(
  status: CardStatus = "在用",
  limit = 3,
  extra = 0,
): IotState {
  const now = Date.now();
  const offsetDays = status === "在用" ? 100 : status.startsWith("测试") ? 15 : -20;
  return {
    status,
    limit,
    extra,
    now,
    remaining: status === "测试流量用尽" ? 0 : 50.25,
    expire: now + offsetDays * DAY,
    testUsed: false,
    debt: status === "保号期" ? 12 : 0,
    version: 1,
    orders: [],
    segments: [],
    logs: [],
    messages: [],
    reminder: null,
  };
}

function calculateQuote(s: IotState): QuoteResult {
  const test =
    s.status.startsWith("测试") && !s.testUsed
      ? Math.max(0, Math.ceil((s.expire - s.now) / DAY))
      : 0;
  const start = s.status.startsWith("测试") ? s.now : Math.max(s.now, s.expire);
  const days = 365 + test + s.extra;
  const end = start + days * DAY;
  return {
    old: s.expire,
    start,
    end,
    test,
    extra: s.extra,
    days,
    allowed: end <= s.now + s.limit * 365 * DAY,
  };
}

export function IotRechargePage() {
  const [state, setState] = useState<IotState>(() => createInitialState());
  const [activeTab, setActiveTab] = useState<"buy" | "orders" | "segments" | "messages">("buy");
  const [selectedPlanIdx, setSelectedPlanIdx] = useState(0);
  const [agreed, setAgreed] = useState(false);

  const [queryInput, setQueryInput] = useState("GW20261117001");
  const [validQuery, setValidQuery] = useState(true);
  const [queryError, setQueryError] = useState<string | null>(null);

  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [payChannel, setPayChannel] = useState<PayChannel>("微信支付");
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  // 演示控制台配置
  const [demoDrawerOpen, setDemoDrawerOpen] = useState(false);
  const [scenarioStatus, setScenarioStatus] = useState<CardStatus>("在用");
  const [scenarioLimit, setScenarioLimit] = useState("3");
  const [scenarioExtra, setScenarioExtra] = useState("0");
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [showAudit, setShowAudit] = useState(false);

  const quote = useMemo(() => calculateQuote(state), [state]);
  const selectedPlan = PRODUCTS[selectedPlanIdx];
  const pendingOrder = useMemo(
    () => state.orders.find((o) => ["待支付", "生效中", "生效延迟"].includes(o.status)) ?? null,
    [state.orders],
  );
  const activeOrder = useMemo(
    () => state.orders.find((o) => o.id === activeOrderId) ?? null,
    [state.orders, activeOrderId],
  );

  const closed = state.status === "已销户";
  const checkoutBlocked = closed || !validQuery || !quote.allowed || Boolean(pendingOrder);

  const appendLog = (
    prev: IotState,
    action: string,
    input: unknown,
    output: unknown,
  ): AuditLogEntry[] => [
    {
      time: new Date().toISOString(),
      card: "89860412102580140459",
      operator: "演示用户",
      strategy: "demo-v1",
      action,
      input,
      output,
    },
    ...prev.logs,
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const v = queryInput.trim();
    const ok = ["GW20261117001", "89860412102580140459"].includes(v);
    setValidQuery(ok);
    setQueryError(
      ok
        ? null
        : v
          ? "未查询到记录。演示支持 GW20261117001 或 89860412102580140459。"
          : "请输入网关序列号或 ICCID。",
    );
  };

  const handleCreateOrder = () => {
    if (!agreed || !validQuery || closed) return;
    if (pendingOrder) {
      setActiveOrderId(pendingOrder.id);
      return;
    }
    if (!quote.allowed) {
      setBannerNotice("本次购买超过叠加上限，请调整演示控制台配置。");
      return;
    }
    const id = `RC${Date.now()}-${state.orders.length + 1}`;
    const order: RechargeOrder = {
      id,
      created: Date.now(),
      product: { ...selectedPlan },
      debt: state.debt,
      q: quote,
      status: "待支付",
      version: state.version,
      channel: null,
      duplicateRefund: false,
    };
    setState((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
      logs: appendLog(
        prev,
        "创建订单",
        { status: prev.status, version: prev.version, product: order.product, debt: order.debt },
        quote,
      ),
    }));
    setActiveOrderId(id);
  };

  const handlePayOrder = (id: string) => {
    setState((prev) => {
      const target = prev.orders.find((o) => o.id === id);
      if (!target || target.status !== "待支付") return prev;
      if (target.version !== prev.version || prev.status === "已销户") {
        setBannerNotice("卡状态已变化，请重新下单。");
        return prev;
      }
      return {
        ...prev,
        debt: 0,
        orders: prev.orders.map((o) =>
          o.id === id ? { ...o, status: "生效中", channel: payChannel } : o,
        ),
        logs: appendLog(
          prev,
          "支付成功及保号费结清",
          { id, channel: payChannel },
          { package: target.product.price, retention: target.debt },
        ),
      };
    });
  };

  const handleCancelOrder = (id: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status: "已关闭" } : o)),
      logs: appendLog(prev, "关闭订单", { id }, {}),
    }));
  };

  const handleActivateOrder = (id: string) => {
    setState((prev) => {
      const target = prev.orders.find((o) => o.id === id);
      if (
        !target ||
        !["生效中", "生效延迟"].includes(target.status) ||
        prev.segments.some((s) => s.id === id)
      ) {
        return prev;
      }
      const nextVersion = prev.version + 1;
      const nextExpire = target.q.end;
      const nextReminder = { at: nextExpire - 7 * DAY, version: nextVersion };
      return {
        ...prev,
        segments: [
          ...prev.segments,
          {
            id,
            start: target.q.start,
            end: target.q.end,
            mb: target.product.mb,
            test: target.q.test,
            extra: target.q.extra,
          },
        ],
        expire: nextExpire,
        remaining: prev.remaining + target.product.mb,
        testUsed: prev.testUsed || target.q.test > 0,
        status: "在用",
        version: nextVersion,
        reminder: nextReminder,
        orders: prev.orders.map((o) => (o.id === id ? { ...o, status: "已生效" } : o)),
        messages: [
          {
            title: "套餐充值成功",
            text: `${target.product.name} 已生效，最新到期日 ${fmtDate(nextExpire)}。订单 ${id}`,
          },
          ...prev.messages,
        ],
        logs: appendLog(
          prev,
          "生效成功 / 旧提醒作废",
          { id, calculation: target.q },
          { status: "在用", expire: nextExpire, reminder: nextReminder },
        ),
      };
    });
  };

  const handleFailOrder = (id: string) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status: "生效延迟" } : o)),
      logs: appendLog(prev, "生效失败告警", { id }, { retry: true }),
    }));
  };

  const handleDuplicateRefund = (id: string) => {
    setState((prev) => {
      const target = prev.orders.find((o) => o.id === id);
      if (!target) return prev;
      if (target.duplicateRefund) {
        setBannerNotice("该笔额外交易已退款，重复事件已忽略。");
        return prev;
      }
      setBannerNotice("额外重复付款已模拟全额原路退回，未新增套餐段。");
      return {
        ...prev,
        orders: prev.orders.map((o) => (o.id === id ? { ...o, duplicateRefund: true } : o)),
        logs: appendLog(
          prev,
          "重复交易自动退款",
          { id },
          {
            refund: target.product.price + target.debt,
            package: target.product.price,
            retention: target.debt,
          },
        ),
      };
    });
  };

  const handleConfirmResetScenario = () => {
    setState(createInitialState(scenarioStatus, Number(scenarioLimit), Number(scenarioExtra)));
    setQueryInput("GW20261117001");
    setValidQuery(true);
    setQueryError(null);
    setAgreed(false);
    setActiveOrderId(null);
    setConfirmResetOpen(false);
    setDemoDrawerOpen(false);
    setBannerNotice(`演示场景已切换为「${scenarioStatus}」（叠加上限 ${scenarioLimit} 年，折算延长 ${scenarioExtra} 天）。`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)", width: "100%" }}>
      <PageHeader
        title="流量充值"
        subtitle="查询物联网卡流量，为您的网关续航。"
        status={<Badge color="accent" variant="soft">冷热通云平台</Badge>}
        actions={
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setDemoDrawerOpen(true)}
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
            演示控制台
          </Button>
        }
      />

      {bannerNotice && (
        <Alert status="accent">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{bannerNotice}</Alert.Title>
          </Alert.Content>
        </Alert>
      )}

      {/* 卡片 1：查询设备流量 */}
      <Card>
        <Card.Header>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", width: "100%" }}>
            <Card.Title>查询设备流量</Card.Title>
            <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
              支持网关序列号 / ICCID
            </span>
          </div>
        </Card.Header>
        <Card.Content>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
            <form
              onSubmit={handleSearch}
              style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}
            >
              <SearchField
                size="sm"
                value={queryInput}
                onChange={setQueryInput}
                aria-label="网关序列号或 ICCID"
                style={{ width: "360px", maxWidth: "100%" }}
              >
                <SearchField.Group>
                  <SearchField.SearchIcon />
                  <SearchField.Input placeholder="请输入网关序列号或 ICCID" />
                  <SearchField.ClearButton />
                </SearchField.Group>
              </SearchField>
              <Button type="submit" size="sm" variant="primary">
                查询
              </Button>
            </form>

            {queryError && (
              <Alert status="warning">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>{queryError}</Alert.Title>
                </Alert.Content>
              </Alert>
            )}

            {validQuery && (
              <>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "var(--spacing-md)",
                  }}
                >
                  <Surface
                    variant="secondary"
                    style={{
                      padding: "16px 20px",
                      borderRadius: "var(--radius-lg)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "13px", color: "var(--color-text-secondary)", fontWeight: 500 }}>
                        剩余流量
                      </span>
                      <Chip
                        size="sm"
                        color={closed ? "default" : state.remaining < 100 ? "warning" : "success"}
                        variant="soft"
                      >
                        {closed ? "不可充值" : state.remaining < 100 ? "流量不足" : "可用"}
                      </Chip>
                    </div>
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: 700,
                        fontFamily: "var(--font-family-number)",
                        color: "var(--color-text-primary)",
                        lineHeight: 1.2,
                      }}
                    >
                      {closed ? "--" : state.remaining.toFixed(2)}{" "}
                      <span style={{ fontSize: "13px", fontWeight: 400, color: "var(--color-text-tertiary)" }}>
                        MB
                      </span>
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                      {closed ? "该卡已销户，请联系服务商处理。" : "请按实际使用需求购买年度流量套餐。"}
                    </div>
                  </Surface>

                  <Surface
                    variant="secondary"
                    style={{
                      padding: "16px 20px",
                      borderRadius: "var(--radius-lg)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "13px", color: "var(--color-text-secondary)", fontWeight: 500 }}>
                        套餐到期日
                      </span>
                      <Chip size="sm" color="accent" variant="soft">
                        年总量套餐
                      </Chip>
                    </div>
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: 700,
                        fontFamily: "var(--font-family-number)",
                        color: "var(--color-text-primary)",
                        lineHeight: 1.2,
                      }}
                    >
                      {closed ? "--" : fmtDate(state.expire)}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                      {closed
                        ? "当前无法继续提供流量服务"
                        : state.expire > state.now
                          ? `距到期还有 ${Math.ceil((state.expire - state.now) / DAY)} 天`
                          : "套餐已到期，请购买套餐恢复服务"}
                    </div>
                  </Surface>
                </div>

                {/* 设备元信息 */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "24px",
                    flexWrap: "wrap",
                    fontSize: "13px",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <Wifi size={14} aria-hidden="true" style={{ color: "var(--color-text-tertiary)" }} />
                    <span style={{ color: "var(--color-text-tertiary)" }}>网关</span>
                    <span style={{ color: "var(--color-text-primary)", fontWeight: 500 }}>
                      一号门店网关 / GW20261117001
                    </span>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <SignalIcon size={14} aria-hidden="true" style={{ color: "var(--color-text-tertiary)" }} />
                    <span style={{ color: "var(--color-text-tertiary)" }}>ICCID</span>
                    <span style={{ fontFamily: "var(--font-family-number)", color: "var(--color-text-primary)" }}>
                      89860412102580140459
                    </span>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "var(--color-text-tertiary)" }}>卡状态</span>
                    <Chip
                      size="sm"
                      color={
                        state.status === "在用"
                          ? "success"
                          : state.status === "保号期" || state.status === "测试流量用尽"
                            ? "warning"
                            : state.status === "已销户"
                              ? "danger"
                              : "accent"
                      }
                      variant="soft"
                    >
                      {state.status}
                    </Chip>
                  </div>
                </div>

                {state.status === "保号期" && (
                  <Alert status="warning">
                    <Alert.Indicator />
                    <Alert.Content>
                      <Alert.Title>当前处于保号期</Alert.Title>
                      <Alert.Description>
                        欠缴保号费 ¥12.00 将随套餐费一同支付，无需单独缴纳。
                      </Alert.Description>
                    </Alert.Content>
                  </Alert>
                )}
              </>
            )}
          </div>
        </Card.Content>
      </Card>

      {/* 卡片 2：订购套餐 / 充值记录 / 套餐记录 / 消息通知 */}
      <Card>
        <Tabs
          selectedKey={activeTab}
          onSelectionChange={(k) =>
            setActiveTab(k as "buy" | "orders" | "segments" | "messages")
          }
        >
          <Tabs.ListContainer>
            <Tabs.List aria-label="流量服务功能标签">
              <Tabs.Tab id="buy">
                订购套餐
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="orders">
                充值记录
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="segments">
                套餐记录
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="messages">
                消息通知
                <Tabs.Indicator />
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>

          {/* Tab 1：订购套餐 */}
          <Tabs.Panel id="buy">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(8, minmax(0, 1fr))",
                gap: "var(--spacing-md)",
                paddingTop: "16px",
                alignItems: "start",
              }}
            >
              {/* 左侧 5 列：套餐选择与规则 */}
              <div style={{ gridColumn: "span 5", display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "15px", fontWeight: 600, color: "var(--color-text-primary)" }}>
                    选择包年套餐
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                    一次购买 · 全年共享额度
                  </span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "var(--spacing-md)",
                  }}
                >
                  {PRODUCTS.map((plan, idx) => {
                    const isSelected = selectedPlanIdx === idx;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedPlanIdx(idx)}
                        style={{
                          position: "relative",
                          textAlign: "left",
                          padding: "18px 16px",
                          borderRadius: "var(--radius-lg)",
                          border: isSelected
                            ? "2px solid var(--color-primary-default)"
                            : "1px solid var(--color-border-secondary)",
                          backgroundColor: isSelected
                            ? "var(--color-primary-bg-default)"
                            : "var(--color-background-container)",
                          cursor: "pointer",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px",
                          fontFamily: "inherit",
                        }}
                      >
                        {isSelected && (
                          <span
                            style={{
                              position: "absolute",
                              top: "10px",
                              right: "10px",
                              color: "var(--color-primary-default)",
                            }}
                          >
                            <Check size={16} aria-hidden="true" />
                          </span>
                        )}
                        <span style={{ fontSize: "13px", color: "var(--color-text-secondary)", fontWeight: 500 }}>
                          {plan.name}
                        </span>
                        <span
                          style={{
                            fontSize: "24px",
                            fontWeight: 700,
                            fontFamily: "var(--font-family-number)",
                            color: "var(--color-text-primary)",
                            marginTop: "4px",
                          }}
                        >
                          {plan.mb === 500 ? "500 MB" : `${plan.mb / 1024} GB`}
                        </span>
                        <span style={{ fontSize: "12px", color: "var(--color-text-tertiary)" }}>
                          总流量 / 365 天
                        </span>
                        <div
                          style={{
                            marginTop: "10px",
                            fontSize: "22px",
                            fontWeight: 700,
                            fontFamily: "var(--font-family-number)",
                            color: "var(--color-primary-default)",
                          }}
                        >
                          ¥{plan.price}
                          <span style={{ fontSize: "12px", fontWeight: 400, color: "var(--color-text-tertiary)" }}>
                            {" "}/ 年
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <Alert status="default">
                  <Alert.Indicator />
                  <Alert.Content>
                    <Alert.Description>
                      多次购买按时长顺延，不重置原到期日。支付后预计 5～10 分钟生效。
                    </Alert.Description>
                  </Alert.Content>
                </Alert>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "var(--spacing-md)",
                  }}
                >
                  {RULES.map((rule) => (
                    <Surface
                      key={rule.title}
                      variant="secondary"
                      style={{ padding: "12px 14px", borderRadius: "var(--radius-lg)" }}
                    >
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-primary)" }}>
                        {rule.title}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)", marginTop: "4px" }}>
                        {rule.desc}
                      </div>
                    </Surface>
                  ))}
                </div>
              </div>

              {/* 右侧 3 列：本次订购明细 */}
              <Surface
                variant="secondary"
                style={{
                  gridColumn: "span 3",
                  padding: "20px",
                  borderRadius: "var(--radius-xl)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div style={{ fontSize: "15px", fontWeight: 600, color: "var(--color-text-primary)" }}>
                  本次订购明细
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>{selectedPlan.name}</span>
                  <span style={{ fontWeight: 600, fontFamily: "var(--font-family-number)" }}>
                    {fmtMoney(selectedPlan.price)}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>欠缴保号费</span>
                  <span style={{ fontWeight: 600, fontFamily: "var(--font-family-number)" }}>
                    {fmtMoney(state.debt)}
                  </span>
                </div>

                <Separator variant="secondary" />

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>本次购买时长</span>
                  <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>365 天</span>
                </div>
                {quote.test > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                    <span style={{ color: "var(--color-text-secondary)" }}>测试期剩余计入</span>
                    <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                      + {quote.test} 天
                    </span>
                  </div>
                )}
                {quote.extra > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                    <span style={{ color: "var(--color-text-secondary)" }}>折算延长（演示）</span>
                    <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                      + {quote.extra} 天
                    </span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>原到期日</span>
                  <span style={{ fontFamily: "var(--font-family-number)" }}>{fmtDate(quote.old)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "var(--color-text-secondary)" }}>预计新到期日</span>
                  <span
                    style={{
                      fontWeight: 600,
                      fontFamily: "var(--font-family-number)",
                      color: "var(--color-primary-default)",
                    }}
                  >
                    {fmtDate(quote.end)}
                  </span>
                </div>

                <Separator variant="secondary" />

                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13px", color: "var(--color-text-secondary)" }}>应付总额</span>
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: 700,
                      fontFamily: "var(--font-family-number)",
                      color: "var(--color-primary-default)",
                    }}
                  >
                    {fmtMoney(selectedPlan.price + state.debt)}
                  </span>
                </div>

                <Checkbox isSelected={agreed} onChange={setAgreed}>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  <Checkbox.Content>
                    <Label style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
                      我已确认充值卡号、费用及套餐生效规则
                    </Label>
                  </Checkbox.Content>
                </Checkbox>

                <Button
                  size="md"
                  variant="primary"
                  style={{ width: "100%" }}
                  disabled={checkoutBlocked || !agreed}
                  onClick={handleCreateOrder}
                >
                  {closed
                    ? "已销户，无法充值"
                    : pendingOrder
                      ? "已有待处理订单"
                      : !quote.allowed
                        ? "超过叠加上限"
                        : "确认订单并支付"}
                </Button>

                {pendingOrder && (
                  <Button
                    size="sm"
                    variant="ghost"
                    style={{ width: "100%" }}
                    onClick={() => setActiveOrderId(pendingOrder.id)}
                  >
                    查看当前订单
                  </Button>
                )}

                <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)", textAlign: "center" }}>
                  支持微信 / 支付宝 · 本地模拟支付
                </div>
              </Surface>
            </div>
          </Tabs.Panel>

          {/* Tab 2：充值记录 */}
          <Tabs.Panel id="orders">
            <div style={{ paddingTop: "16px" }}>
              <Table variant="secondary">
                <Table.ScrollContainer>
                  <Table.Content aria-label="流量充值记录">
                    <Table.Header>
                      <Table.Column id="id" isRowHeader>订单号 / 创建时间</Table.Column>
                      <Table.Column id="plan">套餐</Table.Column>
                      <Table.Column id="amount">套餐费 + 保号费</Table.Column>
                      <Table.Column id="channel">支付方式</Table.Column>
                      <Table.Column id="status">状态</Table.Column>
                      <Table.Column id="action" align="right">操作</Table.Column>
                    </Table.Header>
                    <Table.Body emptyContent="暂无充值记录 · 购买套餐后可在此查看">
                      {state.orders.map((o) => (
                        <Table.Row key={o.id} id={o.id}>
                          <Table.Cell>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                                {o.id}
                              </span>
                              <span style={{ fontSize: "11px", color: "var(--color-text-tertiary)" }}>
                                {fmtDate(o.created)}
                              </span>
                            </div>
                          </Table.Cell>
                          <Table.Cell>{o.product.name}</Table.Cell>
                          <Table.Cell>
                            <span style={{ fontFamily: "var(--font-family-number)" }}>
                              {fmtMoney(o.product.price)} + {fmtMoney(o.debt)}
                            </span>
                          </Table.Cell>
                          <Table.Cell>{o.channel ?? "—"}</Table.Cell>
                          <Table.Cell>
                            <Chip
                              size="sm"
                              color={
                                o.status === "已生效"
                                  ? "success"
                                  : o.status === "生效延迟"
                                    ? "warning"
                                    : o.status === "已关闭"
                                      ? "default"
                                      : "accent"
                              }
                              variant="soft"
                            >
                              {o.status}
                            </Chip>
                          </Table.Cell>
                          <Table.Cell align="right">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setActiveOrderId(o.id)}
                            >
                              查看详情
                            </Button>
                          </Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table.Content>
                </Table.ScrollContainer>
              </Table>
            </div>
          </Tabs.Panel>

          {/* Tab 3：套餐记录 */}
          <Tabs.Panel id="segments">
            <div style={{ paddingTop: "16px" }}>
              <Table variant="secondary">
                <Table.ScrollContainer>
                  <Table.Content aria-label="套餐段记录">
                    <Table.Header>
                      <Table.Column id="id" isRowHeader>来源订单</Table.Column>
                      <Table.Column id="start">起始日期</Table.Column>
                      <Table.Column id="end">止期（不含当日）</Table.Column>
                      <Table.Column id="mb" align="right">流量</Table.Column>
                      <Table.Column id="days">时长构成</Table.Column>
                    </Table.Header>
                    <Table.Body emptyContent="暂无新增套餐段">
                      {state.segments.map((seg) => (
                        <Table.Row key={seg.id} id={seg.id}>
                          <Table.Cell>
                            <span style={{ fontWeight: 500, fontFamily: "var(--font-family-number)" }}>
                              {seg.id}
                            </span>
                          </Table.Cell>
                          <Table.Cell>
                            <span style={{ fontFamily: "var(--font-family-number)" }}>{fmtDate(seg.start)}</span>
                          </Table.Cell>
                          <Table.Cell>
                            <span style={{ fontFamily: "var(--font-family-number)" }}>{fmtDate(seg.end)}</span>
                          </Table.Cell>
                          <Table.Cell align="right">
                            <span style={{ fontFamily: "var(--font-family-number)" }}>{seg.mb} MB</span>
                          </Table.Cell>
                          <Table.Cell>
                            365 天 + 测试 {seg.test} 天 + 折算 {seg.extra} 天
                          </Table.Cell>
                        </Table.Row>
                      ))}
                    </Table.Body>
                  </Table.Content>
                </Table.ScrollContainer>
              </Table>
            </div>
          </Tabs.Panel>

          {/* Tab 4：消息通知 */}
          <Tabs.Panel id="messages">
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "16px" }}>
              {state.messages.length === 0 ? (
                <Surface
                  variant="secondary"
                  style={{ padding: "24px", borderRadius: "var(--radius-lg)", textAlign: "center", color: "var(--color-text-tertiary)" }}
                >
                  暂无充值通知
                </Surface>
              ) : (
                state.messages.map((m, idx) => (
                  <Alert key={idx} status="success">
                    <Alert.Indicator />
                    <Alert.Content>
                      <Alert.Title>{m.title}</Alert.Title>
                      <Alert.Description>{m.text}</Alert.Description>
                    </Alert.Content>
                  </Alert>
                ))
              )}

              <Alert status="default">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>到期提醒状态</Alert.Title>
                  <Alert.Description>
                    {state.reminder
                      ? `当前有效提醒：${fmtDate(state.reminder.at)} · 到期日 ${fmtDate(state.expire)} · 版本 v${state.version}`
                      : "套餐生效后自动创建新的到期提醒，旧版本提醒同步作废。"}
                  </Alert.Description>
                </Alert.Content>
              </Alert>
            </div>
          </Tabs.Panel>
        </Tabs>
      </Card>

      {/* 演示控制台抽屉 */}
      <Drawer isOpen={demoDrawerOpen} onOpenChange={setDemoDrawerOpen}>
        <Drawer.Backdrop>
          <Drawer.Content placement="right" size="md">
            <Drawer.Dialog>
              <Drawer.Header>
                <Drawer.Heading>演示控制台</Drawer.Heading>
                <Drawer.CloseTrigger />
              </Drawer.Header>
              <Drawer.Body>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <Alert status="default">
                    <Alert.Indicator />
                    <Alert.Content>
                      <Alert.Title>切换业务场景与计算依据</Alert.Title>
                      <Alert.Description>
                        价格、欠费、上限、测试期及折算算法均为演示配置，无真实支付或运营商调用。
                      </Alert.Description>
                    </Alert.Content>
                  </Alert>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <Label>卡状态</Label>
                    <Select
                      size="md"
                      fullWidth
                      selectedKey={scenarioStatus}
                      onChange={(k) => setScenarioStatus((k as CardStatus) ?? "在用")}
                    >
                      <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>
                      <Select.Popover>
                        <ListBox>
                          <ListBox.Item id="在用" textValue="在用">在用</ListBox.Item>
                          <ListBox.Item id="测试期" textValue="测试期">测试期</ListBox.Item>
                          <ListBox.Item id="测试流量用尽" textValue="测试流量用尽">测试流量用尽</ListBox.Item>
                          <ListBox.Item id="保号期" textValue="保号期">保号期</ListBox.Item>
                          <ListBox.Item id="已销户" textValue="已销户">已销户</ListBox.Item>
                        </ListBox>
                      </Select.Popover>
                    </Select>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <Label>叠加上限</Label>
                    <Select
                      size="md"
                      fullWidth
                      selectedKey={scenarioLimit}
                      onChange={(k) => setScenarioLimit(String(k ?? "3"))}
                    >
                      <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>
                      <Select.Popover>
                        <ListBox>
                          <ListBox.Item id="1" textValue="1 年（演示）">1 年（演示）</ListBox.Item>
                          <ListBox.Item id="3" textValue="3 年（演示）">3 年（演示）</ListBox.Item>
                          <ListBox.Item id="5" textValue="5 年（演示）">5 年（演示）</ListBox.Item>
                        </ListBox>
                      </Select.Popover>
                    </Select>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <Label>折算延长</Label>
                    <Select
                      size="md"
                      fullWidth
                      selectedKey={scenarioExtra}
                      onChange={(k) => setScenarioExtra(String(k ?? "0"))}
                    >
                      <Select.Trigger>
                        <Select.Value />
                        <Select.Indicator />
                      </Select.Trigger>
                      <Select.Popover>
                        <ListBox>
                          <ListBox.Item id="0" textValue="0 天">0 天</ListBox.Item>
                          <ListBox.Item id="30" textValue="30 天（演示）">30 天（演示）</ListBox.Item>
                        </ListBox>
                      </Select.Popover>
                    </Select>
                  </div>

                  <Separator variant="secondary" />

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-primary)" }}>
                      审计日志（{state.logs.length} 条）
                    </span>
                    <Button size="sm" variant="tertiary" onClick={() => setShowAudit((v) => !v)}>
                      {showAudit ? "收起日志" : "展开查看"}
                    </Button>
                  </div>

                  {showAudit && (
                    <Surface
                      variant="secondary"
                      style={{
                        padding: "12px 14px",
                        borderRadius: "var(--radius-lg)",
                        maxHeight: "260px",
                        overflow: "auto",
                      }}
                    >
                      <pre
                        style={{
                          margin: 0,
                          fontSize: "12px",
                          fontFamily: "var(--font-family-mono)",
                          whiteSpace: "pre-wrap",
                          wordBreak: "break-all",
                          color: "var(--color-text-secondary)",
                        }}
                      >
                        {JSON.stringify(state.logs, null, 2)}
                      </pre>
                    </Surface>
                  )}
                </div>
              </Drawer.Body>
              <Drawer.Footer>
                <Button size="sm" variant="tertiary" onClick={() => setDemoDrawerOpen(false)}>
                  关闭
                </Button>
                <Button size="sm" variant="primary" onClick={() => setConfirmResetOpen(true)}>
                  重置并载入场景
                </Button>
              </Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>

      {/* 订单支付 / 详情弹窗 */}
      <Modal
        isOpen={activeOrder !== null}
        onOpenChange={(open) => {
          if (!open) setActiveOrderId(null);
        }}
      >
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog>
              {activeOrder && (
                <>
                  <Modal.Header>
                    <Modal.Heading>
                      {activeOrder.status === "待支付"
                        ? "订单支付"
                        : activeOrder.status === "已生效"
                          ? "充值成功"
                          : "订单详情"}
                    </Modal.Heading>
                    <Modal.CloseTrigger />
                  </Modal.Header>
                  <Modal.Body>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ fontSize: "12px", color: "var(--color-text-tertiary)", fontFamily: "var(--font-family-number)" }}>
                        订单 {activeOrder.id} · 网关 GW20261117001
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span>{activeOrder.product.name} · {activeOrder.product.mb} MB / 365 天</span>
                        <span style={{ fontWeight: 600, fontFamily: "var(--font-family-number)" }}>
                          {fmtMoney(activeOrder.product.price)}
                        </span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span>欠缴保号费</span>
                        <span style={{ fontWeight: 600, fontFamily: "var(--font-family-number)" }}>
                          {fmtMoney(activeOrder.debt)}
                        </span>
                      </div>
                      <Separator variant="secondary" />
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                        <span style={{ fontSize: "13px", color: "var(--color-text-secondary)" }}>订单金额</span>
                        <span
                          style={{
                            fontSize: "22px",
                            fontWeight: 700,
                            fontFamily: "var(--font-family-number)",
                            color: "var(--color-primary-default)",
                          }}
                        >
                          {fmtMoney(activeOrder.product.price + activeOrder.debt)}
                        </span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span style={{ color: "var(--color-text-secondary)" }}>原到期日</span>
                        <span style={{ fontFamily: "var(--font-family-number)" }}>{fmtDate(activeOrder.q.old)}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                        <span style={{ color: "var(--color-text-secondary)" }}>
                          {activeOrder.status === "已生效" ? "实际新到期日" : "预计新到期日"}
                        </span>
                        <span style={{ fontWeight: 600, fontFamily: "var(--font-family-number)", color: "var(--color-primary-default)" }}>
                          {fmtDate(activeOrder.q.end)}
                        </span>
                      </div>

                      <Alert
                        status={
                          activeOrder.status === "已生效"
                            ? "success"
                            : activeOrder.status === "生效延迟"
                              ? "warning"
                              : "default"
                        }
                      >
                        <Alert.Indicator />
                        <Alert.Content>
                          <Alert.Description>
                            {activeOrder.status === "待支付"
                              ? "请确认订单信息。以下为本地模拟支付，不会产生实际扣款。"
                              : activeOrder.status === "已生效"
                                ? "套餐已生效，卡状态已更新为在用，最新到期提醒已替换旧提醒。"
                                : activeOrder.status === "已关闭"
                                  ? "订单已关闭，未收取费用。"
                                  : activeOrder.status === "生效延迟"
                                    ? "生效失败，已记录重试及告警。费用已支付，请勿重复购买。"
                                    : "支付成功，套餐正在办理。可使用下方按钮加速演示生效。"}
                          </Alert.Description>
                        </Alert.Content>
                      </Alert>

                      {activeOrder.status === "待支付" && (
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                          {(["微信支付", "支付宝"] as PayChannel[]).map((ch) => (
                            <Button
                              key={ch}
                              size="md"
                              variant={payChannel === ch ? "secondary" : "outline"}
                              onClick={() => setPayChannel(ch)}
                            >
                              {ch}
                            </Button>
                          ))}
                        </div>
                      )}

                      {activeOrder.status !== "待支付" && activeOrder.status !== "已关闭" && (
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                          <Button
                            size="sm"
                            variant="tertiary"
                            onClick={() => setBannerNotice("重复支付回调已忽略，未新增权益。")}
                          >
                            模拟重复回调
                          </Button>
                          <Button
                            size="sm"
                            variant="tertiary"
                            onClick={() => handleDuplicateRefund(activeOrder.id)}
                          >
                            模拟重复付款退款
                          </Button>
                        </div>
                      )}

                      {activeOrder.duplicateRefund && (
                        <Alert status="accent">
                          <Alert.Indicator />
                          <Alert.Content>
                            <Alert.Description>
                              额外重复付款已模拟全额原路退回，未新增套餐段。
                            </Alert.Description>
                          </Alert.Content>
                        </Alert>
                      )}
                    </div>
                  </Modal.Body>
                  <Modal.Footer>
                    {activeOrder.status === "待支付" ? (
                      <>
                        <Button size="sm" variant="tertiary" onClick={() => handleCancelOrder(activeOrder.id)}>
                          取消订单
                        </Button>
                        <Button size="sm" variant="primary" onClick={() => handlePayOrder(activeOrder.id)}>
                          模拟支付 {fmtMoney(activeOrder.product.price + activeOrder.debt)}
                        </Button>
                      </>
                    ) : ["生效中", "生效延迟"].includes(activeOrder.status) ? (
                      <>
                        <Button size="sm" variant="tertiary" onClick={() => handleFailOrder(activeOrder.id)}>
                          模拟失败告警
                        </Button>
                        <Button size="sm" variant="primary" onClick={() => handleActivateOrder(activeOrder.id)}>
                          {activeOrder.status === "生效延迟" ? "重试并模拟生效" : "模拟 10 分钟后生效"}
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" variant="primary" onClick={() => setActiveOrderId(null)}>
                        完成
                      </Button>
                    )}
                  </Modal.Footer>
                </>
              )}
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>

      {/* 重置演示场景确认弹窗 */}
      <AlertDialog isOpen={confirmResetOpen} onOpenChange={setConfirmResetOpen}>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog>
              <AlertDialog.Header>
                <AlertDialog.Icon status="warning" />
                <AlertDialog.Heading>确认重置演示场景？</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                将清空当前演示订单和套餐记录，并载入「{scenarioStatus}」场景配置。是否继续？
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button size="sm" variant="tertiary" onClick={() => setConfirmResetOpen(false)}>
                  取消
                </Button>
                <Button size="sm" variant="primary" onClick={handleConfirmResetScenario}>
                  确认载入
                </Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
  );
}
