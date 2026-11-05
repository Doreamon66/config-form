import { useCallback, useState } from 'react';
import {
  Button,
  Tag,
  Dropdown,
  Input,
  InputNumber,
  DatePicker,
  Select,
  Popconfirm,
  Popover,
  Switch,
  Space,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  UploadOutlined,
  SettingOutlined,
  PictureOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ExportOutlined,
} from '@ant-design/icons';
import type { FormSection, FormField, FieldType } from '../types';
import { FIELD_TYPE_OPTIONS, getFieldTypeMeta, uid } from '../types';
import EditableText from './EditableText';

const { TextArea } = Input;
const { RangePicker } = DatePicker;

interface SectionCardProps {
  section: FormSection;
  index: number;
  editMode: boolean;
  onUpdate: (section: FormSection) => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
  autoEditTitle?: boolean;
  onTitleAutoEditEnd?: () => void;
  allSections?: { index: number; title: string }[];
  onMoveFieldToSection?: (fieldId: string, toSectionIndex: number) => void;
  onMoveAllFieldsToSection?: (toSectionIndex: number) => void;
}

function buildMoveSectionMenuItems(
  sectionIndex: number,
  allSections: { index: number; title: string }[],
  onMove: (toSectionIndex: number) => void,
) {
  return allSections
    .filter((s) => s.index !== sectionIndex)
    .map((s) => ({
      key: String(s.index),
      label: `${s.index + 1}. ${s.title}`,
      onClick: () => onMove(s.index),
    }));
}

function createField(type: FieldType): FormField {
  const meta = getFieldTypeMeta(type);
  const base: FormField = {
    id: uid(),
    label: `新${meta.label}`,
    type,
    required: false,
  };
  if (type === 'select') base.selectOptions = ['选项1', '选项2'];
  if (type === 'switch') base.defaultChecked = false;
  if (type === 'group') {
    base.children = [{ id: uid(), label: '子项1', type: 'input', required: false }];
    base.maxItems = 5;
  }
  return base;
}

/* ---- 可交互开关 ---- */
function SwitchControl({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label className="field-switch">
      <input
        type="checkbox"
        className="field-switch-input"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="field-switch-track" aria-hidden />
    </label>
  );
}

function SwitchPreview({ field }: { field: FormField }) {
  const [checked, setChecked] = useState(field.defaultChecked ?? false);
  return <SwitchControl checked={checked} onChange={setChecked} />;
}

function parseMultilineOptions(text: string): string[] {
  return text.split('\n').map((s) => s.trim()).filter(Boolean);
}

function SelectPreview({ field }: { field: FormField }) {
  const [value, setValue] = useState<string | undefined>(undefined);
  const options = (field.selectOptions || []).filter(Boolean).map((o) => ({ label: o, value: o }));

  return (
    <Select
      size="small"
      style={{ minWidth: 160 }}
      placeholder={options.length ? '请选择' : '请先在设置中配置选项'}
      value={value}
      onChange={setValue}
      allowClear
      options={options}
      getPopupContainer={() => document.body}
      dropdownMatchSelectWidth={false}
    />
  );
}

/* ---- 字段预览组件 ---- */
function FieldPreview({ field }: { field: FormField }) {
  switch (field.type) {
    case 'input':
      return <Input placeholder={field.placeholder || ''} disabled size="small" style={{ width: 200 }} />;
    case 'textarea':
      return <TextArea placeholder={field.placeholder || ''} disabled rows={2} style={{ width: 280 }} />;
    case 'number':
      return <InputNumber placeholder="数字" disabled size="small" style={{ width: 100 }} />;
    case 'date':
      return <DatePicker disabled size="small" style={{ width: 160 }} />;
    case 'dateRange':
      return <RangePicker disabled size="small" style={{ width: 260 }} />;
    case 'select':
      return <SelectPreview field={field} />;
    case 'upload':
      return (
        <Space size={8}>
          <Input
            prefix={<PictureOutlined />}
            placeholder={field.placeholder || '图片链接'}
            disabled
            size="small"
            style={{ width: 160 }}
          />
          <Button disabled size="small" icon={<UploadOutlined />}>
            上传
          </Button>
        </Space>
      );
    case 'switch':
      return <SwitchPreview key={String(field.defaultChecked)} field={field} />;
    default:
      return null;
  }
}

