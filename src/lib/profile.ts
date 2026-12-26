// 个人风格与近况的单一数据源。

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

export type MediaItem = {
  kind: 'playing' | 'watching'
  badge: string
  title: string
  synopsis: string
  image: string
  alt: string
}

export const profile = {
  handle: 'hackrabbit',
  role: '独立站 · 出海工具站 · 黑兔实验室',
  motto: '白天做站，晚上拆排位。',
  subMotto: '先看清地图，再动手。',
  updated: '2026-12',
}

/** 正在做什么（抽象方向用 3D 概念图，文案保持一句话） */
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

/** 最近在玩（官方游戏图 + 真实简介） */
export const playingItems: MediaItem[] = [
  {
    kind: 'playing',
    badge: 'MOBA · 5v5 竞技',
    title: '英雄联盟',
    synopsis: '经典 5v5 峡谷推塔竞技，拼对线细节、地图节奏与团战配合。',
    image: '/media/lol.webp',
    alt: '英雄联盟官方徽标宣传图',
  },
  {
    kind: 'playing',
    badge: '策略自走棋',
    title: '云顶之弈',
    synopsis: '八人回合制策略对战，围绕羁绊、装备与经济运营组建最终阵容。',
    image: '/media/tft.webp',
    alt: '云顶之弈官方宣传图',
  },
  {
    kind: 'playing',
    badge: '开放世界 RPG',
    title: '原神',
    synopsis: '踏入七国交织的提瓦特大陆，自由探索大世界与元素反应战斗。',
    image: '/media/genshin.webp',
    alt: '原神官方角色宣传图',
  },
]

/** 最近在看（真实剧照 + 剧情简介） */
export const watchingItems: MediaItem[] = [
  {
    kind: 'watching',
    badge: '2006 · 军旅经典',
    title: '《士兵突击》',
    synopsis: '农村兵许三多怀着「好好活，做有意义的事」，从五班、钢七连一路淬炼进老 A，诠释「不抛弃、不放弃」。',
    image: '/media/shibing.webp',
    alt: '电视剧《士兵突击》剧照',
  },
  {
    kind: 'watching',
    badge: '2012 · 海军陆战队',
    title: '《火蓝刀锋》',
    synopsis: '草根新兵蒋小鱼误入魔鬼「兽营」，与鲁炎、张冲历经极限淬炼，成长为守卫深蓝的龙鲨蛙人。',
    image: '/media/huolan.webp',
    alt: '电视剧《火蓝刀锋》剧照',
  },
]
