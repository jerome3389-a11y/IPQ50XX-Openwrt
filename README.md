# ZWRT 宣传页

NSS 硬件加速的 OpenWrt，覆盖小米 CR880X（M79A / M81）与 JDCloud AX1800（RE-SS-01 / RE-CS-02）。线上站：https://zwrt.us.ci

## 结构

- `index.html` — Vite 入口
- `src/style.css` — 样式
- `src/main.js` — 主脚本（语言/主题切换、入场淡入、按板本跳最新 release）
- `index.html` 头部的小段内联脚本保留原样（防语言闪烁，必须首帧执行）
- `public/_headers` — Cloudflare Pages 缓存策略（哈希资源长期缓存，HTML 重新验证）
- `vite.config.js` — 构建到 `dist`，esbuild 压缩，资源带内容哈希

## 本地

```bash
npm install
npm run dev      # 开发
npm run build    # 输出 dist/
npm run preview  # 本地预览 dist
```

## 部署

Cloudflare Pages，接本仓库 main 分支自动部署。构建命令 `npm run build`，输出目录 `dist`。

过渡期（Pages 构建设置改成 `npm run build` + `dist` 之前）：Pages 直接部署仓库根目录，入口 `index.html` 引用 `/src/style.css` 和 `/src/main.js`，页面仍可正常访问。

## 性能基线（2026-12-10，实测）

- 单文件版：69,965 字节，gzip 17,577
- Vite dist：HTML 22,493（gzip 6,563）、CSS 12,080（gzip 3,128）、JS 25,711（gzip 9,759）
- 首访总 gzip 约 19.5KB（比单文件多约 1.8KB），重复访问只拉 6.6KB HTML
- CSS gzip 3.1KB（预算 30KB），JS gzip 9.8KB（预算 20KB）
- 图片 0 张，外部脚本 0 个，滚动监听器 0 个
- 动画只用 transform / opacity；顶栏滚动态用 CSS scroll-driven animation（无 JS）

固件：https://github.com/jerome3389-a11y/cr880x-ipq5000-nss

非官方项目，与小米、OpenWrt 无隶属关系。