/* ---- 字段属性编辑弹窗 ---- */
function FieldSettingsContent({
  field,
  onUpdate,
}: {
  field: FormField;
  onUpdate: (patch: Partial<FormField>) => void;
}) {
  return (
    <div style={{ width: 280 }}>
      <div style={{ marginBottom: 10 }}>
        <label style={{ fontSize: 12, color: '#888' }}>字段类型</label>
        <Select
          size="small"
          value={field.type}
          onChange={(t) => {
            const patch: Partial<FormField> = { type: t };
            if (t === 'select' && !field.selectOptions?.length)
              patch.selectOptions = ['选项1', '选项2'];
            if (t === 'switch') patch.defaultChecked = field.defaultChecked ?? false;
            if (t === 'group' && !field.children?.length)
              patch.children = [{ id: uid(), label: '子项1', type: 'input', required: false }];
            onUpdate(patch);
          }}
          options={FIELD_TYPE_OPTIONS.map((o) => ({ label: o.label, value: o.value }))}
          style={{ width: '100%', marginTop: 4 }}
          getPopupContainer={() => document.body}
        />
      </div>
      <div style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
        <label style={{ fontSize: 12, color: '#888' }}>必填</label>
        <Switch size="small" checked={field.required} onChange={(v) => onUpdate({ required: v })} />
      </div>
      {field.type === 'switch' && (
        <div style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          <label style={{ fontSize: 12, color: '#888' }}>默认开启</label>
          <Switch
            size="small"
            checked={field.defaultChecked ?? false}
            onChange={(v) => onUpdate({ defaultChecked: v })}
          />
        </div>
      )}
      {field.type !== 'group' && field.type !== 'switch' && (
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 12, color: '#888' }}>占位文字</label>
          <Input
            size="small"
            value={field.placeholder || ''}
            onChange={(e) => onUpdate({ placeholder: e.target.value })}
            style={{ marginTop: 4 }}
          />
        </div>
      )}
      <div style={{ marginBottom: 10 }}>
        <label style={{ fontSize: 12, color: '#888' }}>提示文字</label>
        <Input
          size="small"
          value={field.hint || ''}
          onChange={(e) => onUpdate({ hint: e.target.value })}
          style={{ marginTop: 4 }}
        />
      </div>
      {field.type === 'select' && (
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 12, color: '#888' }}>选项（每行一个）</label>
          <TextArea
            size="small"
            rows={3}
            value={(field.selectOptions || []).join('\n')}
            onChange={(e) => onUpdate({ selectOptions: e.target.value.split('\n') })}
            onBlur={(e) => onUpdate({ selectOptions: parseMultilineOptions(e.target.value) })}
            onKeyDown={(e) => e.stopPropagation()}
            style={{ marginTop: 4 }}
          />
        </div>
      )}
      {field.type === 'group' && (
        <>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 12, color: '#888' }}>最大数量</label>
            <InputNumber
              size="small"
              min={1}
              max={99}
              value={field.maxItems ?? 5}
              onChange={(v) => onUpdate({ maxItems: v ?? 5 })}
              style={{ width: '100%', marginTop: 4 }}
            />
          </div>
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 12, color: '#888' }}>名称预设选项（每行一个，留空则手动输入）</label>
            <TextArea
              size="small"
              rows={3}
              value={(field.labelOptions || []).join('\n')}
              onChange={(e) => onUpdate({ labelOptions: e.target.value.split('\n') })}
              onBlur={(e) => {
                const opts = parseMultilineOptions(e.target.value);
                onUpdate({ labelOptions: opts.length ? opts : undefined });
              }}
              onKeyDown={(e) => e.stopPropagation()}
              style={{ marginTop: 4 }}
              placeholder="如：&#10;累计签到奖励&#10;连续签到奖励&#10;特定日期奖励"
            />
          </div>
        </>
      )}
    </div>
  );
}

