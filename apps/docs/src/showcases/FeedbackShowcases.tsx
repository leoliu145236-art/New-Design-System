import { useEffect, useState } from "react";
import {
  Alert,
  type AlertStatus,
  Badge,
  Button,
  Card,
  CloseButton,
  Label,
  Meter,
  type MeterColor,
  type MeterSize,
  ProgressBar,
  type ProgressBarColor,
  type ProgressBarSize,
  ProgressCircle,
  type ProgressCircleColor,
  type ProgressCircleSize,
  Skeleton,
  type SkeletonAnimationType,
  Spinner,
  type SpinnerColor,
  type SpinnerSize,
} from "@next-design/react";
import { RotateCcw, SlidersHorizontal, Sparkles } from "lucide-react";

const ALERT_STATUSES: ReadonlyArray<AlertStatus> = [
  "default",
  "accent",
  "success",
  "warning",
  "danger",
];

const FEEDBACK_COLORS: ReadonlyArray<MeterColor> = [
  "default",
  "accent",
  "success",
  "warning",
  "danger",
];

const SPINNER_COLORS: ReadonlyArray<SpinnerColor> = [
  "current",
  "accent",
  "success",
  "warning",
  "danger",
];

export function AlertShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgStatus, setPgStatus] = useState<AlertStatus>("accent");
  const [pgShowIcon, setPgShowIcon] = useState(true);
  const [pgShowAction, setPgShowAction] = useState(true);
  const [pgShowClose, setPgShowClose] = useState(true);
  const [pgVisible, setPgVisible] = useState(true);
  const [dismissibleVisible, setDismissibleVisible] = useState(true);

  const resetPlayground = () => {
    setPgStatus("accent");
    setPgShowIcon(true);
    setPgShowAction(true);
    setPgShowClose(true);
    setPgVisible(true);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Alert 警告</h2>
          <p className="docs-section-header__desc">
            用于页面内联的系统反馈、状态提醒与关键操作提示，采用组合式子组件结构（
            <code>Alert.Indicator</code> / <code>Alert.Content</code> /{" "}
            <code>Alert.Title</code> / <code>Alert.Description</code>）。
          </p>
        </div>
        <Badge tone="primary">Feedback</Badge>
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
            <div style={{ width: "100%", maxWidth: "520px" }}>
              {pgVisible ? (
                <Alert status={pgStatus}>
                  {pgShowIcon && <Alert.Indicator />}
                  <Alert.Content>
                    <Alert.Title>系统配置更新通知</Alert.Title>
                    <Alert.Description>
                      新版本策略将在 24 小时后生效，请确认工作空间权限与成员配置。
                    </Alert.Description>
                  </Alert.Content>
                  {pgShowAction && (
                    <Button size="sm" variant="secondary">
                      查看详情
                    </Button>
                  )}
                  {pgShowClose && (
                    <CloseButton
                      aria-label="关闭提醒"
                      onClick={() => setPgVisible(false)}
                    />
                  )}
                </Alert>
              ) : (
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <Button size="sm" variant="secondary" onClick={() => setPgVisible(true)}>
                    重新显示 Alert
                  </Button>
                </div>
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
                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">status</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {ALERT_STATUSES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={
                          pgStatus === s
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)" }}
                        onClick={() => setPgStatus(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Alert.Indicator</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换图标"
                    aria-checked={pgShowIcon}
                    className="docs-playground__switch"
                    onClick={() => setPgShowIcon((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">操作按钮</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换操作按钮"
                    aria-checked={pgShowAction}
                    className="docs-playground__switch"
                    onClick={() => setPgShowAction((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">CloseButton</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换关闭按钮"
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

      {/* 1. 语义状态 */}
      <Card title="1. 语义状态" extra={<Badge>5 Statuses</Badge>}>
        <p className="docs-card-desc">
          支持 <code>default</code>、<code>accent</code>、<code>success</code>、
          <code>warning</code>、<code>danger</code> 五种语义状态，自动匹配对应图标与语义色 Token。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "560px" }}>
            <Alert status="default">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>默认提示</Alert.Title>
                <Alert.Description>系统将于本周日凌晨 02:00 进行例行维护。</Alert.Description>
              </Alert.Content>
            </Alert>

            <Alert status="accent">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>新功能已上线</Alert.Title>
                <Alert.Description>工作流编排现已支持批量审批与自定义 Webhook。</Alert.Description>
              </Alert.Content>
            </Alert>

            <Alert status="success">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>配置保存成功</Alert.Title>
                <Alert.Description>所有节点的变更已同步生效，无需手动重启。</Alert.Description>
              </Alert.Content>
            </Alert>

            <Alert status="warning">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>API 配额即将耗尽</Alert.Title>
                <Alert.Description>本月调用量已达 90%，请及时升级套餐或清理异常任务。</Alert.Description>
              </Alert.Content>
            </Alert>

            <Alert status="danger">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>账单扣款失败</Alert.Title>
                <Alert.Description>默认支付方式验证失败，请更新结算信息以保持服务可用。</Alert.Description>
              </Alert.Content>
            </Alert>
          </div>
        </div>
      </Card>

      {/* 2. 带操作与可关闭 */}
      <Card title="2. 操作按钮与自定义图标" extra={<Badge>Actions &amp; Custom</Badge>}>
        <p className="docs-card-desc">
          可自由组合 <code>Button</code>、<code>CloseButton</code> 与自定义{" "}
          <code>Alert.Indicator</code> 子节点。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "560px" }}>
            {dismissibleVisible ? (
              <Alert status="warning">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>检测到未保存的草稿</Alert.Title>
                  <Alert.Description>离开页面前请先提交或丢弃本地修改。</Alert.Description>
                </Alert.Content>
                <Button size="sm" variant="secondary">
                  立即保存
                </Button>
                <CloseButton
                  aria-label="关闭草稿提示"
                  onClick={() => setDismissibleVisible(false)}
                />
              </Alert>
            ) : (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setDismissibleVisible(true)}
              >
                恢复可关闭警告
              </Button>
            )}

            <Alert status="accent">
              <Alert.Indicator>
                <Sparkles size={18} aria-hidden="true" />
              </Alert.Indicator>
              <Alert.Content>
                <Alert.Title>AI 摘要已生成完毕</Alert.Title>
              </Alert.Content>
            </Alert>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function MeterShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgValue, setPgValue] = useState(68);
  const [pgSize, setPgSize] = useState<MeterSize>("md");
  const [pgColor, setPgColor] = useState<MeterColor>("accent");
  const [pgShowOutput, setPgShowOutput] = useState(true);

  const resetPlayground = () => {
    setPgValue(68);
    setPgSize("md");
    setPgColor("accent");
    setPgShowOutput(true);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Meter 计量条</h2>
          <p className="docs-section-header__desc">
            用于展示已知区间内的静态度量值（如存储占用、配额使用率、评分指标），采用{" "}
            <code>Meter.Output</code> / <code>Meter.Track</code> / <code>Meter.Fill</code>{" "}
            组合结构。
          </p>
        </div>
        <Badge tone="primary">Feedback</Badge>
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

          <div className="docs-playground__canvas">
            <div style={{ width: "100%", maxWidth: "360px" }}>
              <Meter value={pgValue} size={pgSize} color={pgColor}>
                <Label>对象存储空间</Label>
                {pgShowOutput && <Meter.Output />}
                <Meter.Track>
                  <Meter.Fill />
                </Meter.Track>
              </Meter>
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
                  <span className="docs-playground__prop-label">value ({pgValue}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={pgValue}
                    onChange={(e) => setPgValue(Number(e.target.value))}
                    aria-label="调整计量值"
                  />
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
                  <span className="docs-playground__prop-label">color</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {FEEDBACK_COLORS.map((c) => (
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">Meter.Output</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换数值显示"
                    aria-checked={pgShowOutput}
                    className="docs-playground__switch"
                    onClick={() => setPgShowOutput((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 尺寸与色彩" extra={<Badge>Sizes &amp; Colors</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>、<code>md</code>、<code>lg</code> 三档轨道高度与五种语义配色。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "420px" }}>
            <Meter value={42} size="sm" color="success">
              <Label>CPU 负载（sm / success）</Label>
              <Meter.Output />
              <Meter.Track />
            </Meter>
            <Meter value={74} size="md" color="warning">
              <Label>内存占用（md / warning）</Label>
              <Meter.Output />
              <Meter.Track />
            </Meter>
            <Meter value={92} size="lg" color="danger">
              <Label>磁盘容量（lg / danger）</Label>
              <Meter.Output />
              <Meter.Track />
            </Meter>
          </div>
        </div>
      </Card>

      <Card title="2. 自定义数值格式" extra={<Badge>Formatting</Badge>}>
        <p className="docs-card-desc">
          通过 <code>formatOptions</code> 或 <code>valueLabel</code> 自定义计量读数展示格式。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "420px" }}>
            <Meter
              value={3200}
              minValue={0}
              maxValue={5000}
              color="accent"
              formatOptions={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
            >
              <Label>本月预算使用</Label>
              <Meter.Output />
              <Meter.Track />
            </Meter>
            <Meter value={18.4} minValue={0} maxValue={25} color="default" valueLabel="18.4 GB / 25 GB">
              <Label>云盘容量</Label>
              <Meter.Output />
              <Meter.Track />
            </Meter>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function ProgressBarShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgValue, setPgValue] = useState(64);
  const [pgSize, setPgSize] = useState<ProgressBarSize>("md");
  const [pgColor, setPgColor] = useState<ProgressBarColor>("accent");
  const [pgIndeterminate, setPgIndeterminate] = useState(false);

  const [simValue, setSimValue] = useState(25);
  const [simRunning, setSimRunning] = useState(false);

  useEffect(() => {
    if (!simRunning) return;
    const timer = window.setInterval(() => {
      setSimValue((prev) => {
        if (prev >= 100) {
          setSimRunning(false);
          return 100;
        }
        return Math.min(100, prev + 15);
      });
    }, 500);
    return () => window.clearInterval(timer);
  }, [simRunning]);

  const resetPlayground = () => {
    setPgValue(64);
    setPgSize("md");
    setPgColor("accent");
    setPgIndeterminate(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ProgressBar 进度条</h2>
          <p className="docs-section-header__desc">
            用于展示任务执行、文件上传或数据导入的完成进度，支持确定态与不定态加载动画。
          </p>
        </div>
        <Badge tone="primary">Feedback</Badge>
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

          <div className="docs-playground__canvas">
            <div style={{ width: "100%", maxWidth: "360px" }}>
              <ProgressBar
                value={pgValue}
                size={pgSize}
                color={pgColor}
                isIndeterminate={pgIndeterminate}
              >
                <Label>{pgIndeterminate ? "正在同步数据..." : "文件上传进度"}</Label>
                <ProgressBar.Output />
                <ProgressBar.Track>
                  <ProgressBar.Fill />
                </ProgressBar.Track>
              </ProgressBar>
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
                  <span className="docs-playground__prop-label">value ({pgValue}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={pgValue}
                    disabled={pgIndeterminate}
                    onChange={(e) => setPgValue(Number(e.target.value))}
                    aria-label="调整进度值"
                  />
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
                  <span className="docs-playground__prop-label">color</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {FEEDBACK_COLORS.map((c) => (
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isIndeterminate</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换不定进度"
                    aria-checked={pgIndeterminate}
                    className="docs-playground__switch"
                    onClick={() => setPgIndeterminate((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 动态模拟与不定态" extra={<Badge>Animated &amp; Indeterminate</Badge>}>
        <p className="docs-card-desc">
          支持平滑过渡的确定进度更新，以及未知耗时场景的 <code>isIndeterminate</code> 动画。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "420px" }}>
            <ProgressBar
              value={simValue}
              color={simValue === 100 ? "success" : "accent"}
            >
              <Label>{simValue === 100 ? "构建已完成" : "正在构建资源包..."}</Label>
              <ProgressBar.Output />
              <ProgressBar.Track />
            </ProgressBar>

            <div className="docs-row" style={{ gap: "8px" }}>
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  if (simValue >= 100) setSimValue(0);
                  setSimRunning(true);
                }}
              >
                {simRunning ? "运行中..." : "开始模拟"}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setSimRunning(false);
                  setSimValue(0);
                }}
              >
                重置
              </Button>
            </div>

            <ProgressBar isIndeterminate color="accent">
              <Label>正在建立安全连接...</Label>
              <ProgressBar.Track />
            </ProgressBar>
          </div>
        </div>
      </Card>

      <Card title="2. 语义色与尺寸" extra={<Badge>Colors &amp; Sizes</Badge>}>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "420px" }}>
            <ProgressBar value={100} size="sm" color="success">
              <Label>校验通过（sm）</Label>
              <ProgressBar.Output />
              <ProgressBar.Track />
            </ProgressBar>
            <ProgressBar value={58} size="md" color="warning">
              <Label>等待依赖响应（md）</Label>
              <ProgressBar.Output />
              <ProgressBar.Track />
            </ProgressBar>
            <ProgressBar value={32} size="lg" color="danger">
              <Label>同步受阻（lg）</Label>
              <ProgressBar.Output />
              <ProgressBar.Track />
            </ProgressBar>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function ProgressCircleShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgValue, setPgValue] = useState(72);
  const [pgSize, setPgSize] = useState<ProgressCircleSize>("lg");
  const [pgColor, setPgColor] = useState<ProgressCircleColor>("accent");
  const [pgIndeterminate, setPgIndeterminate] = useState(false);

  const resetPlayground = () => {
    setPgValue(72);
    setPgSize("lg");
    setPgColor("accent");
    setPgIndeterminate(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">ProgressCircle 环形进度条</h2>
          <p className="docs-section-header__desc">
            紧凑型圆形进度指示器，采用 <code>ProgressCircle.Track</code> /{" "}
            <code>ProgressCircle.TrackCircle</code> / <code>ProgressCircle.FillCircle</code>{" "}
            SVG 组合结构。
          </p>
        </div>
        <Badge tone="primary">Feedback</Badge>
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

          <div className="docs-playground__canvas">
            <ProgressCircle
              value={pgValue}
              size={pgSize}
              color={pgColor}
              isIndeterminate={pgIndeterminate}
              aria-label="任务进度"
            >
              {({ valueText, isIndeterminate: indet }) => (
                <>
                  <ProgressCircle.Track>
                    <ProgressCircle.TrackCircle />
                    <ProgressCircle.FillCircle />
                  </ProgressCircle.Track>
                  <span
                    style={{
                      fontSize: "var(--font-size-body-s)",
                      color: "var(--color-text-secondary)",
                      fontFamily: "var(--font-family-number)",
                    }}
                  >
                    {indet ? "加载中..." : valueText}
                  </span>
                </>
              )}
            </ProgressCircle>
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
                  <span className="docs-playground__prop-label">value ({pgValue}%)</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={pgValue}
                    disabled={pgIndeterminate}
                    onChange={(e) => setPgValue(Number(e.target.value))}
                    aria-label="调整环形进度"
                  />
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">size</span>
                  <div className="docs-row" style={{ gap: "6px" }}>
                    {(["sm", "md", "lg", "xl"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={
                          pgSize === s
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)" }}
                        onClick={() => setPgSize(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">color</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {FEEDBACK_COLORS.map((c) => (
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

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isIndeterminate</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换不定环形进度"
                    aria-checked={pgIndeterminate}
                    className="docs-playground__switch"
                    onClick={() => setPgIndeterminate((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 尺寸与色彩" extra={<Badge>Sizes &amp; Colors</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>、<code>md</code>、<code>lg</code>、<code>xl</code> 四档尺寸与五种语义配色。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ gap: "24px", flexWrap: "wrap", alignItems: "center" }}>
            <ProgressCircle value={65} size="sm" color="default" aria-label="sm" />
            <ProgressCircle value={75} size="md" color="accent" aria-label="md" />
            <ProgressCircle value={85} size="lg" color="success" aria-label="lg" />
            <ProgressCircle value={55} size="xl" color="warning" aria-label="xl" />
            <ProgressCircle isIndeterminate size="lg" color="danger" aria-label="indeterminate" />
          </div>
        </div>
      </Card>
    </div>
  );
}

export function SkeletonShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgAnimation, setPgAnimation] = useState<SkeletonAnimationType>("shimmer");
  const [pgLoaded, setPgLoaded] = useState(false);

  const resetPlayground = () => {
    setPgAnimation("shimmer");
    setPgLoaded(false);
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Skeleton 骨架屏</h2>
          <p className="docs-section-header__desc">
            在异步内容加载完成前展示结构化占位，支持 <code>shimmer</code>、<code>pulse</code>{" "}
            与 <code>none</code> 三种动画模式。
          </p>
        </div>
        <Badge tone="primary">Feedback</Badge>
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

          <div className="docs-playground__canvas">
            <div
              style={{
                width: "300px",
                padding: "16px",
                borderRadius: "var(--radius-xl)",
                border: "1px solid var(--color-border-secondary)",
                background: "var(--color-background-container)",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <Skeleton
                animationType={pgAnimation}
                isLoaded={pgLoaded}
                style={{ width: "100%", height: "112px", borderRadius: "var(--radius-lg)" }}
              >
                <div
                  style={{
                    height: "112px",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--color-primary-bg-default)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-primary-default)",
                    fontWeight: 600,
                  }}
                >
                  Next Design System Cover
                </div>
              </Skeleton>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <Skeleton
                  animationType={pgAnimation}
                  isLoaded={pgLoaded}
                  style={{ width: "68%", height: "16px" }}
                >
                  <div style={{ fontWeight: 600, fontSize: "14px", color: "var(--color-text-primary)" }}>
                    企业级组件库规范 2.0
                  </div>
                </Skeleton>
                <Skeleton
                  animationType={pgAnimation}
                  isLoaded={pgLoaded}
                  style={{ width: "92%", height: "12px" }}
                >
                  <div style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}>
                    基于语义化 Design Tokens 构建，覆盖反馈、导航与表单全场景。
                  </div>
                </Skeleton>
                {!pgLoaded && (
                  <Skeleton
                    animationType={pgAnimation}
                    style={{ width: "48%", height: "12px" }}
                  />
                )}
              </div>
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
                  <span className="docs-playground__prop-label">animationType</span>
                  <div className="docs-playground__segmented docs-playground__segmented--3">
                    {(["shimmer", "pulse", "none"] as const).map((anim) => (
                      <button
                        key={anim}
                        type="button"
                        className={
                          pgAnimation === anim
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        onClick={() => setPgAnimation(anim)}
                      >
                        {anim}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-row">
                  <span className="docs-playground__prop-label">isLoaded</span>
                  <button
                    type="button"
                    role="switch"
                    aria-label="切换加载完成状态"
                    aria-checked={pgLoaded}
                    className="docs-playground__switch"
                    onClick={() => setPgLoaded((prev) => !prev)}
                  >
                    <span className="docs-playground__switch-thumb" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 动画模式与列表骨架" extra={<Badge>Animation Types</Badge>}>
        <p className="docs-card-desc">
          可通过 <code>animationType</code> 切换扫光（shimmer）、呼吸脉冲（pulse）或静态占位（none）。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ width: "100%", maxWidth: "460px" }}>
            {(["shimmer", "pulse", "none"] as const).map((anim) => (
              <div
                key={anim}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--color-border-secondary)",
                  background: "var(--color-background-container)",
                }}
              >
                <Skeleton
                  animationType={anim}
                  style={{ width: "40px", height: "40px", borderRadius: "var(--radius-full)", flexShrink: 0 }}
                />
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                  <Skeleton animationType={anim} style={{ width: "45%", height: "14px" }} />
                  <Skeleton animationType={anim} style={{ width: "80%", height: "12px" }} />
                </div>
                <Badge>{anim}</Badge>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

export function SpinnerShowcase() {
  const [pgPanelOpen, setPgPanelOpen] = useState(true);
  const [pgSize, setPgSize] = useState<SpinnerSize>("md");
  const [pgColor, setPgColor] = useState<SpinnerColor>("accent");

  const resetPlayground = () => {
    setPgSize("md");
    setPgColor("accent");
  };

  return (
    <div className="docs-stack">
      <div className="docs-section-header">
        <div>
          <h2 className="docs-section-header__title">Spinner 加载指示器</h2>
          <p className="docs-section-header__desc">
            轻量级旋转加载指示器，适用于按钮提交态、局部面板加载及异步等待反馈。
          </p>
        </div>
        <Badge tone="primary">Feedback</Badge>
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

          <div className="docs-playground__canvas">
            <Spinner size={pgSize} color={pgColor} />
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
                  <div className="docs-row" style={{ gap: "6px" }}>
                    {(["sm", "md", "lg", "xl"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={
                          pgSize === s
                            ? "docs-playground__segmented-btn docs-playground__segmented-btn--active"
                            : "docs-playground__segmented-btn"
                        }
                        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)" }}
                        onClick={() => setPgSize(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="docs-playground__control-col">
                  <span className="docs-playground__prop-label">color</span>
                  <div className="docs-row" style={{ gap: "6px", flexWrap: "wrap" }}>
                    {SPINNER_COLORS.map((c) => (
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
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title="1. 尺寸与色彩" extra={<Badge>Sizes &amp; Colors</Badge>}>
        <p className="docs-card-desc">
          提供 <code>sm</code>、<code>md</code>、<code>lg</code>、<code>xl</code> 四档尺寸与五种语义色，支持{" "}
          <code>current</code> 自动继承父级文字颜色。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-demo-stage__stack" style={{ alignItems: "center", gap: "20px" }}>
            <div className="docs-row" style={{ gap: "24px", alignItems: "center" }}>
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
              <Spinner size="xl" />
            </div>
            <div className="docs-row" style={{ gap: "24px", alignItems: "center" }}>
              <Spinner color="current" />
              <Spinner color="accent" />
              <Spinner color="success" />
              <Spinner color="warning" />
              <Spinner color="danger" />
            </div>
          </div>
        </div>
      </Card>

      <Card title="2. 内联加载场景" extra={<Badge>Inline Usage</Badge>}>
        <p className="docs-card-desc">
          在按钮中使用 <code>color="current"</code>，使加载指示器自动继承按钮前景色。
        </p>
        <div className="docs-demo-stage">
          <div className="docs-row" style={{ gap: "12px", flexWrap: "wrap" }}>
            <Button variant="primary" disabled>
              <Spinner size="sm" color="current" />
              正在提交...
            </Button>
            <Button variant="secondary" disabled>
              <Spinner size="sm" color="accent" />
              同步中
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
