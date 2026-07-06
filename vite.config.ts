import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function fileProtocolPlugin(): Plugin {
  return {
    name: 'file-protocol-fix',
    enforce: 'post',
    apply: 'build',
    transformIndexHtml(html: string) {
      // 1. 提取 script 标签
      const scriptMatch = html.match(/<script[^>]*src="[^"]*"[^>]*><\/script>/);
      if (!scriptMatch) return html;

      const scriptTag = scriptMatch[0];
      let result = html.replace(scriptTag, '');

      // 2. 去掉 type="module" 和 crossorigin
      let fixedTag = scriptTag
        .replace(/ type="module"/, '')
        .replace(/ crossorigin/, '');

      // 3. 将 script 放到 </body> 前面
      result = result.replace('</body>', `${fixedTag}\n</body>`);
      return result;
    },
  };
}

export default defineConfig({
  plugins: [react(), fileProtocolPlugin()],
  base: './',
  server: {
    proxy: {
      '/api': 'http://localhost:3080',
    },
  },
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash][extname]',
        inlineDynamicImports: true,
      },
    },
  },
});
