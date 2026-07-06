import { useRef, useState, useCallback, useEffect } from 'react';
import { Button, message, ConfigProvider, Dropdown, Switch, Input, Popconfirm } from 'antd';
import {
  CameraOutlined,
  EyeOutlined,
  EditOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
  SyncOutlined,
  SaveOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import zhCN from 'antd/lib/locale/zh_CN';
import html2canvas from 'html2canvas';
import type { FormSection, FormTemplate } from './types';
import { uid } from './types';
import { useTemplateStore } from './store';
import TemplateList from './components/TemplateList';
import SectionCard from './components/SectionCard';
import { generateFormHtml } from './exportHtml';
import './App.css';

function App() {
  const store = useTemplateStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [autoEditSectionId, setAutoEditSectionId] = useState<string | null>(null);
  const [autoEditTemplateName, setAutoEditTemplateName] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const templateNameRef = useRef<any>(null);

  const currentTemplate = editingId
    ? store.templates.find((t) => t.id === editingId) ?? null
    : null;

  const updateCurrentSections = useCallback(
    (sections: FormSection[]) => {
      if (!editingId) return;
      store.updateTemplate(editingId, { sections });
    },
    [editingId, store],
  );

  const updateCurrentName = useCallback(
    (name: string) => {
      if (!editingId) return;
      store.updateTemplate(editingId, { name });
    },
    [editingId, store],
  );

  const updateSection = useCallback(
    (idx: number, section: FormSection) => {
      if (!currentTemplate) return;
      const next = currentTemplate.sections.map((s, i) => (i === idx ? section : s));
      updateCurrentSections(next);
    },
    [currentTemplate, updateCurrentSections],
  );

  const deleteSection = useCallback(
    (idx: number) => {
      if (!currentTemplate) return;
      updateCurrentSections(currentTemplate.sections.filter((_, i) => i !== idx));
    },
    [currentTemplate, updateCurrentSections],
  );

  const moveSection = useCallback(
    (idx: number, dir: -1 | 1) => {
      if (!currentTemplate) return;
      const sections = [...currentTemplate.sections];
      const target = idx + dir;
      if (target < 0 || target >= sections.length) return;
      [sections[idx], sections[target]] = [sections[target], sections[idx]];
      updateCurrentSections(sections);
    },
    [currentTemplate, updateCurrentSections],
  );

  const moveFieldToSection = useCallback(
    (fromIdx: number, fieldId: string, toIdx: number) => {
      if (!currentTemplate || fromIdx === toIdx) return;
      const sections = currentTemplate.sections.map((s) => ({
        ...s,
        fields: [...s.fields],
      }));
      const fromFields = sections[fromIdx].fields;
      const fieldIndex = fromFields.findIndex((f) => f.id === fieldId);
      if (fieldIndex === -1) return;
      const [field] = fromFields.splice(fieldIndex, 1);
      sections[toIdx].fields.push(field);
      updateCurrentSections(sections);
      message.success(`已移动到「${sections[toIdx].title}」`);
    },
    [currentTemplate, updateCurrentSections],
  );

  const moveAllFieldsToSection = useCallback(
    (fromIdx: number, toIdx: number) => {
      if (!currentTemplate || fromIdx === toIdx) return;
      const sections = currentTemplate.sections.map((s) => ({
        ...s,
        fields: [...s.fields],
      }));
      const moving = sections[fromIdx].fields;
      if (!moving.length) return;
      sections[fromIdx].fields = [];
      sections[toIdx].fields.push(...moving);
      updateCurrentSections(sections);
      message.success(`已将 ${moving.length} 个字段移动到「${sections[toIdx].title}」`);
    },
    [currentTemplate, updateCurrentSections],
  );

  const addSection = useCallback(() => {
    if (!currentTemplate) return;
    const sectionId = uid();
    updateCurrentSections([
      ...currentTemplate.sections,
      { id: sectionId, title: '新区块', fields: [] },
    ]);
    setAutoEditSectionId(sectionId);
  }, [currentTemplate, updateCurrentSections]);

  const [lastSaved, setLastSaved] = useState<string>('');
  useEffect(() => {
    if (!autoEditTemplateName || !editMode) return;
    requestAnimationFrame(() => {
      const native = templateNameRef.current?.input ?? templateNameRef.current;
      native?.focus();
      native?.select();
      setAutoEditTemplateName(false);
    });
  }, [autoEditTemplateName, editMode, editingId]);
  useEffect(() => {
    if (currentTemplate) {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      setLastSaved(`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`);
    }
  }, [currentTemplate]);

  const handleExport = useCallback(async () => {
    if (!formRef.current) return;
    setExporting(true);
    const wasEditMode = editMode;
    setEditMode(false);
    await new Promise((r) => setTimeout(r, 200));

    try {
      const canvas = await html2canvas(formRef.current, {
        backgroundColor: '#f5f5f5',
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement('a');
      link.download = `${currentTemplate?.name || '表单'}_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      message.success('图片已导出');
    } catch {
      message.error('导出失败，请重试');
    } finally {
      if (wasEditMode) setEditMode(true);
      setExporting(false);
    }
  }, [editMode, currentTemplate]);

  const handleExportJson = useCallback(() => {
    if (!currentTemplate) return;
    const blob = new Blob([JSON.stringify(currentTemplate, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.download = `${currentTemplate.name}.json`;
    link.href = URL.createObjectURL(blob);
    link.click();
    message.success('JSON 已导出');
  }, [currentTemplate]);

  const handleExportHtml = useCallback(() => {
    if (!currentTemplate) return;
    const html = generateFormHtml(currentTemplate);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const link = document.createElement('a');
    link.download = `${currentTemplate.name}.html`;
    link.href = URL.createObjectURL(blob);
    link.click();
    message.success('HTML 已导出');
  }, [currentTemplate]);

  const handleResetCache = useCallback(() => {
    if (!editingId) return;
    store.resetTemplate(editingId);
    message.success('已从项目预设恢复，缓存已更新');
  }, [editingId, store]);

  const generateTsCode = useCallback((tpl: FormTemplate) => {
    const indent = '  ';
    const renderField = (f: typeof tpl.sections[0]['fields'][0], dep: number): string => {
      const pad = indent.repeat(dep);
      const props: string[] = [
        `id: id()`,
        `label: '${f.label}'`,
        `type: '${f.type}'`,
        `required: ${f.required}`,
      ];
      if (f.placeholder) props.push(`placeholder: '${f.placeholder}'`);
      if (f.hint) props.push(`hint: '${f.hint}'`);
      if (f.selectOptions?.length) props.push(`selectOptions: [${f.selectOptions.map((o) => `'${o}'`).join(', ')}]`);
      if (f.labelOptions?.length) props.push(`labelOptions: [${f.labelOptions.map((o) => `'${o}'`).join(', ')}]`);
      if (f.defaultChecked != null) props.push(`defaultChecked: ${f.defaultChecked}`);
      if (f.maxItems != null) props.push(`maxItems: ${f.maxItems}`);
      if (f.children?.length) {
        props.push(`children: [\n${f.children.map((c) => renderField(c, dep + 2)).join(',\n')},\n${pad}${indent}]`);
      }
      return `${pad}${indent}{ ${props.join(', ')} }`;
    };
    return tpl.sections.map((s) => {
      const fieldsCode = s.fields.map((f) => renderField(f, 2)).join(',\n');
      return `  {\n    id: id(),\n    title: '${s.title}',\n    fields: [\n${fieldsCode},\n    ],\n  }`;
    }).join(',\n');
  }, []);

  const handleSaveProject = useCallback(async () => {
    if (!currentTemplate) return;
    const allTemplates = store.templates;
    const imports = `import type { FormTemplate, FormSection } from './types';\n\nlet _id = 0;\nconst id = () => \`preset_\${++_id}\`;\n\n`;
    const sections = allTemplates.map((tpl, i) => {
      const varName = `template${i + 1}Sections`;
      const code = generateTsCode(tpl);
      return `/* ===================== 模板${i + 1}：${tpl.name} ===================== */\nconst ${varName}: FormSection[] = [\n${code},\n];\n`;
    }).join('\n');
    const presetList = allTemplates.map((tpl, i) => {
      return `  {\n    id: '${tpl.id}',\n    name: '${tpl.name}',\n    sections: template${i + 1}Sections,\n    createdAt: Date.now(),\n    updatedAt: Date.now(),\n  }`;
    }).join(',\n');
    const footer = `\n/* ===================== 预设模板列表 ===================== */\nexport const presetTemplates: FormTemplate[] = [\n${presetList},\n];\n\nexport function createEmptyTemplate(): FormTemplate {\n  return {\n    id: \`tpl_\${Date.now()}\`,\n    name: '新表单',\n    sections: [],\n    createdAt: Date.now(),\n    updatedAt: Date.now(),\n  };\n}\n\nexport function clonePresetTemplate(presetId: string): FormTemplate {\n  const preset = presetTemplates.find((p) => p.id === presetId);\n  if (!preset) return createEmptyTemplate();\n  return {\n    ...JSON.parse(JSON.stringify(preset)),\n    id: \`tpl_\${Date.now()}\`,\n    name: \`\${preset.name}\`,\n    createdAt: Date.now(),\n    updatedAt: Date.now(),\n  };\n}\n`;

    const fullCode = imports + sections + footer;

    try {
      const res = await fetch('/api/save-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: fullCode }),
      });
      const data = await res.json();
      if (data.ok) {
        message.success('已保存到项目 defaultConfig.ts');
      } else {
        throw new Error(data.error);
      }
    } catch {
      const blob = new Blob([fullCode], { type: 'text/plain;charset=utf-8' });
      const link = document.createElement('a');
      link.download = `defaultConfig.ts`;
      link.href = URL.createObjectURL(blob);
      link.click();
      message.info('后端不可用，已下载文件，请手动替换 src/defaultConfig.ts');
    }
  }, [currentTemplate, store.templates, generateTsCode]);

  const handleAddTemplate = useCallback(
    (tpl: FormTemplate) => {
      store.addTemplate(tpl);
      setEditingId(tpl.id);
      if (tpl.name === '新表单') setAutoEditTemplateName(true);
    },
    [store],
  );

  /* ========== 列表页 ========== */
  if (!editingId || !currentTemplate) {
    return (
      <ConfigProvider locale={zhCN}>
        {!store.loaded ? (
          <div style={{ textAlign: 'center', padding: 80, color: '#999' }}>加载中...</div>
        ) : (
          <TemplateList
            templates={store.templates}
            onEdit={setEditingId}
            onAdd={handleAddTemplate}
            onDuplicate={store.duplicateTemplate}
            onDelete={store.deleteTemplate}
          />
        )}
      </ConfigProvider>
    );
  }

  /* ========== 编辑器页 ========== */
  const exportMenuItems = [
    { key: 'png', label: '导出为图片', icon: <CameraOutlined />, onClick: handleExport },
    { key: 'html', label: '导出为 HTML（可填写）', icon: <FileTextOutlined />, onClick: handleExportHtml },
    { key: 'json', label: '导出 JSON', onClick: handleExportJson },
  ];

  return (
    <ConfigProvider locale={zhCN}>
      <div className="config-page">
        {/* 顶部工具栏 */}
        <div className="toolbar">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => setEditingId(null)}
          >
            返回列表
          </Button>
          <span className="toolbar-divider" />
          {editMode ? (
            <Input
              ref={templateNameRef}
              className="template-name-input"
              value={currentTemplate.name}
              onChange={(e) => updateCurrentName(e.target.value)}
              bordered={false}
              style={{ width: 240, fontWeight: 600, fontSize: 16 }}
            />
          ) : (
            <span style={{ fontWeight: 600, fontSize: 16 }}>{currentTemplate.name}</span>
          )}
          <span className="toolbar-spacer" />
          {lastSaved && (
            <span className="auto-save-tip">已自动暂存 {lastSaved}</span>
          )}
          <Popconfirm title="将从项目预设恢复此表单，当前修改会丢失，确定？" onConfirm={handleResetCache} okText="确定" cancelText="取消">
            <Button icon={<SyncOutlined />}>更新缓存</Button>
          </Popconfirm>
          <Button icon={<SaveOutlined />} onClick={handleSaveProject}>保存项目</Button>
          <Switch
            checkedChildren={<><EditOutlined /> 编辑</>}
            unCheckedChildren={<><EyeOutlined /> 预览</>}
            checked={editMode}
            onChange={setEditMode}
          />
          <Dropdown menu={{ items: exportMenuItems }} trigger={['click']}>
            <Button type="primary" icon={<CameraOutlined />} loading={exporting}>
              导出
            </Button>
          </Dropdown>
        </div>

        {/* 表单内容区 */}
        <div ref={formRef}>
          <div className="page-header">
            <h1>▼ {currentTemplate.name}</h1>
            <span className="required-tag">必填</span>
          </div>

          {currentTemplate.sections.map((sec, idx) => (
            <SectionCard
              key={sec.id}
              section={sec}
              index={idx}
              editMode={editMode}
              onUpdate={(s) => updateSection(idx, s)}
              onDelete={() => deleteSection(idx)}
              onMoveUp={() => moveSection(idx, -1)}
              onMoveDown={() => moveSection(idx, 1)}
              isFirst={idx === 0}
              isLast={idx === currentTemplate.sections.length - 1}
              autoEditTitle={sec.id === autoEditSectionId}
              onTitleAutoEditEnd={() => setAutoEditSectionId(null)}
              allSections={currentTemplate.sections.map((s, i) => ({ index: i, title: s.title }))}
              onMoveFieldToSection={(fieldId, toIdx) => moveFieldToSection(idx, fieldId, toIdx)}
              onMoveAllFieldsToSection={(toIdx) => moveAllFieldsToSection(idx, toIdx)}
            />
          ))}

          {editMode && (
            <div className="add-section-bar">
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                size="large"
                block
                onClick={addSection}
              >
                添加新区块
              </Button>
            </div>
          )}
        </div>
      </div>
    </ConfigProvider>
  );
}

export default App;
