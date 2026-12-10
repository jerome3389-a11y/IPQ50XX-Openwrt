import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 现代浏览器即可（页面只用原生 API，无需转译旧语法）
    target: 'es2020',
    // esbuild 压缩（Vite 默认），不引入额外压缩器
    minify: 'esbuild',
    // 资源带内容哈希文件名，便于长期缓存（见 public/_headers）
    assetsInlineLimit: 0,
  },
})
