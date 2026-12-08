import { PageHeader, PageShell } from "@next-design/patterns";
import { Badge, Button, Card } from "@next-design/react";
import { cssVars } from "@next-design/tokens";

const TOKEN_SWATCHES = [
  { name: "Primary", value: cssVars.color.primary.default },
  { name: "Success", value: cssVars.color.functional.successDefault },
  { name: "Warning", value: cssVars.color.functional.warningDefault },
  { name: "Danger", value: cssVars.color.functional.dangerDefault },
  { name: "Canvas", value: cssVars.color.background.canvas },
  { name: "Layout", value: cssVars.color.background.layout },
] as const;

export function App() {
  return (
    <PageShell
      header={
        <PageHeader
          title="Next Design System"
          subtitle="面向企业级的 Web 产品设计、组件与页面工程标准"
          status={<Badge tone="primary">React 19 · Vite 8 · TS</Badge>}
          actions={
            <>
              <Button variant="default">查看规范</Button>
              <Button variant="primary">快速开始</Button>
            </>
          }
        />
      }
    >
      <div className="docs-grid">
        <Card title="1. Design Tokens (@next-design/tokens)" extra={<Badge tone="success">99 Tokens</Badge>}>
          <p>所有视觉样式统一消费语义化 CSS 变量，禁止硬编码色值、字号、圆角与间距。</p>
          <div className="docs-swatches">
            {TOKEN_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="docs-swatch">
                <div
                  className="docs-swatch__color"
                  style={{ backgroundColor: swatch.value }}
                />
                <span className="docs-swatch__label">{swatch.name}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="2. 基础组件 (@next-design/react)" extra={<Badge tone="primary">Library Mode</Badge>}>
          <p>基于 React 19 与严格 TypeScript 约束，提供可组合、可访问的企业级原子组件。</p>
          <div className="docs-row" style={{ marginBottom: cssVars.spacing.md }}>
            <Button variant="primary">Primary</Button>
            <Button variant="default">Default</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
          <div className="docs-row">
            <Badge>Neutral</Badge>
            <Badge tone="primary">Primary</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="danger">Danger</Badge>
          </div>
        </Card>
      </div>

      <Card title="3. 页面工程标准 (@next-design/patterns)">
        <p>
          通过 <code>PageShell</code> 与 <code>PageHeader</code> 等页面级模板固化企业后台页面的信息层级、间距节奏与动作区规范，同时配合根目录{" "}
          <code>rules/</code> 与 <code>skills/</code> 为 AI 编程工具提供一致的工程约束。
        </p>
      </Card>
    </PageShell>
  );
}
