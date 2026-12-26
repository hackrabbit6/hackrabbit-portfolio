# hackrabbit

个人主页：[hackrabbit.cc.cd](https://hackrabbit.cc.cd)。目前专注于独立站与出海工具站，后续也准备做自媒体内容。这里只展示我正在做什么、做过的独立项目，以及平时喜欢玩什么和看什么（不用于求职）。

## 技术架构

- Astro 7 纯静态输出（零前端框架运行时，无 React / GSAP / Three.js）
- 关键样式全量内联（0 CSS 阻塞往返）+ 链接悬停预取（hover prefetch）
- 暮色工作室插画首屏（`DuskScene` + 原生 Canvas 2D 环境/角色微动效 + WebAudio 按需环境音，`prefers-reduced-motion` 与离屏自动降级）
- 暖纸独立个人风格页（`/about/`，纯 HTML/CSS/JS 零依赖）
- Netlify 静态部署与不可变资源缓存头

## 页面

- `/`：100% 全屏零滚动的暮色工作室交互画布（7 个发光白色光点分别对应：正在做什么、最近在玩、做过的项目、最近在看、黑兔实验室、关于我与联系、可拖拽 3D 模型）
- `/about/`：暖纸风格个人介绍页
- `/work/`：独立项目档案（按方向筛选、关键词搜索与状态标签）
- `/writing/`：黑兔实验室内容列表
- `/now/`：近况页（正在推进的方向、平时在玩与在看、还在想的问题）
- `/sitemap.xml`、`/robots.txt`：构建时自动生成

## 30 秒更新内容与上架新项目

- **更新「正在做什么 / 平时玩什么 / 看什么」**：直接改 [`src/lib/profile.ts`](src/lib/profile.ts)，首页与 `/now/` 自动同步。
- **上架新的独立站 / 出海工具站 / 项目**：在 `src/content/projects/` 下新建 `<slug>.md`，构建后自动生成 `/work/<slug>/` 详情页、进入 `/work/` 筛选列表、上下篇翻页和 `sitemap.xml`：

```md
---
title: 项目名称
label: INDIE SITE · GLOBAL TOOL
text: 一句话说清这个项目解决什么问题。
cat: site              # site(独立站/出海) | product(独立产品) | ai(AI 实验) | tool(工具)
status: live           # live(已上线) | building(推进中) | oss(开源) | archive(早期实验)
order: 10              # 越小越靠前
demoUrl: https://...   # 可选：线上地址
repo: https://...      # 可选：GitHub 仓库
cover: /covers/xxx.webp # 可选：真实截图
stack:
  - TypeScript
  - Astro
date: "2026-12"
---

## 为什么做这个
正文直接写 Markdown 即可。
```

## 本地开发与验证

```bash
bun install
bun run dev
bun run lint
bun run build
```
