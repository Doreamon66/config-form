import express from 'express';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, '..');
const DATA_DIR = join(ROOT, 'data');
const DATA_FILE = join(DATA_DIR, 'templates.json');
const EXAM_CONFIG_FILE = join(DATA_DIR, 'exam-config.json');
const DIST_DIR = join(ROOT, 'dist');
const PORT = process.env.PORT || 3080;

if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
if (!existsSync(DATA_FILE)) writeFileSync(DATA_FILE, '[]', 'utf-8');
if (!existsSync(EXAM_CONFIG_FILE)) writeFileSync(EXAM_CONFIG_FILE, '{}', 'utf-8');

function readTemplates() {
  try {
    return JSON.parse(readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

function writeTemplates(data) {
  writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

const app = express();
app.use(express.json({ limit: '10mb' }));

// ---------- REST API ----------

app.get('/api/templates', (_req, res) => {
  res.json(readTemplates());
});

app.get('/api/templates/:id', (req, res) => {
  const list = readTemplates();
  const tpl = list.find((t) => t.id === req.params.id);
  if (!tpl) return res.status(404).json({ error: 'not found' });
  res.json(tpl);
});

app.post('/api/templates', (req, res) => {
  const list = readTemplates();
  const body = req.body;
  if (Array.isArray(body)) {
    writeTemplates(body);
    return res.json(body);
  }
  body.createdAt = body.createdAt || Date.now();
  body.updatedAt = Date.now();
  list.push(body);
  writeTemplates(list);
  res.json(body);
});

app.put('/api/templates/:id', (req, res) => {
  const list = readTemplates();
  const idx = list.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  list[idx] = { ...list[idx], ...req.body, updatedAt: Date.now() };
  writeTemplates(list);
  res.json(list[idx]);
});

app.delete('/api/templates/:id', (req, res) => {
  let list = readTemplates();
  list = list.filter((t) => t.id !== req.params.id);
  writeTemplates(list);
  res.json({ ok: true });
});

// Batch save: replace entire list
app.put('/api/templates', (req, res) => {
  if (!Array.isArray(req.body)) return res.status(400).json({ error: 'expected array' });
  writeTemplates(req.body);
  res.json(req.body);
});

// ---------- Exam Config API ----------

app.get('/api/exam-config', (_req, res) => {
  try {
    const data = JSON.parse(readFileSync(EXAM_CONFIG_FILE, 'utf-8'));
    res.json(data);
  } catch {
    res.json({});
  }
});

app.put('/api/exam-config', (req, res) => {
  try {
    writeFileSync(EXAM_CONFIG_FILE, JSON.stringify(req.body, null, 2), 'utf-8');
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

// Save project: write template config back to defaultConfig.ts
app.post('/api/save-project', (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'missing code' });
  const target = join(ROOT, 'src', 'defaultConfig.ts');
  try {
    writeFileSync(target, code, 'utf-8');
    res.json({ ok: true, path: target });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

// ---------- Static files (production) ----------
if (existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*path}', (_req, res) => {
    res.sendFile(join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  if (existsSync(DIST_DIR)) {
    console.log(`Serving frontend from ${DIST_DIR}`);
  } else {
    console.log('No dist/ found — run "pnpm build" first, or use "pnpm dev" for development');
  }
});
