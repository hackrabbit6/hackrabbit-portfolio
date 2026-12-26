import { getCollection } from 'astro:content'

export type ProjectStatus = 'live' | 'oss' | 'case' | 'wip'

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: '在线可用',
  oss: '开源可跑',
  case: '脱敏案例',
  wip: '迭代中',
}

export type ProjectItem = {
  slug?: string
  label: string
  title: string
  pagerTitle?: string
  text: string
  cat: 'work' | 'personal'
  status: ProjectStatus
  order: number
  frame: [number, number, number]
  cover?: string
  demoUrl?: string
  caseUrl?: string
  repo?: string
  stack?: string[]
}

const BUILTIN_PROJECTS: ProjectItem[] = [
  {
    slug: 'h5-game-sdk',
    label: 'SDK · PAYMENT · HYBRID',
    title: 'H5 游戏发行 SDK 与充值体系',
    text: '把多款游戏重复的账号、支付、实名、防沉迷收敛成一条接入链路。',
    cat: 'work',
    status: 'case',
    order: 10,
    frame: [20, 50, 340],
    cover: '/covers/h5-game-sdk.webp',
    caseUrl: '/work/h5-game-sdk/',
  },
  {
    slug: 'game-hub',
    label: 'HUB · POSTMESSAGE',
    title: 'H5 游戏中心容器',
    text: '用一套 postMessage 协议挂载多款游戏，账号、实名、防沉迷、礼包与客服由容器统一提供。',
    cat: 'work',
    status: 'case',
    order: 20,
    frame: [15, 69, 390],
    caseUrl: '/work/game-hub/',
  },
  {
    slug: 'ad-buying',
    label: 'ADMIN · WORKFLOW',
    title: '广告买量系统',
    text: '投放系统最怕误操作和状态不一致。把复杂流程拆成可确认、可回显、可追踪的界面。',
    cat: 'work',
    status: 'case',
    order: 30,
    frame: [72, 30, 320],
    caseUrl: '/work/ad-buying/',
  },
  {
    slug: 'supply-chain',
    label: 'DATA GRID · PERFORMANCE',
    title: '供应链数据管理平台',
    text: '网页版电子表格：动态表格、公式计算、报表与渲染性能优化。',
    cat: 'work',
    status: 'case',
    order: 40,
    frame: [0, 66, 290],
    caseUrl: '/work/supply-chain/',
  },
  {
    slug: 'neon-composer',
    label: 'AI · AUDIO',
    title: 'AI 音乐生成工具',
    pagerTitle: 'Neon Composer：AI 生成流水线，提示词进、成品出',
    text: '提示词 → 歌词 → 音乐 → 封面，作品可保存回放。',
    cat: 'personal',
    status: 'oss',
    order: 50,
    frame: [88, 60, 300],
    cover: '/covers/ai-music.webp',
    caseUrl: '/work/neon-composer/',
    repo: 'https://github.com/hackrabbit6/music',
  },
  {
    slug: 'digital-loved-one',
    label: 'AI · RAG',
    title: '数字亲人 / 家庭记忆 AI',
    pagerTitle: '数字亲人：会说「我不知道」的记忆 AI',
    text: 'Go + React 记忆对话原型，证据不足时会说「不知道」。',
    cat: 'personal',
    status: 'oss',
    order: 60,
    frame: [99, 62, 430],
    cover: '/covers/digital-loved-one.webp',
    caseUrl: '/work/digital-loved-one/',
    repo: 'https://github.com/hackrabbit6/digital-loved-one',
  },
  {
    slug: 'shiguang',
    label: 'MINI-APP · MONOREPO',
    title: '食光',
    pagerTitle: '食光：一套业务逻辑，小程序和网页同时跑',
    text: '排一周吃什么的小程序 + 网页双端工具，业务逻辑只写一份。',
    cat: 'personal',
    status: 'oss',
    order: 70,
    frame: [9, 70, 450],
    caseUrl: '/work/shiguang/',
    repo: 'https://github.com/hackrabbit6/shiguang',
  },
  {
    label: 'AI · FULLSTACK',
    title: 'AI Workbench',
    text: 'Bun + Elysia + React 的 RAG 工作台：导入链接或文章、向量检索、引用笔记对话。',
    cat: 'personal',
    status: 'oss',
    order: 80,
    frame: [53, 39, 280],
    repo: 'https://github.com/hackrabbit6/ai-workbench',
  },
  {
    label: 'AI · AGENT',
    title: 'Hermes Agent Lab',
    text: '把 prompt 链、路由、工具调用、记忆、规划、RAG 拆成可运行的小例子。',
    cat: 'personal',
    status: 'oss',
    order: 90,
    frame: [94, 31, 350],
    repo: 'https://github.com/hackrabbit6/hermes',
  },
  {
    label: 'ADMIN · API',
    title: 'Lumen Admin + API',
    text: 'Next.js 中后台模板搭配 Go / Gin / Postgres 接口，面向 CRM 与运营后台。',
    cat: 'personal',
    status: 'oss',
    order: 100,
    frame: [46, 66, 300],
    repo: 'https://github.com/hackrabbit6/lumen',
  },
  {
    slug: 'today-todo',
    label: 'DESKTOP · MULTI',
    title: '今日待办',
    pagerTitle: '今日待办：一份代码，六个平台',
    text: 'Tauri 多端 Todo，一套代码跑到 Web / macOS / Windows / Linux / Android / iOS。',
    cat: 'personal',
    status: 'oss',
    order: 110,
    frame: [3, 23, 300],
    caseUrl: '/work/today-todo/',
    repo: 'https://github.com/hackrabbit6/today-todo',
  },
  {
    label: 'MINI-APP · STORE',
    title: '电商小程序',
    text: 'uni-app + Vue3 多端商城（H5 / 微信小程序 / App），含独立运营后台。',
    cat: 'personal',
    status: 'oss',
    order: 120,
    frame: [54, 14, 230],
    repo: 'https://github.com/hackrabbit6/dianshang-demo',
  },
  {
    label: 'LOCAL TOOL · CLI',
    title: 'onchain-research',
    text: '本地优先的 EVM/BSC 研究 CLI：持有人聚类、集中度与钱包追踪。',
    cat: 'personal',
    status: 'oss',
    order: 130,
    frame: [96, 90, 330],
    cover: '/covers/onchain-research.webp',
    repo: 'https://github.com/hackrabbit6/onchain-research',
  },
]

export async function getAllProjects(): Promise<ProjectItem[]> {
  const mdEntries = await getCollection('projects')
  const fromMd: ProjectItem[] = mdEntries.map((entry) => ({
    slug: entry.id,
    label: entry.data.label,
    title: entry.data.title,
    text: entry.data.text,
    cat: entry.data.cat,
    status: entry.data.status,
    order: entry.data.order,
    frame: entry.data.frame,
    cover: entry.data.cover,
    demoUrl: entry.data.demoUrl,
    caseUrl: `/work/${entry.id}/`,
    repo: entry.data.repo,
    stack: entry.data.stack,
  }))

  const seen = new Set(fromMd.map((p) => p.slug))
  const merged = [
    ...BUILTIN_PROJECTS.filter((p) => !p.slug || !seen.has(p.slug)),
    ...fromMd,
  ]
  return merged.sort((a, b) => a.order - b.order)
}
