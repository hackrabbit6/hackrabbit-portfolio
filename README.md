# hackrabbit portfolio

个人求职作品集：[hackrabbit.cc.cd](https://hackrabbit.cc.cd)。重点展示业务前端交付、H5 游戏发行 SDK 与支付链路、AI 应用实践和脱敏项目案例。

## 当前定位

- 4–5 年前端开发经验
- 中后台系统、复杂表单、接口联调和上线交付
- H5 游戏发行 SDK、支付链路、Hybrid 通信和多端适配
- AI 音乐生成、数字亲人等 AI 应用原型
- Bun / Node.js / Go 的轻量全栈补位能力

## 技术架构

- Astro 7 负责静态页面、路由和 SEO
- React 19 islands 承载需要交互的首页区块
- GSAP ScrollTrigger 负责首页卡片与时间线入场动画
- 暮色工作室插画首屏（`DuskScene` + 原生 Canvas 2D 环境/角色微动效 + WebAudio 按需环境音，`prefers-reduced-motion` 与离屏自动降级）
- 暖纸独立介绍页与可打印 A4 简历（`/about/`，纯 HTML/CSS/JS 零依赖）
- Netlify 静态部署

## 页面

- `/`：暮色工作室插画首屏 + 纸面档案首页
- `/about/`：暖纸风格个人介绍页（含可打印 A4 简历 `/about/resume.html`）
- `/work/`：项目案例索引（含 8 篇项目案例页）
- `/writing/`：公众号长文列表
- `/now/`：近况，最近在想的方向（只放在看的东西）
- `/services/`：合作服务与报价
- `/sitemap.xml`、`/robots.txt`：构建时生成。sitemap 自动汇总 `src/pages` 路由与 `/about/`，每页 `lastmod` 取关联本地源文件最晚提交日期
- `/resume.pdf`：简历 PDF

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
曾评估过迁到 Cloudflare Pages，最终没有迁 —— 原因与教训见
`docs/adr/0005-cloudflare-pages-not-adopted.md`（那次「国内访问不了」的判断是误判）。

工作项目只展示脱敏后的背景、职责、技术判断和结果，不公开公司代码、客户信息或未经授权的业务数据。
