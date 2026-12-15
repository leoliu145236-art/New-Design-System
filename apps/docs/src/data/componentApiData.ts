export interface ComponentPropSpec {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ComponentDevDoc {
  title: string;
  importName: string;
  code: string;
  props: ReadonlyArray<ComponentPropSpec>;
}

export const COMPONENT_DEV_DOCS: Record<string, ComponentDevDoc> = {
  button: {
    title: "Button",
    importName: "Button",
    code: `import { Button } from "@next-design/react";

export function Example() {
  return (
    <div style={{ display: "flex", gap: "12px" }}>
      <Button variant="primary" size="md">主要按钮</Button>
      <Button variant="secondary" size="md">次要按钮</Button>
      <Button variant="tertiary" size="sm">重置筛选</Button>
      <Button variant="danger" size="sm">删除</Button>
    </div>
  );
}`,
    props: [
      { name: "variant", type: '"primary" | "secondary" | "tertiary" | "outline" | "ghost" | "danger" | "danger-light"', defaultValue: '"primary"', description: "按钮视觉变体" },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "尺寸规格（32px / 36px / 40px）" },
      { name: "iconOnly", type: "boolean", defaultValue: "false", description: "是否为纯图标圆形按钮" },
      { name: "isLoading", type: "boolean", defaultValue: "false", description: "加载态，自动展示 Spinner 并禁用点击" },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用状态" },
    ],
  },
  input: {
    title: "Input",
    importName: "Input",
    code: `import { Input, Label } from "@next-design/react";

export function Example() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <Label htmlFor="svc-name" isRequired>服务名称</Label>
      <Input id="svc-name" size="md" fullWidth placeholder="例如：auth-gateway" />
    </div>
  );
}`,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "控件高度（32px / 36px / 40px）" },
      { name: "variant", type: '"primary" | "secondary"', defaultValue: '"primary"', description: "边框与表面样式变体" },
      { name: "fullWidth", type: "boolean", defaultValue: "false", description: "宽度撑满父容器" },
      { name: "isInvalid", type: "boolean", defaultValue: "false", description: "校验失败态边框高亮" },
      { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用输入" },
    ],
  },
  "search-field": {
    title: "SearchField",
    importName: "SearchField",
    code: `import { useState } from "react";
import { SearchField } from "@next-design/react";

export function Example() {
  const [keyword, setKeyword] = useState("");
  return (
    <SearchField size="sm" value={keyword} onChange={setKeyword} aria-label="搜索服务">
      <SearchField.Group>
        <SearchField.SearchIcon />
        <SearchField.Input placeholder="输入关键字..." />
        <SearchField.ClearButton />
      </SearchField.Group>
    </SearchField>
  );
}`,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "控件高度（与 Button / Select 对齐）" },
      { name: "value", type: "string", defaultValue: "—", description: "受控搜索关键字" },
      { name: "onChange", type: "(value: string) => void", defaultValue: "—", description: "输入内容变化回调" },
      { name: "fullWidth", type: "boolean", defaultValue: "false", description: "是否占满父容器宽度" },
      { name: "isDisabled", type: "boolean", defaultValue: "false", description: "禁用搜索框" },
    ],
  },
  select: {
    title: "Select",
    importName: "Select, ListBox",
    code: `import { useState } from "react";
import { Label, ListBox, Select } from "@next-design/react";

export function Example() {
  const [region, setRegion] = useState("cn-east");
  return (
    <Select size="sm" selectedKey={region} onChange={(k) => setRegion(String(k ?? "cn-east"))}>
      <Label>部署区域</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id="cn-east" textValue="华东（上海）">华东（上海）</ListBox.Item>
          <ListBox.Item id="cn-north" textValue="华北（北京）">华北（北京）</ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  );
}`,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "触发器高度（32px / 36px / 40px）" },
      { name: "selectedKey", type: "SelectKey | null", defaultValue: "—", description: "受控选中项 ID" },
      { name: "onChange", type: "(key: SelectKey | null) => void", defaultValue: "—", description: "选中项变更回调" },
      { name: "selectionMode", type: '"single" | "multiple"', defaultValue: '"single"', description: "单选或多选模式" },
      { name: "fullWidth", type: "boolean", defaultValue: "false", description: "宽度撑满父容器" },
    ],
  },
  "combo-box": {
    title: "ComboBox",
    importName: "ComboBox, ListBox",
    code: `import { ComboBox, Label, ListBox } from "@next-design/react";

export function Example() {
  return (
    <ComboBox size="md">
      <Label>选择负责人</Label>
      <ComboBox.InputGroup>
        <ComboBox.Input placeholder="输入姓名筛选..." />
        <ComboBox.Trigger />
      </ComboBox.InputGroup>
      <ComboBox.Popover>
        <ListBox>
          <ListBox.Item id="lw" textValue="林语微">林语微</ListBox.Item>
          <ListBox.Item id="cz" textValue="陈子昂">陈子昂</ListBox.Item>
        </ListBox>
      </ComboBox.Popover>
    </ComboBox>
  );
}`,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "输入框高度规格" },
      { name: "selectedKey", type: "ComboBoxKey | null", defaultValue: "—", description: "受控选中项" },
      { name: "inputValue", type: "string", defaultValue: "—", description: "受控过滤输入值" },
      { name: "allowsCustomValue", type: "boolean", defaultValue: "false", description: "是否允许输入选项外的值" },
      { name: "fullWidth", type: "boolean", defaultValue: "false", description: "宽度撑满父容器" },
    ],
  },
  autocomplete: {
    title: "Autocomplete",
    importName: "Autocomplete, ListBox",
    code: `import { Autocomplete, Label, ListBox } from "@next-design/react";

export function Example() {
  return (
    <Autocomplete size="md">
      <Label>关联服务</Label>
      <Autocomplete.Trigger>
        <Autocomplete.Value placeholder="选择服务..." />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>
      <Autocomplete.Popover>
        <Autocomplete.Filter placeholder="搜索服务..." />
        <ListBox>
          <ListBox.Item id="auth" textValue="auth-gateway">auth-gateway</ListBox.Item>
          <ListBox.Item id="billing" textValue="billing-core">billing-core</ListBox.Item>
        </ListBox>
      </Autocomplete.Popover>
    </Autocomplete>
  );
}`,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "触发器高度规格" },
      { name: "selectionMode", type: '"single" | "multiple"', defaultValue: '"single"', description: "选择模式" },
      { name: "selectedKey", type: "AutocompleteKey | null", defaultValue: "—", description: "单选受控值" },
      { name: "fullWidth", type: "boolean", defaultValue: "false", description: "宽度撑满父容器" },
    ],
  },
  table: {
    title: "Table",
    importName: "Table",
    code: `import { Chip, Table } from "@next-design/react";

export function Example() {
  return (
    <Table variant="secondary">
      <Table.ScrollContainer>
        <Table.Content aria-label="服务列表">
          <Table.Header>
            <Table.Column id="name" isRowHeader>服务名称</Table.Column>
            <Table.Column id="status">状态</Table.Column>
            <Table.Column id="qps" align="right">峰值 QPS</Table.Column>
          </Table.Header>
          <Table.Body>
            <Table.Row id="svc-1">
              <Table.Cell>auth-gateway</Table.Cell>
              <Table.Cell><Chip size="sm" color="success" variant="soft">运行中</Chip></Table.Cell>
              <Table.Cell align="right">12,480</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}`,
    props: [
      { name: "variant", type: '"primary" | "secondary"', defaultValue: '"primary"', description: "secondary 为外层浅灰托盘 + 内层白卡片样式" },
      { name: "removeWrapper", type: "boolean", defaultValue: "false", description: "嵌入 Card 内时去除外层边框与阴影" },
      { name: "selectionMode", type: '"none" | "single" | "multiple"', defaultValue: '"none"', description: "在 Table.Content 上配置行选择模式" },
      { name: "emptyContent", type: "ReactNode", defaultValue: "—", description: "在 Table.Body 上配置空数据占位" },
    ],
  },
  tabs: {
    title: "Tabs",
    importName: "Tabs",
    code: `import { Tabs } from "@next-design/react";

export function Example() {
  return (
    <Tabs defaultSelectedKey="overview">
      <Tabs.ListContainer>
        <Tabs.List aria-label="详情标签">
          <Tabs.Tab id="overview">基础配置<Tabs.Indicator /></Tabs.Tab>
          <Tabs.Tab id="instances">运行实例<Tabs.Indicator /></Tabs.Tab>
        </Tabs.List>
      </Tabs.ListContainer>
      <Tabs.Panel id="overview">基础配置内容</Tabs.Panel>
      <Tabs.Panel id="instances">运行实例列表</Tabs.Panel>
    </Tabs>
  );
}`,
    props: [
      { name: "variant", type: '"primary" | "secondary"', defaultValue: '"primary"', description: "胶囊分段式（primary）或下划线式（secondary）" },
      { name: "orientation", type: '"horizontal" | "vertical"', defaultValue: '"horizontal"', description: "标签排列方向" },
      { name: "selectedKey", type: "TabsKey", defaultValue: "—", description: "受控选中标签 ID" },
      { name: "defaultSelectedKey", type: "TabsKey", defaultValue: "首个标签", description: "非受控默认选中 ID" },
      { name: "onSelectionChange", type: "(key: TabsKey) => void", defaultValue: "—", description: "切换标签回调" },
    ],
  },
  modal: {
    title: "Modal",
    importName: "Modal, Button",
    code: `import { useState } from "react";
import { Button, Modal } from "@next-design/react";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>打开弹窗</Button>
      <Modal isOpen={open} onOpenChange={setOpen}>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog>
              <Modal.Header>
                <Modal.Heading>新建发布任务</Modal.Heading>
                <Modal.CloseTrigger />
              </Modal.Header>
              <Modal.Body>表单内容区</Modal.Body>
              <Modal.Footer>
                <Button variant="tertiary" onClick={() => setOpen(false)}>取消</Button>
                <Button variant="primary" onClick={() => setOpen(false)}>确认</Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}`,
    props: [
      { name: "isOpen", type: "boolean", defaultValue: "—", description: "受控打开状态" },
      { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "—", description: "开关状态变化回调" },
      { name: "size", type: '"xs" | "sm" | "md" | "lg" | "cover" | "full"', defaultValue: '"md"', description: "弹窗宽度规格" },
      { name: "isDismissable", type: "boolean", defaultValue: "true", description: "点击遮罩是否可关闭" },
    ],
  },
  drawer: {
    title: "Drawer",
    importName: "Drawer, Button",
    code: `import { useState } from "react";
import { Button, Drawer } from "@next-design/react";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>查看详情</Button>
      <Drawer isOpen={open} onOpenChange={setOpen}>
        <Drawer.Backdrop>
          <Drawer.Content placement="right" size="md">
            <Drawer.Dialog>
              <Drawer.Header>
                <Drawer.Heading>节点遥测详情</Drawer.Heading>
                <Drawer.CloseTrigger />
              </Drawer.Header>
              <Drawer.Body>详情内容区</Drawer.Body>
              <Drawer.Footer>
                <Button variant="tertiary" onClick={() => setOpen(false)}>关闭</Button>
              </Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}`,
    props: [
      { name: "isOpen", type: "boolean", defaultValue: "—", description: "受控展开状态" },
      { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "—", description: "状态变化回调" },
      { name: "placement", type: '"right" | "left" | "top" | "bottom"', defaultValue: '"right"', description: "在 Drawer.Content 上设置滑出方向" },
      { name: "size", type: '"sm" | "md" | "lg" | "full"', defaultValue: '"md"', description: "在 Drawer.Content 上设置抽屉尺寸" },
    ],
  },
  "alert-dialog": {
    title: "AlertDialog",
    importName: "AlertDialog, Button",
    code: `import { useState } from "react";
import { AlertDialog, Button } from "@next-design/react";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="danger-light" onClick={() => setOpen(true)}>删除服务</Button>
      <AlertDialog isOpen={open} onOpenChange={setOpen}>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog>
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading>确认删除该服务？</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>删除后将无法恢复，请确认已下线流量。</AlertDialog.Body>
              <AlertDialog.Footer>
                <Button variant="tertiary" onClick={() => setOpen(false)}>取消</Button>
                <Button variant="danger" onClick={() => setOpen(false)}>确认删除</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </>
  );
}`,
    props: [
      { name: "isOpen", type: "boolean", defaultValue: "—", description: "受控打开状态" },
      { name: "onOpenChange", type: "(open: boolean) => void", defaultValue: "—", description: "状态变化回调" },
      { name: "status", type: '"default" | "accent" | "success" | "warning" | "danger"', defaultValue: '"danger"', description: "在 AlertDialog.Icon 上设置语义图标" },
    ],
  },
  tooltip: {
    title: "Tooltip",
    importName: "Tooltip, Button",
    code: `import { Button, Tooltip } from "@next-design/react";

export function Example() {
  return (
    <Tooltip delay={0} closeDelay={0}>
      <Tooltip.Trigger>
        <Button size="sm" variant="tertiary">悬停提示</Button>
      </Tooltip.Trigger>
      <Tooltip.Content placement="top" showArrow>
        操作说明文案
      </Tooltip.Content>
    </Tooltip>
  );
}`,
    props: [
      { name: "delay", type: "number", defaultValue: "300", description: "悬停显示延迟（ms）" },
      { name: "closeDelay", type: "number", defaultValue: "100", description: "移出隐藏延迟（ms）" },
      { name: "placement", type: '"top" | "bottom" | "left" | "right"', defaultValue: '"top"', description: "在 Tooltip.Content 上设置弹出位置" },
      { name: "showArrow", type: "boolean", defaultValue: "false", description: "在 Tooltip.Content 上显示指向箭头" },
    ],
  },
  card: {
    title: "Card",
    importName: "Card, Button",
    code: `import { Button, Card } from "@next-design/react";

export function Example() {
  return (
    <Card>
      <Card.Header>
        <Card.Title>基础信息</Card.Title>
      </Card.Header>
      <Card.Content>卡片主体内容</Card.Content>
      <Card.Footer style={{ justifyContent: "flex-end" }}>
        <Button size="sm" variant="primary">保存更改</Button>
      </Card.Footer>
    </Card>
  );
}`,
    props: [
      { name: "variant", type: '"default" | "secondary" | "tertiary" | "transparent"', defaultValue: '"default"', description: "卡片表面层级样式" },
      { name: "className", type: "string", defaultValue: "—", description: "自定义扩展样式类" },
    ],
  },
  alert: {
    title: "Alert",
    importName: "Alert",
    code: `import { Alert } from "@next-design/react";

export function Example() {
  return (
    <Alert status="warning">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>节点内存水位超过 85%</Alert.Title>
        <Alert.Description>已触发自动扩容评估，请关注高峰期负载。</Alert.Description>
      </Alert.Content>
    </Alert>
  );
}`,
    props: [
      { name: "status", type: '"default" | "accent" | "success" | "warning" | "danger"', defaultValue: '"default"', description: "告警语义状态（default 为白色容器底）" },
    ],
  },
  badge: {
    title: "Badge",
    importName: "Badge",
    code: `import { Badge } from "@next-design/react";

export function Example() {
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <Badge color="accent" variant="soft">企业旗舰版</Badge>
      <Badge color="success" variant="soft">运行中</Badge>
      <Badge color="danger" variant="primary">3</Badge>
    </div>
  );
}`,
    props: [
      { name: "color", type: '"default" | "accent" | "success" | "warning" | "danger"', defaultValue: '"default"', description: "语义色主题" },
      { name: "variant", type: '"primary" | "secondary" | "soft"', defaultValue: '"primary"', description: "实底 / 次级 / 浅底样式" },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "徽标尺寸" },
    ],
  },
  chip: {
    title: "Chip",
    importName: "Chip",
    code: `import { Chip } from "@next-design/react";

export function Example() {
  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <Chip size="sm" color="success" variant="soft">运行中</Chip>
      <Chip size="sm" color="warning" variant="soft">高负载</Chip>
      <Chip size="sm" variant="tertiary">滚动灰度</Chip>
    </div>
  );
}`,
    props: [
      { name: "color", type: '"default" | "accent" | "success" | "warning" | "danger"', defaultValue: '"default"', description: "语义色主题" },
      { name: "variant", type: '"primary" | "secondary" | "tertiary" | "soft"', defaultValue: '"secondary"', description: "视觉变体" },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "标签尺寸" },
    ],
  },
  checkbox: {
    title: "Checkbox",
    importName: "Checkbox, Label",
    code: `import { Checkbox, Label } from "@next-design/react";

export function Example() {
  return (
    <Checkbox defaultSelected>
      <Checkbox.Control>
        <Checkbox.Indicator />
      </Checkbox.Control>
      <Checkbox.Content>
        <Label>已阅读并同意发布规范</Label>
      </Checkbox.Content>
    </Checkbox>
  );
}`,
    props: [
      { name: "isSelected", type: "boolean", defaultValue: "—", description: "受控选中状态" },
      { name: "defaultSelected", type: "boolean", defaultValue: "false", description: "默认选中状态" },
      { name: "onChange", type: "(selected: boolean) => void", defaultValue: "—", description: "状态变化回调" },
      { name: "isIndeterminate", type: "boolean", defaultValue: "false", description: "半选状态" },
    ],
  },
  "radio-group": {
    title: "RadioGroup",
    importName: "RadioGroup, Radio, Label",
    code: `import { Label, Radio, RadioGroup } from "@next-design/react";

export function Example() {
  return (
    <RadioGroup defaultValue="canary" orientation="horizontal">
      <Radio value="canary">
        <Radio.Control><Radio.Indicator /></Radio.Control>
        <Radio.Content><Label>滚动灰度</Label></Radio.Content>
      </Radio>
      <Radio value="blue-green">
        <Radio.Control><Radio.Indicator /></Radio.Control>
        <Radio.Content><Label>蓝绿切流</Label></Radio.Content>
      </Radio>
    </RadioGroup>
  );
}`,
    props: [
      { name: "value", type: "string", defaultValue: "—", description: "受控选中值" },
      { name: "defaultValue", type: "string", defaultValue: "—", description: "默认选中值" },
      { name: "onChange", type: "(value: string) => void", defaultValue: "—", description: "选项变更回调" },
      { name: "orientation", type: '"vertical" | "horizontal"', defaultValue: '"vertical"', description: "单选组排列方向" },
    ],
  },
  switch: {
    title: "Switch",
    importName: "Switch",
    code: `import { useState } from "react";
import { Switch } from "@next-design/react";

export function Example() {
  const [enabled, setEnabled] = useState(true);
  return (
    <Switch isSelected={enabled} onValueChange={setEnabled}>
      <Switch.Control />
    </Switch>
  );
}`,
    props: [
      { name: "isSelected", type: "boolean", defaultValue: "—", description: "受控开关状态" },
      { name: "onValueChange", type: "(selected: boolean) => void", defaultValue: "—", description: "状态切换回调" },
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "开关尺寸" },
      { name: "isDisabled", type: "boolean", defaultValue: "false", description: "禁用开关" },
    ],
  },
  "date-picker": {
    title: "DatePicker",
    importName: "DatePicker, DateField, Calendar, Label",
    code: `import { Calendar, DateField, DatePicker, Label } from "@next-design/react";

export function Example() {
  return (
    <DatePicker>
      <Label>计划生效日期</Label>
      <DateField.Group fullWidth>
        <DateField.Input>
          {(segment) => <DateField.Segment segment={segment} />}
        </DateField.Input>
        <DatePicker.Trigger>
          <DatePicker.TriggerIndicator />
        </DatePicker.Trigger>
      </DateField.Group>
      <DatePicker.Popover>
        <Calendar />
      </DatePicker.Popover>
    </DatePicker>
  );
}`,
    props: [
      { name: "value", type: "CalendarDateValue | null", defaultValue: "—", description: "受控日期值（YYYY-MM-DD）" },
      { name: "onChange", type: "(value: CalendarDateValue | null) => void", defaultValue: "—", description: "日期选择回调" },
      { name: "isDisabled", type: "boolean", defaultValue: "false", description: "禁用选择" },
    ],
  },
  meter: {
    title: "Meter",
    importName: "Meter, Label",
    code: `import { Label, Meter } from "@next-design/react";

export function Example() {
  return (
    <Meter value={78} color="warning" valueLabel="780 GB / 1 TB">
      <Label>对象存储用量</Label>
      <Meter.Output />
      <Meter.Track />
    </Meter>
  );
}`,
    props: [
      { name: "value", type: "number", defaultValue: "0", description: "当前计量值（0-100）" },
      { name: "color", type: '"default" | "accent" | "success" | "warning" | "danger"', defaultValue: '"accent"', description: "进度条语义颜色" },
      { name: "valueLabel", type: "string", defaultValue: "百分比", description: "自定义右侧数值展示" },
    ],
  },
  "progress-bar": {
    title: "ProgressBar",
    importName: "ProgressBar, Label",
    code: `import { Label, ProgressBar } from "@next-design/react";

export function Example() {
  return (
    <ProgressBar value={64} color="accent">
      <Label>发布切流进度</Label>
      <ProgressBar.Output />
      <ProgressBar.Track />
    </ProgressBar>
  );
}`,
    props: [
      { name: "value", type: "number", defaultValue: "0", description: "进度数值（0-100）" },
      { name: "color", type: '"default" | "accent" | "success" | "warning" | "danger"', defaultValue: '"accent"', description: "进度条语义颜色" },
      { name: "isIndeterminate", type: "boolean", defaultValue: "false", description: "不确定加载动画" },
    ],
  },
  pagination: {
    title: "Pagination",
    importName: "Pagination",
    code: `import { useState } from "react";
import { Pagination } from "@next-design/react";

export function Example() {
  const [page, setPage] = useState(1);
  return (
    <Pagination size="sm">
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page <= 1} onClick={() => setPage((p) => p - 1)} />
        </Pagination.Item>
        {[1, 2, 3].map((p) => (
          <Pagination.Item key={p}>
            <Pagination.Link isActive={page === p} onClick={() => setPage(p)}>{p}</Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next isDisabled={page >= 3} onClick={() => setPage((p) => p + 1)} />
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}`,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "分页按钮尺寸" },
      { name: "variant", type: '"primary" | "secondary"', defaultValue: '"primary"', description: "分页样式变体" },
    ],
  },
  avatar: {
    title: "Avatar",
    importName: "Avatar",
    code: `import { Avatar } from "@next-design/react";

export function Example() {
  return (
    <Avatar size="md" color="accent" variant="soft">
      <Avatar.Fallback>LW</Avatar.Fallback>
    </Avatar>
  );
}`,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "头像尺寸" },
      { name: "color", type: '"default" | "accent" | "success" | "warning" | "danger"', defaultValue: '"default"', description: "占位背景语义色" },
      { name: "variant", type: '"primary" | "soft"', defaultValue: '"soft"', description: "实色或浅色背景" },
    ],
  },
  label: {
    title: "Label",
    importName: "Label",
    code: `import { Input, Label } from "@next-design/react";

export function Example() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <Label htmlFor="pipeline-name" isRequired>流水线名称</Label>
      <Input id="pipeline-name" placeholder="请输入..." />
    </div>
  );
}`,
    props: [
      { name: "isRequired", type: "boolean", defaultValue: "false", description: "自动追加 danger 语义红色必填星号 *" },
      { name: "isDisabled", type: "boolean", defaultValue: "false", description: "禁用态弱化文字颜色" },
      { name: "htmlFor", type: "string", defaultValue: "—", description: "关联的表单控件 ID" },
    ],
  },
};

function toPascalCase(id: string): string {
  return id
    .split("-")
    .map((part) => (part === "otp" ? "OTP" : part.charAt(0).toUpperCase() + part.slice(1)))
    .join("");
}

export function getComponentDevDoc(componentId: string): ComponentDevDoc {
  const found = COMPONENT_DEV_DOCS[componentId];
  if (found) return found;

  const pascal = toPascalCase(componentId);
  return {
    title: pascal,
    importName: pascal,
    code: `import { ${pascal} } from "@next-design/react";

export function Example() {
  return <${pascal} />;
}`,
    props: [
      { name: "className", type: "string", defaultValue: "—", description: "附加自定义 CSS 类名" },
      { name: "style", type: "CSSProperties", defaultValue: "—", description: "内联样式（请使用 tokens.css 语义变量）" },
      { name: "children", type: "ReactNode", defaultValue: "—", description: "组件子内容或组合式子插槽" },
    ],
  };
}
