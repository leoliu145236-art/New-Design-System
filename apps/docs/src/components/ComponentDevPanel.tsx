import { useState } from "react";
import { Button, Card, Chip, Surface, Table, Tabs } from "@next-design/react";
import { Check, Code2, Copy } from "lucide-react";
import { getComponentDevDoc } from "../data/componentApiData";

export function ComponentDevPanel({ componentId }: { componentId: string }) {
  const [copied, setCopied] = useState(false);
  const doc = getComponentDevDoc(componentId);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(doc.code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-label="开发接入与 API 速查"
      style={{ marginTop: "var(--spacing-lg)" }}
    >
      <Card>
        <Card.Header>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              width: "100%",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <Code2 size={16} aria-hidden="true" style={{ color: "var(--color-primary-default)" }} />
              <Card.Title>开发接入与 API 速查 · {doc.title}</Card.Title>
            </div>
            <Button size="sm" variant="tertiary" onClick={handleCopy}>
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? "已复制 JSX" : "复制代码"}
            </Button>
          </div>
        </Card.Header>

        <Card.Content>
          <Tabs defaultSelectedKey="code">
            <Tabs.ListContainer>
              <Tabs.List aria-label="开发文档标签">
                <Tabs.Tab id="code">
                  JSX 代码示例
                  <Tabs.Indicator />
                </Tabs.Tab>
                <Tabs.Tab id="api">
                  Props API 速查表
                  <Tabs.Indicator />
                </Tabs.Tab>
              </Tabs.List>
            </Tabs.ListContainer>

            <Tabs.Panel id="code">
              <div style={{ paddingTop: "12px" }}>
                <Surface
                  variant="secondary"
                  style={{
                    padding: "16px",
                    borderRadius: "var(--radius-lg)",
                    overflowX: "auto",
                  }}
                >
                  <pre
                    style={{
                      margin: 0,
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontFamily: "var(--font-family-mono)",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    <code>{doc.code}</code>
                  </pre>
                </Surface>
              </div>
            </Tabs.Panel>

            <Tabs.Panel id="api">
              <div style={{ paddingTop: "12px" }}>
                <Table variant="secondary">
                  <Table.ScrollContainer>
                    <Table.Content aria-label={`${doc.title} Props API`}>
                      <Table.Header>
                        <Table.Column id="name" isRowHeader>属性名</Table.Column>
                        <Table.Column id="type">类型</Table.Column>
                        <Table.Column id="defaultValue">默认值</Table.Column>
                        <Table.Column id="description">说明</Table.Column>
                      </Table.Header>
                      <Table.Body>
                        {doc.props.map((prop) => (
                          <Table.Row key={prop.name} id={prop.name}>
                            <Table.Cell>
                              <span
                                style={{
                                  fontWeight: 600,
                                  fontFamily: "var(--font-family-mono)",
                                  color: "var(--color-primary-default)",
                                }}
                              >
                                {prop.name}
                              </span>
                            </Table.Cell>
                            <Table.Cell>
                              <Chip size="sm" variant="tertiary">
                                <span style={{ fontFamily: "var(--font-family-mono)" }}>
                                  {prop.type}
                                </span>
                              </Chip>
                            </Table.Cell>
                            <Table.Cell>
                              <span style={{ fontFamily: "var(--font-family-mono)", color: "var(--color-text-secondary)" }}>
                                {prop.defaultValue}
                              </span>
                            </Table.Cell>
                            <Table.Cell>{prop.description}</Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table.Content>
                  </Table.ScrollContainer>
                </Table>
              </div>
            </Tabs.Panel>
          </Tabs>
        </Card.Content>
      </Card>
    </section>
  );
}
