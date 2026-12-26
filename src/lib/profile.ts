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
  role: '独立开发者 · 独立站探索中 · 黑兔实验室',
  motto: '白天折腾独立站，晚上拆排位。',
  subMotto: '先看清地图，再动手。',
  updated: '2026-12',
}

/** 手上正在推进的事（首页「正在做什么」+ /now/ 共用） */
export const buildingItems: BuildingItem[] = [
  {
    label: '独立站',
    title: '从第一个站起步',
    text: '正在往独立站这条路走。目前已经做出了第一个站，第二个站还在酝酿中，不急着铺摊子，先把节奏摸顺。',
    status: '已迈出第一步',
    href: '/work/',
    action: '看已有项目',
  },
  {
    label: '出海工具站',
    title: '摸索跑通闭环',
    text: '在研究海外小工具站的选题、体验与自然流量，目前还在摸索跑通阶段，空下来就一点点往前推。',
    status: '摸索跑通中',
  },
  {
    label: '自媒体',
    title: '黑兔实验室',
    text: '后续打算继续做自媒体内容，把折腾独立站、出海工具站和日常用 AI 的真实踩坑记录下来。',
    status: '后续规划',
    href: '/writing/',
    action: '看写过的内容',
  },
]

/** 平时喜欢玩什么 / 看什么（首页 + /now/ 共用） */
export const tasteGroups: TasteGroup[] = [
  {
    kicker: 'PLAYING · 最近在玩',
    title: '下班后的主力游戏',
    items: [
      {
        name: '英雄联盟',
        note: '晚上拆排位的老本行——打节奏、抓机会、复盘细节，常玩常新。',
      },
      {
        name: '云顶之弈',
        note: '不想拼手速的时候就来几把下棋，看阵容运营、转阵和经济节奏。',
      },
      {
        name: '原神',
        note: '大世界逛图、做任务、看风景，适合放空脑子换换心情。',
      },
    ],
  },
  {
    kicker: 'WATCHING · 最近在看',
    title: '最近在重温和在追的剧',
    items: [
      {
        name: '《士兵突击》',
        note: '常看常新的经典，不抛弃、不放弃——做独立站和走长路时尤其有共鸣。',
      },
      {
        name: '《火蓝刀锋》',
        note: '热血又接地气的海军陆战队故事，看人物一点点成长蜕变很解压。',
      },
      {
        name: '独立站与 AI 实战笔记',
        note: '看剧之外也在持续琢磨出海工具站怎么跑通，以及普通人视角下的 AI 变化。',
        href: '/now/',
      },
    ],
  },
]
