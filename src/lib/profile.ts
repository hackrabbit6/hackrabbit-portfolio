// 个人风格与近况的单一数据源。
// 以后想更新「正在做什么」「正在推进的具体项目」「喜欢玩什么 / 看什么」，只改这里，
// 首页（/）与近况页（/now/）会自动同步。

export type BuildingItem = {
  label: string
  title: string
  text: string
  status: string
  href?: string
  action?: string
}

export type TasteGroup = {
  kicker: string
  title: string
  items: {
    name: string
    note: string
    href?: string
  }[]
}

export const profile = {
  handle: 'hackrabbit',
  role: '独立开发者 · 出海工具站 · 黑兔实验室',
  motto: '白天做独立站，晚上拆排位。',
  subMotto: '先看清地图，再动手。',
  updated: '2026-12',
}

/** 手上正在推进的事（首页「正在做什么」+ /now/ 共用） */
export const buildingItems: BuildingItem[] = [
  {
    label: '出海工具站',
    title: '全球化小工具矩阵',
    text: '围绕具体搜索需求做轻巧、打开即用的英文与多语言工具站，持续打磨选题、SEO 与自然流量。',
    status: '正在推进',
  },
  {
    label: '独立站',
    title: '个人独立产品实验',
    text: '把脑子里的想法快速做成能跑起来的网站与小产品，小步上线、用真实反馈决定下一步。',
    status: '持续迭代',
    href: '/work/',
    action: '看已有项目',
  },
  {
    label: '自媒体',
    title: '黑兔实验室',
    text: '后续会继续做自媒体内容，记录做独立站、出海工具站与折腾 AI 工具的真实过程与思考。',
    status: '持续筹备',
    href: '/writing/',
    action: '看写过的内容',
  },
]

/** 平时喜欢玩什么 / 看什么（随时在这里补充你常玩的游戏、在追的书/剧/播客/方向） */
export const tasteGroups: TasteGroup[] = [
  {
    kicker: 'PLAYING · 平时玩什么',
    title: '下班后的放松与折腾',
    items: [
      {
        name: '竞技排位与策略对战',
        note: '白天拆产品需求，晚上拆排位——喜欢研究节奏、版本理解与复盘。',
      },
      {
        name: '折腾新工具与 AI 工作流',
        note: '看到有意思的新模型、CLI、效率工具总想亲手搭一套试试水，把好玩的东西做成自己的小玩具。',
      },
      {
        name: '数码、交互与好玩的网页',
        note: '偏爱有情绪、有细节、打开不卡顿的个人网站与独立小产品。',
      },
    ],
  },
  {
    kicker: 'WATCHING & READING · 平时看什么',
    title: '最近在看与在想的方向',
    items: [
      {
        name: '出海独立站与自然搜索增长',
        note: '研究怎么找真实小需求、怎么做好页面体验和长尾流量，让工具站自己跑起来。',
      },
      {
        name: '普通人视角下的 AI 变化',
        note: '比起宏大叙事，更关心 AI 怎么真正省时间、信息怎么核查真假，相关笔记都在写作页。',
        href: '/writing/',
      },
      {
        name: '三个还没答完的问题',
        note: '把最近反复在想的问题和出处记在近况页，想到新的就继续往里加。',
        href: '/now/',
      },
    ],
  },
]