/* ---- 单个字段行 ---- */
function FieldRow({
  field,
  editMode,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  autoEditLabel,
  onLabelAutoEditEnd,
  moveSectionMenuItems,
}: {
  field: FormField;
  editMode: boolean;
  onUpdate: (patch: Partial<FormField>) => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
  autoEditLabel?: boolean;
  onLabelAutoEditEnd?: () => void;
  moveSectionMenuItems?: { key: string; label: string; onClick: () => void }[];
}) {
  const meta = getFieldTypeMeta(field.type);

  if (field.type === 'group') {
    return (
      <GroupFieldRow
        field={field}
        editMode={editMode}
        onUpdate={onUpdate}
        onDelete={onDelete}
        onMoveUp={onMoveUp}
        onMoveDown={onMoveDown}
        isFirst={isFirst}
        isLast={isLast}
        autoEditLabel={autoEditLabel}
        onLabelAutoEditEnd={onLabelAutoEditEnd}
        moveSectionMenuItems={moveSectionMenuItems}
      />
    );
  }

  return (
    <div className={`field-row ${editMode ? 'field-row-editable' : ''}`}>
      <div className="field-row-left">
        {editMode && (
          <Tag color={meta.color} style={{ fontSize: 11, marginRight: 6 }}>
            {meta.label}
          </Tag>
        )}
        <EditableText
          value={field.label}
          onChange={(v) => onUpdate({ label: v })}
          editable={editMode}
          className="field-label"
          autoEdit={autoEditLabel}
          onAutoEditEnd={onLabelAutoEditEnd}
        />
        {field.required && <span className="required-star">*</span>}
        <span className="label-colon">：</span>
      </div>
      <div className="field-row-middle">
        <FieldPreview field={field} />
        {field.hint && <span className="field-hint">{field.hint}</span>}
      </div>
      {editMode && (
        <div className="field-row-actions">
          <Button size="small" type="text" icon={<ArrowUpOutlined />} disabled={isFirst} onClick={onMoveUp} />
          <Button size="small" type="text" icon={<ArrowDownOutlined />} disabled={isLast} onClick={onMoveDown} />
          {moveSectionMenuItems && moveSectionMenuItems.length > 0 && (
            <Dropdown menu={{ items: moveSectionMenuItems }} trigger={['click']}>
              <Button size="small" type="text" icon={<ExportOutlined />} title="移动到其他区块" />
            </Dropdown>
          )}
          <Popover
            trigger="click"
            title="字段设置"
            content={<FieldSettingsContent field={field} onUpdate={onUpdate} />}
          >
            <Button size="small" type="text" icon={<SettingOutlined />} />
          </Popover>
          <Popconfirm title="确定删除该字段？" onConfirm={onDelete} okText="删除" cancelText="取消">
            <Button size="small" type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      )}
    </div>
  );
}

