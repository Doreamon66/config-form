const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 3000;
const DIR = path.join(__dirname, 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
};

function openBrowser() {
  exec('start http://localhost:' + PORT);
}

function startServer() {
  const server = http.createServer((req, res) => {
    const url = req.url.split('?')[0];
    let filePath = path.join(DIR, url === '/' ? 'index.html' : url);

    if (!fs.existsSync(filePath)) {
      filePath = path.join(DIR, 'index.html');
    }

    const ext = path.extname(filePath);
    const contentType = MIME[ext] || 'application/octet-stream';

    try {
      const content = fs.readFileSync(filePath);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    } catch {
      res.writeHead(404);
      res.end('Not Found');
    }
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log('  端口 ' + PORT + ' 已被占用，服务可能已在运行');
      console.log('  正在打开浏览器...');
      openBrowser();
      setTimeout(() => process.exit(0), 1000);
    } else {
      console.error('  启动失败:', err.message);
      process.exit(1);
    }
  });

  server.listen(PORT, () => {
    console.log('========================================');
    console.log('  表单配置工具已启动');
    console.log('  地址: http://localhost:' + PORT);
    console.log('  关闭此窗口即可停止');
    console.log('========================================');
    openBrowser();
  });
}

if (!fs.existsSync(path.join(DIR, 'index.html'))) {
  console.log('  dist 目录不存在，请先运行 pnpm build');
  console.log('  按任意键退出...');
  process.stdin.resume();
  process.stdin.on('data', () => process.exit(0));
} else {
  startServer();
}
