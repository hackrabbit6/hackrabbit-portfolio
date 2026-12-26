// 个人风格与近况的单一数据源（视觉优先 + 极简文案）。

export type BuildingItem = {
  label: string
  title: string
  text: string
  status: string
  image: string
  alt: string
  href?: string
  action?: string
}

export type TasteCard = {
  kicker: string
  title: string
  image: string
  alt: string
  tags: string[]
  href?: string
}

export const profile = {
  handle: 'hackrabbit',
  role: '独立站 · 出海工具站 · 黑兔实验室',
  motto: '白天做站，晚上拆排位。',
  subMotto: '先看清地图，再动手。',
  updated: '2026-12',
}

/** 正在做什么（图文卡片，文案保持一句话） */
export const buildingItems: BuildingItem[] = [
  {
    label: '独立站',
    title: '从第一个站起步',
    text: '已做出第一个站，第二个酝酿中。',
    status: '推进中',
    image: '/visuals/indie-site.webp',
    alt: '3D 暮色立体网页岛屿与白兔模型',
    href: '/work/',
    action: '看项目',
  },
  {
    label: '出海工具站',
    title: '摸索跑通闭环',
    text: '打磨选题、体验与自然搜索流量。',
    status: '探索中',
    image: '/visuals/global-tool.webp',
    alt: '3D 玻璃地球与金色轨道工具模型',
  },
  {
    label: '自媒体',
    title: '黑兔实验室',
    text: '记录做站与折腾 AI 的真实过程。',
    status: '筹备中',
    image: '/visuals/media-lab.webp',
    alt: '3D 复古麦克风、相机与暖光台灯模型',
    href: '/writing/',
    action: '看长文',
  },
]

/** 平时玩什么 / 看什么（大图 + 标签，告别大段说明） */
export const tasteCards: TasteCard[] = [
  {
    kicker: 'PLAYING',
    title: '最近在玩',
    image: '/visuals/gaming.webp',
    alt: '3D 发光游戏手柄、金色棋子与青金星辰晶体',
    tags: ['英雄联盟', '云顶之弈', '原神'],
  },
  {
    kicker: 'WATCHING',
    title: '最近在看',
    image: '/visuals/watching.webp',
    alt: '3D 复古电视与金色胶片放映机模型',
    tags: ['《士兵突击》', '《火蓝刀锋》'],
    href: '/now/',
  },
]