/* ---- 分组字段 ---- */
function GroupFieldRow({
  field,
  editMode,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  autoEditLabel,
  onLabelAutoEditEnd,
  moveSectionMenuItems,
}: {
  field: FormField;
  editMode: boolean;
  onUpdate: (patch: Partial<FormField>) => void;
  onDelete: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
  autoEditLabel?: boolean;
  onLabelAutoEditEnd?: () => void;
  moveSectionMenuItems?: { key: string; label: string; onClick: () => void }[];
}) {
  const meta = getFieldTypeMeta('group');
  const children = field.children || [];
  const [autoEditChildId, setAutoEditChildId] = useState<string | null>(null);

  const updateChild = (childId: string, patch: Partial<FormField>) => {
    onUpdate({
      children: children.map((c) => (c.id === childId ? { ...c, ...patch } : c)),
    });
  };

  const deleteChild = (childId: string) => {
    onUpdate({ children: children.filter((c) => c.id !== childId) });
  };

  const moveChild = (idx: number, dir: -1 | 1) => {
    const next = [...children];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    onUpdate({ children: next });
  };

  const addChild = (type: FieldType) => {
    const child = createField(type);
    onUpdate({ children: [...children, child] });
    setAutoEditChildId(child.id);
  };

  const addMenuItems = FIELD_TYPE_OPTIONS.map((o) => ({
    key: o.value,
    label: (
      <span>
        <Tag color={o.color} style={{ fontSize: 11 }}>{o.label}</Tag>
      </span>
    ),
    onClick: () => addChild(o.value),
  }));

  return (
    <div className={`group-field ${editMode ? 'group-field-editable' : ''}`}>
      <div className="group-field-header">
        <div className="field-row-left">
          {editMode && (
            <Tag color={meta.color} style={{ fontSize: 11, marginRight: 6 }}>
              {meta.label}
            </Tag>
          )}
          {field.labelOptions?.length ? (
            <Select
              size="small"
              value={field.label}
              onChange={(v) => onUpdate({ label: v })}
              options={field.labelOptions.map((o) => ({ label: o, value: o }))}
              style={{ minWidth: 140 }}
              popupMatchSelectWidth={false}
              getPopupContainer={() => document.body}
            />
          ) : (
            <EditableText
              value={field.label}
              onChange={(v) => onUpdate({ label: v })}
              editable={editMode}
              className="field-label"
              autoEdit={autoEditLabel}
              onAutoEditEnd={onLabelAutoEditEnd}
            />
          )}
          <span className="add-circle-indicator">+</span>
          <span className="group-max-hint">最多{field.maxItems ?? 5}项</span>
        </div>
        {editMode && (
          <div className="field-row-actions">
            <Button size="small" type="text" icon={<ArrowUpOutlined />} disabled={isFirst} onClick={onMoveUp} />
            <Button size="small" type="text" icon={<ArrowDownOutlined />} disabled={isLast} onClick={onMoveDown} />
            {moveSectionMenuItems && moveSectionMenuItems.length > 0 && (
              <Dropdown menu={{ items: moveSectionMenuItems }} trigger={['click']}>
                <Button size="small" type="text" icon={<ExportOutlined />} title="移动到其他区块" />
              </Dropdown>
            )}
            <Popover
              trigger="click"
              title="分组设置"
              content={<FieldSettingsContent field={field} onUpdate={onUpdate} />}
            >
              <Button size="small" type="text" icon={<SettingOutlined />} />
            </Popover>
            <Popconfirm title="确定删除该分组？" onConfirm={onDelete} okText="删除" cancelText="取消">
              <Button size="small" type="text" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </div>
        )}
      </div>
      <div className="group-children">
        {children.map((child, idx) => (
          <FieldRow
            key={child.id}
            field={child}
            editMode={editMode}
            onUpdate={(patch) => updateChild(child.id, patch)}
            onDelete={() => deleteChild(child.id)}
            onMoveUp={() => moveChild(idx, -1)}
            onMoveDown={() => moveChild(idx, 1)}
            isFirst={idx === 0}
            isLast={idx === children.length - 1}
            autoEditLabel={child.id === autoEditChildId}
            onLabelAutoEditEnd={() => setAutoEditChildId(null)}
          />
        ))}
        {editMode && (
          <Dropdown menu={{ items: addMenuItems }} trigger={['click']}>
            <Button type="dashed" size="small" icon={<PlusOutlined />} block>
              添加子项
            </Button>
          </Dropdown>
        )}
      </div>
    </div>
  );
}

