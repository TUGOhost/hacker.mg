# hacker.mg — MG193_7

纯静态的个人品牌/作品集站点，基于 Vite + React + TypeScript，适配 GitHub Pages 一键部署。包含传记时间线、作品与研究、媒体/演讲、Markdown 文章、联系方式（含 PGP）以及法律声明。

## 快速开始
- 环境：Node 18+（推荐 20），npm。
- 安装依赖：`npm install`
- 本地开发：`npm run dev`（默认 5173 端口）
- 构建产物：`npm run build`
- 本地预览构建：`npm run preview`
- 代码检查：`npm run lint`

## 主要内容位置
- 英雄文案与按钮：`src/sections/Hero.tsx`
- 统计、时间线、作品、媒体、联系信息、PGP：`src/data/content.ts`
- Markdown 文章示例：`content/posts/*.md`（支持前置 `title/date/tags/summary`，正文用 Markdown）
- 样式与主题：`src/styles/index.css`、`src/styles/theme.css`
- SEO/OpenGraph：`index.html`（meta、favicon、og-image）
- Vite 基础配置与 GitHub Pages base 路径：`vite.config.ts`

## GitHub Pages 部署
1) 仓库 Settings → Pages，将 Source 设为 **GitHub Actions**。  
2) 默认分支 `main` push 即触发 `.github/workflows/deploy.yml`：  
   - `npm ci` 安装  
   - `npm run build`，自动设置 `BASE_PATH="/<repo>/"`  
   - 上传 `dist` 并部署到 Pages 环境  
3) 首次运行完成后，Pages URL 会显示在 Actions 日志与环境中。

### 如果仓库名不是 `hacker.mg`
- 已在 workflow 中使用 `/${{ github.event.repository.name }}/` 作为 `BASE_PATH`，无需修改即可适配不同仓库名。
- 本地构建想对齐 Pages，可手动设置：`BASE_PATH="/你的仓库名/" npm run build`。
- 如需固定 base，可在 `vite.config.ts` 将 `base` 改为具体路径。

### 路由策略
- 本站无前端路由，仅锚点滚动；提供 `public/404.html` 友好回退，适配 GitHub Pages。

## 自定义指南
- 修改主人公资料：编辑 `src/data/content.ts` 与 `src/sections/Hero.tsx`、`src/sections/Contact.tsx` 中的文案/邮箱/链接。
- 新增文章：在 `content/posts` 新建 `.md` 文件，按示例写 frontmatter + 正文；构建时自动收集并渲染。
- 调整视觉：更新 `src/styles/index.css` 与 `src/styles/theme.css`，或替换 `public/og-image.svg`、`public/favicon.svg`。

## 可访问性与性能
- 默认启用暗色主题，支持主题切换；ARIA 标签与键盘可用的导航/对话框。
- 图片懒加载与轻量动画，适合 Lighthouse 评分；robots/sitemap/OG meta 已内置。
