export type FieldType =
  | 'input'
  | 'textarea'
  | 'number'
  | 'date'
  | 'dateRange'
  | 'select'
  | 'upload'
  | 'switch'
  | 'group';

export const FIELD_TYPE_OPTIONS: { value: FieldType; label: string; color: string }[] = [
  { value: 'input', label: '输入框', color: '#1677ff' },
  { value: 'textarea', label: '多行文本', color: '#13c2c2' },
  { value: 'number', label: '数字输入', color: '#fa8c16' },
  { value: 'date', label: '日期选择', color: '#52c41a' },
  { value: 'dateRange', label: '日期范围', color: '#2f54eb' },
  { value: 'select', label: '下拉选择', color: '#722ed1' },
  { value: 'upload', label: '文件上传', color: '#eb2f96' },
  { value: 'switch', label: '开关', color: '#597ef7' },
  { value: 'group', label: '动态分组', color: '#faad14' },
];

export function getFieldTypeMeta(type: FieldType) {
  return FIELD_TYPE_OPTIONS.find((o) => o.value === type)!;
}

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder?: string;
  hint?: string;
  selectOptions?: string[];
  defaultChecked?: boolean;
  children?: FormField[];
  maxItems?: number;
  labelOptions?: string[];
}

export interface FormSection {
  id: string;
  title: string;
  fields: FormField[];
}

export interface FormTemplate {
  id: string;
  name: string;
  sections: FormSection[];
  createdAt: number;
  updatedAt: number;
}

let _counter = 0;
export function uid() {
  return `f_${Date.now()}_${++_counter}`;
}
