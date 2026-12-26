# hackrabbit portfolio

个人求职作品集：[hackrabbit.cc.cd](https://hackrabbit.cc.cd)。重点展示业务前端交付、H5 游戏发行 SDK 与支付链路、AI 应用实践和脱敏项目案例。

## 当前定位

- 4–5 年前端开发经验
- 中后台系统、复杂表单、接口联调和上线交付
- H5 游戏发行 SDK、支付链路、Hybrid 通信和多端适配
- AI 音乐生成、数字亲人等 AI 应用原型
- Bun / Node.js / Go 的轻量全栈补位能力

## 技术架构

- Astro 7 纯静态输出（零前端框架运行时，无 React / GSAP / Three.js）
- 关键样式全量内联（0 CSS 阻塞往返）+ 链接悬停预取（hover prefetch）
- 暮色工作室插画首屏（`DuskScene` + 原生 Canvas 2D 环境/角色微动效 + WebAudio 按需环境音，`prefers-reduced-motion` 与离屏自动降级）
- 暖纸独立介绍页与可打印 A4 简历（`/about/`，纯 HTML/CSS/JS 零依赖）
- Netlify 静态部署与不可变资源缓存头

## 页面

- `/`：暮色工作室插画首屏（含身份片头）+ 纸面档案首页
- `/about/`：暖纸风格个人介绍页（含可打印 A4 简历 `/about/resume.html` 与合作 FAQ）
- `/tools/`：免费实用在线小工具（含 `/tools/chargeable-weight/` 计费重量计算器）
- `/work/`：项目档案索引（支持按「全部 / 在线可用 / 工作项目 / 个人项目」筛选、关键词搜索与生命周期状态标签）
- `/writing/`：公众号长文列表
- `/now/`：近况，最近在想的方向（只放在看的东西）
- `/services/`：合作服务与报价
- `/sitemap.xml`、`/robots.txt`：构建时生成。sitemap 自动汇总 `src/pages` 路由、`src/content/projects/*.md` 与 `/about/`，每页 `lastmod` 取关联本地源文件最晚提交日期
- `/resume.pdf`：简历 PDF

## 30 秒上架新项目

在 `src/content/projects/` 下新建一个 `<slug>.md`（可参考 `chargeable-weight.md`），提交构建后会自动生成 `/work/<slug>/` 详情页、进入 `/work/` 筛选列表、上下篇翻页和 `sitemap.xml`：

```md
---
title: 项目名称
label: AI · TOOL · LIVE
text: 一句话说清这个项目解决什么问题。
cat: personal          # work | personal
status: live           # live(在线可用) | oss(开源可跑) | case(脱敏案例) | wip(迭代中)
order: 48              # 越小越靠前
demoUrl: https://...   # 可选：在线体验地址
repo: https://...      # 可选：GitHub 仓库
cover: /covers/xxx.webp # 可选：真实项目截图（不填则自动用暮色插画取景）
stack:
  - TypeScript
  - Astro
date: "2026-12"
---

## 做了什么
正文直接写 Markdown 即可。
```

## 本地开发

项目使用 Bun 锁文件：

```bash
bun install
bun run dev
```

## 验证

```bash
bun run lint
bun run build
```

## 部署

站点部署在 Netlify，配置见 `netlify.toml`：

- Build command：`bunx astro build`
- Publish directory：`dist`
- 自定义域名：`hackrabbit.cc.cd`

`hackrabbit.cc.cd` 的权威 DNS 在 `dnshe.org`，CNAME 指向 Netlify。

工作项目只展示脱敏后的背景、职责、技术判断和结果，不公开公司代码、客户信息或未经授权的业务数据。
