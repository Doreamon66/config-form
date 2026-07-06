import type { FormTemplate, FormField, FormSection } from './types';

function escHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderFieldHtml(field: FormField, depth = 0): string {
  if (field.type === 'group') return renderGroupHtml(field, depth);

  const req = field.required ? '<span class="req">*</span>' : '';
  const hint = field.hint ? `<span class="hint">${escHtml(field.hint)}</span>` : '';
  const ph = field.placeholder ? escHtml(field.placeholder) : '';
  let input = '';

  switch (field.type) {
    case 'input':
      input = `<input type="text" placeholder="${ph}" class="f-input" />`;
      break;
    case 'textarea':
      input = `<textarea placeholder="${ph}" class="f-textarea" rows="3"></textarea>`;
      break;
    case 'number':
      input = `<input type="number" placeholder="${ph || '数字'}" class="f-input f-num" />`;
      break;
    case 'date':
      input = `<input type="date" class="f-input f-date" />`;
      break;
    case 'dateRange':
      input = `<input type="date" class="f-input f-date" /> <span class="range-sep">→</span> <input type="date" class="f-input f-date" />`;
      break;
    case 'select':
      input = `<select class="f-select"><option value="">请选择</option>${(field.selectOptions || []).filter(Boolean).map((o) => `<option value="${escHtml(o)}">${escHtml(o)}</option>`).join('')}</select>`;
      break;
    case 'upload':
      input = `<input type="text" placeholder="${ph || '图片链接'}" class="f-input" /> <input type="file" class="f-file" />`;
      break;
    case 'switch':
      input = `<label class="f-switch"><input type="checkbox" class="f-switch-input"${field.defaultChecked ? ' checked' : ''} /><span class="f-switch-track"></span></label>`;
      break;
  }

  return `<div class="field-row"><label class="field-label">${escHtml(field.label)}${req}：</label><div class="field-ctrl">${input}${hint}</div></div>`;
}

function serializeGroupChild(field: FormField): Record<string, unknown> {
  const base: Record<string, unknown> = {
    label: field.label,
    type: field.type,
    required: field.required,
    placeholder: field.placeholder || '',
    hint: field.hint || '',
    selectOptions: field.selectOptions || [],
    defaultChecked: field.defaultChecked ?? false,
  };
  if (field.type === 'group') {
    base.maxItems = field.maxItems ?? 5;
    base.labelOptions = field.labelOptions || [];
    base.children = (field.children || []).map(serializeGroupChild);
  }
  return base;
}

function renderGroupHtml(field: FormField, depth: number): string {
  const children = field.children || [];
  const childrenHtml = children.map((c) => renderFieldHtml(c, depth + 1)).join('\n');
  const maxItems = field.maxItems ?? 5;
  const groupId = `g_${Math.random().toString(36).slice(2, 8)}`;

  return `<div class="group-block" data-group-id="${groupId}" data-max="${maxItems}" data-tpl="${escHtml(JSON.stringify(children.map(serializeGroupChild)))}">
  <div class="group-header"><strong>${escHtml(field.label)}</strong> <span class="group-hint">（可添加，最多${maxItems}项）</span> <button type="button" class="btn-add" onclick="addGroupItem(this)">+ 添加</button></div>
  <div class="group-items"><div class="group-item"><div class="group-item-inner">${childrenHtml}</div><button type="button" class="btn-del" onclick="removeGroupItem(this)">删除</button></div></div>
</div>`;
}

function renderSectionHtml(section: FormSection, idx: number): string {
  const fieldsHtml = section.fields.map((f) => renderFieldHtml(f)).join('\n');
  return `<div class="section-card"><div class="section-header"><span class="section-num">${idx + 1}.</span> ${escHtml(section.title)}</div><div class="section-body">${fieldsHtml}</div></div>`;
}

