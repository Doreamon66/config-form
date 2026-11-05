import { Button, Card, Dropdown, Empty, Popconfirm, Tag } from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  CopyOutlined,
  DeleteOutlined,
  FileTextOutlined,
  AppstoreAddOutlined,
  LinkOutlined,
} from '@ant-design/icons';
import type { FormTemplate } from '../types';
import { presetTemplates, createEmptyTemplate, clonePresetTemplate } from '../defaultConfig';

interface TemplateListProps {
  templates: FormTemplate[];
  onEdit: (id: string) => void;
  onAdd: (tpl: FormTemplate) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

function formatTime(ts: number) {
  const d = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function countFields(tpl: FormTemplate): number {
  let count = 0;
  const walk = (fields: FormTemplate['sections'][0]['fields']) => {
    for (const f of fields) {
      if (!f) continue;
      count++;
      if (f.children) walk(f.children);
    }
  };
  tpl.sections.forEach((s) => walk(s.fields));
  return count;
}

export default function TemplateList({
  templates,
  onEdit,
  onAdd,
  onDuplicate,
  onDelete,
}: TemplateListProps) {
  const newMenuItems = [
    {
      key: 'empty',
      icon: <FileTextOutlined />,
      label: '空白表单',
      onClick: () => onAdd(createEmptyTemplate()),
    },
    { type: 'divider' as const },
    ...presetTemplates.map((p) => ({
      key: p.id,
      icon: <AppstoreAddOutlined />,
      label: `从模板：${p.name}`,
      onClick: () => onAdd(clonePresetTemplate(p.id)),
    })),
  ];

  return (
    <div className="template-list-page">
      <div className="template-list-header">
        <h1>表单模板管理</h1>
        <Dropdown menu={{ items: newMenuItems }} trigger={['click']}>
          <Button type="primary" icon={<PlusOutlined />} size="large">
            新建表单
          </Button>
        </Dropdown>
      </div>

      {templates.length === 0 ? (
        <Empty description="暂无表单模板，点击上方按钮创建" style={{ marginTop: 80 }} />
      ) : (
        <div className="template-grid">
          {templates.map((tpl) => (
            <Card
              key={tpl.id}
              className="template-card"
              hoverable
              onClick={() => onEdit(tpl.id)}
            >
              <div className="template-card-body">
                <div className="template-card-title">{tpl.name}</div>
                <div className="template-card-meta">
                  <Tag color="blue">{tpl.sections.length} 个区块</Tag>
                  <Tag color="green">{countFields(tpl)} 个字段</Tag>
                </div>
                <div className="template-card-time">
                  最近编辑：{formatTime(tpl.updatedAt)}
                </div>
              </div>
              <div className="template-card-actions" onClick={(e) => e.stopPropagation()}>
                <Button
                  size="small"
                  type="text"
                  icon={<EditOutlined />}
                  onClick={() => onEdit(tpl.id)}
                >
                  编辑
                </Button>
                <Button
                  size="small"
                  type="text"
                  icon={<CopyOutlined />}
                  onClick={() => onDuplicate(tpl.id)}
                >
                  复制
                </Button>
                <Popconfirm
                  title="确定删除该表单模板？"
                  onConfirm={() => onDelete(tpl.id)}
                  okText="删除"
                  cancelText="取消"
                >
                  <Button size="small" type="text" danger icon={<DeleteOutlined />}>
                    删除
                  </Button>
                </Popconfirm>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div style={{ marginTop: 32, padding: '0 16px' }}>
        <h3 style={{ fontSize: 14, color: '#666', marginBottom: 12 }}>独立配置页面</h3>
        <Card
          hoverable
          className="template-card"
          style={{ maxWidth: 320 }}
          onClick={() => { window.location.hash = '/exam-config'; }}
        >
          <div className="template-card-body">
            <div className="template-card-title">
              <LinkOutlined style={{ marginRight: 6, color: '#3370ff' }} />
              备考专区配置项-4.2
            </div>
            <div className="template-card-meta">
              <Tag color="purple">独立页面</Tag>
            </div>
            <div className="template-card-time" style={{ color: '#86909c' }}>
              点击进入配置页面
            </div>
          </div>
        </Card>
      </div>

      <div className="storage-tip">
        数据自动保存在浏览器 localStorage 中，刷新页面不会丢失
      </div>
    </div>
  );
}