/* ---- 区块卡片 ---- */
export default function SectionCard({
  section,
  index,
  editMode,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  autoEditTitle,
  onTitleAutoEditEnd,
  allSections = [],
  onMoveFieldToSection,
  onMoveAllFieldsToSection,
}: SectionCardProps) {
  const [autoEditFieldId, setAutoEditFieldId] = useState<string | null>(null);

  const getFieldMoveMenuItems = (fieldId: string) =>
    onMoveFieldToSection
      ? buildMoveSectionMenuItems(index, allSections, (toIndex) => onMoveFieldToSection(fieldId, toIndex))
      : [];

  const moveAllMenuItems = onMoveAllFieldsToSection
    ? buildMoveSectionMenuItems(index, allSections, onMoveAllFieldsToSection).map((item) => ({
        ...item,
        label: `全部移动到：${item.label}`,
      }))
    : [];
  const updateField = useCallback(
    (fieldId: string, patch: Partial<FormField>) => {
      onUpdate({
        ...section,
        fields: section.fields.map((f) => (f.id === fieldId ? { ...f, ...patch } : f)),
      });
    },
    [section, onUpdate],
  );

  const deleteField = useCallback(
    (fieldId: string) => {
      onUpdate({ ...section, fields: section.fields.filter((f) => f.id !== fieldId) });
    },
    [section, onUpdate],
  );

  const moveField = useCallback(
    (idx: number, dir: -1 | 1) => {
      const fields = [...section.fields];
      const target = idx + dir;
      if (target < 0 || target >= fields.length) return;
      [fields[idx], fields[target]] = [fields[target], fields[idx]];
      onUpdate({ ...section, fields });
    },
    [section, onUpdate],
  );

  const addField = useCallback(
    (type: FieldType) => {
      const field = createField(type);
      onUpdate({ ...section, fields: [...section.fields, field] });
      setAutoEditFieldId(field.id);
    },
    [section, onUpdate],
  );

  const addMenuItems = FIELD_TYPE_OPTIONS.map((o) => ({
    key: o.value,
    label: (
      <span>
        <Tag color={o.color} style={{ fontSize: 11 }}>{o.label}</Tag>
      </span>
    ),
    onClick: () => addField(o.value),
  }));

  return (
    <div className="section-card">
      <div className="section-header">
        <div className="section-title-row">
          <span className="section-number">{index + 1}.</span>
          <EditableText
            value={section.title}
            onChange={(v) => onUpdate({ ...section, title: v })}
            editable={editMode}
            className="section-title-text"
            fontSize={16}
            autoEdit={autoEditTitle}
            onAutoEditEnd={onTitleAutoEditEnd}
          />
        </div>
        {editMode && (
          <div className="section-header-actions">
            {section.fields.length > 0 && moveAllMenuItems.length > 0 && (
              <Dropdown menu={{ items: moveAllMenuItems }} trigger={['click']}>
                <Button size="small" type="text" icon={<ExportOutlined />}>
                  移动全部
                </Button>
              </Dropdown>
            )}
            <Button size="small" type="text" icon={<ArrowUpOutlined />} disabled={isFirst} onClick={onMoveUp} />
            <Button size="small" type="text" icon={<ArrowDownOutlined />} disabled={isLast} onClick={onMoveDown} />
            <Popconfirm title="确定删除整个区块？" onConfirm={onDelete} okText="删除" cancelText="取消">
              <Button size="small" type="text" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </div>
        )}
      </div>

      <div className="section-fields">
        {section.fields.filter(Boolean).map((field, idx, arr) => (
          <FieldRow
            key={field.id}
            field={field}
            editMode={editMode}
            onUpdate={(patch) => updateField(field.id, patch)}
            onDelete={() => deleteField(field.id)}
            onMoveUp={() => moveField(idx, -1)}
            onMoveDown={() => moveField(idx, 1)}
            isFirst={idx === 0}
            isLast={idx === arr.length - 1}
            autoEditLabel={field.id === autoEditFieldId}
            onLabelAutoEditEnd={() => setAutoEditFieldId(null)}
            moveSectionMenuItems={getFieldMoveMenuItems(field.id)}
          />
        ))}
      </div>

      {editMode && (
        <div className="section-add-field">
          <Dropdown menu={{ items: addMenuItems }} trigger={['click']}>
            <Button type="dashed" icon={<PlusOutlined />} block>
              添加表单项
            </Button>
          </Dropdown>
        </div>
      )}
    </div>
  );
}