export function generateFormHtml(template: FormTemplate): string {
  const sectionsHtml = template.sections.map((s, i) => renderSectionHtml(s, i)).join('\n');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escHtml(template.name)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#f5f5f5;color:#333;padding:20px}
.page{max-width:900px;margin:0 auto}
.page-title{font-size:20px;font-weight:700;color:#1677ff;margin-bottom:18px;padding:12px 16px;background:#fff;border-radius:8px;border:1px solid #e8e8e8;display:flex;align-items:center;justify-content:space-between}
.page-title .req-legend{font-size:13px;color:#ff4d4f;font-weight:400}
.section-card{background:#fff;border:1px solid #e0e0e0;border-radius:8px;padding:16px 20px;margin-bottom:16px}
.section-header{font-size:16px;font-weight:600;color:#333;padding-bottom:10px;margin-bottom:14px;border-bottom:1px solid #f0f0f0}
.section-num{font-weight:700}
.field-row{display:flex;align-items:flex-start;gap:8px;padding:8px 0;flex-wrap:wrap}
.field-label{min-width:130px;font-weight:500;padding-top:4px;flex-shrink:0}
.field-ctrl{display:flex;align-items:center;gap:8px;flex:1;flex-wrap:wrap}
.req{color:#ff4d4f;margin-left:2px}
.hint{font-size:12px;color:#999}
.f-input{border:1px solid #d9d9d9;border-radius:4px;padding:4px 8px;font-size:14px;outline:none;transition:border-color .2s}
.f-input:focus{border-color:#1677ff}
.f-textarea{border:1px solid #d9d9d9;border-radius:4px;padding:6px 8px;font-size:14px;width:100%;max-width:400px;outline:none;resize:vertical}
.f-textarea:focus{border-color:#1677ff}
.f-num{width:100px}
.f-date{width:160px}
.f-select{border:1px solid #d9d9d9;border-radius:4px;padding:4px 8px;font-size:14px;min-width:160px;outline:none}
.f-select:focus{border-color:#1677ff}
.f-file{font-size:13px}
.f-switch{position:relative;display:inline-flex;align-items:center;width:44px;height:24px;flex-shrink:0;cursor:pointer}
.f-switch-input{position:absolute;opacity:0;width:0;height:0}
.f-switch-track{position:absolute;inset:0;background:#e4e4e4;border-radius:12px;transition:background .2s}
.f-switch-track::after{content:'';position:absolute;top:2px;left:2px;width:20px;height:20px;background:#fff;border-radius:50%;box-shadow:0 1px 3px rgba(0,0,0,.12);transition:transform .2s}
.f-switch-input:checked+.f-switch-track{background:#1677ff}
.f-switch-input:checked+.f-switch-track::after{transform:translateX(20px)}
.range-sep{color:#999;margin:0 4px}
.group-block{border:1px dashed #c0c0c0;border-radius:6px;padding:12px 14px;margin:8px 0;background:#fafbfc}
.group-header{display:flex;align-items:center;gap:8px;margin-bottom:10px;font-size:14px}
.group-hint{font-size:12px;color:#999}
.group-item{padding:8px 10px;margin-bottom:6px;border:1px solid #f0f0f0;border-radius:4px;background:#fff;position:relative}
.group-item-inner{padding-right:60px}
.btn-add{background:#1677ff;color:#fff;border:none;border-radius:4px;padding:3px 10px;font-size:12px;cursor:pointer}
.btn-add:hover{background:#4096ff}
.btn-del{position:absolute;top:8px;right:8px;background:none;border:1px solid #ff4d4f;color:#ff4d4f;border-radius:4px;padding:2px 8px;font-size:12px;cursor:pointer}
.btn-del:hover{background:#ff4d4f;color:#fff}
.toolbar{text-align:center;margin:20px 0}
.toolbar button{background:#1677ff;color:#fff;border:none;border-radius:6px;padding:8px 24px;font-size:15px;cursor:pointer;margin:0 6px}
.toolbar button:hover{background:#4096ff}
@media print{.btn-add,.btn-del,.toolbar,.no-print{display:none!important}.page{padding:0}.section-card{break-inside:avoid}}
</style>
</head>
<body>
<div class="page">
  <div class="page-title"><span>▼ ${escHtml(template.name)}</span><span class="req-legend">* 必填</span></div>
  ${sectionsHtml}
  <div class="toolbar no-print">
    <button onclick="window.print()">打印表单</button>
  </div>
</div>
<script>
function addGroupItem(btn){
  var block=btn.closest('.group-block');
  var items=block.querySelector('.group-items');
  var max=parseInt(block.dataset.max)||5;
  if(items.children.length>=max){alert('最多添加'+max+'项');return}
  var first=items.querySelector('.group-item');
  var clone=first.cloneNode(true);
  clone.querySelectorAll('input,textarea,select').forEach(function(el){el.value=''});
  clone.querySelectorAll('input[type="checkbox"]').forEach(function(el){el.checked=false});
  items.appendChild(clone);
}
function removeGroupItem(btn){
  var item=btn.closest('.group-item');
  var items=item.parentElement;
  if(items.children.length<=1){alert('至少保留一项');return}
  item.remove();
}
</script>
</body>
</html>`;
}
