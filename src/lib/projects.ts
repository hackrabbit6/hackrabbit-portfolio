import { getCollection } from 'astro:content'

export type ProjectCategory = 'site' | 'product' | 'ai' | 'tool'
export type ProjectStatus = 'live' | 'building' | 'oss' | 'archive'

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  site: '独立站 / 出海',
  product: '独立产品',
  ai: 'AI 实验',
  tool: '工具与脚手架',
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: '已上线',
  building: '推进中',
  oss: '开源',
  archive: '早期实验',
}

export type ProjectItem = {
  slug?: string
  label: string
  title: string
  pagerTitle?: string
  text: string
  cat: ProjectCategory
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
    slug: 'shiguang',
    label: 'MINI-APP · MONOREPO',
    title: '食光',
    pagerTitle: '食光：一套业务逻辑，小程序和网页同时跑',
    text: '帮一家人排一周吃什么、买什么的小程序 + 网页双端工具，核心逻辑只写一份。',
    cat: 'product',
    status: 'oss',
    order: 30,
    frame: [9, 70, 450],
    cover: '/covers/shiguang.webp',
    caseUrl: '/work/shiguang/',
    repo: 'https://github.com/hackrabbit6/shiguang',
  },
  {
    slug: 'neon-composer',
    label: 'AI · AUDIO',
    title: 'Neon Composer · AI 音乐',
    pagerTitle: 'Neon Composer：AI 生成流水线，提示词进、成品出',
    text: '从一句想法到歌词、音乐和封面，作品落库、可搜索回放的个人音乐玩具。',
    cat: 'ai',
    status: 'oss',
    order: 40,
    frame: [88, 60, 300],
    cover: '/covers/ai-music.webp',
    caseUrl: '/work/neon-composer/',
    repo: 'https://github.com/hackrabbit6/music',
  },
  {
    slug: 'digital-loved-one',
    label: 'AI · RAG',
    title: '数字亲人 · 家庭记忆 AI',
    pagerTitle: '数字亲人：会说「我不知道」的记忆 AI',
    text: 'Go + React 家庭记忆对话实验，在代码层约束：没有依据时直接说「不知道」。',
    cat: 'ai',
    status: 'oss',
    order: 50,
    frame: [99, 62, 430],
    cover: '/covers/digital-loved-one.webp',
    caseUrl: '/work/digital-loved-one/',
    repo: 'https://github.com/hackrabbit6/digital-loved-one',
  },
  {
    slug: 'today-todo',
    label: 'DESKTOP · MULTI',
    title: '今日待办',
    pagerTitle: '今日待办：一份代码，六个平台',
    text: 'Tauri 多端 Todo，一份代码跑在 Web / macOS / Windows / Linux / Android / iOS。',
    cat: 'product',
    status: 'oss',
    order: 60,
    frame: [3, 23, 300],
    caseUrl: '/work/today-todo/',
    repo: 'https://github.com/hackrabbit6/today-todo',
  },
  {
    label: 'AI · FULLSTACK',
    title: 'AI Workbench',
    text: 'Bun + Elysia + React 搭的个人 RAG 工作台：导入链接或文章、向量检索、引用笔记对话。',
    cat: 'ai',
    status: 'oss',
    order: 70,
    frame: [53, 39, 280],
    repo: 'https://github.com/hackrabbit6/ai-workbench',
  },
  {
    label: 'AI · AGENT',
    title: 'Hermes Agent Lab',
    text: '把 prompt 链、路由、工具调用、记忆、规划与 RAG 拆成可运行小例子的实验场。',
    cat: 'ai',
    status: 'oss',
    order: 80,
    frame: [94, 31, 350],
    repo: 'https://github.com/hackrabbit6/hermes',
  },
  {
    label: 'LOCAL TOOL · CLI',
    title: 'onchain-research',
    text: '本地优先的 EVM/BSC 链上研究 CLI：持有人聚类、集中度与钱包追踪。',
    cat: 'tool',
    status: 'oss',
    order: 90,
    frame: [96, 90, 330],
    cover: '/covers/onchain-research.webp',
    repo: 'https://github.com/hackrabbit6/onchain-research',
  },
  {
    label: 'ADMIN · API',
    title: 'Lumen Admin + API',
    text: 'Next.js 后台模板搭配 Go / Gin / Postgres 接口的全栈脚手架。',
    cat: 'tool',
    status: 'archive',
    order: 100,
    frame: [46, 66, 300],
    repo: 'https://github.com/hackrabbit6/lumen',
  },
  {
    label: 'MINI-APP · STORE',
    title: '电商小程序模板',
    text: 'uni-app + Vue3 多端商城与配套后台实验项目。',
    cat: 'product',
    status: 'archive',
    order: 110,
    frame: [54, 14, 230],
    repo: 'https://github.com/hackrabbit6/dianshang-demo',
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
