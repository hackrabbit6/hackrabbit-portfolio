export type StopKey =
  | 'start'
  | 'workshop'
  | 'tower'
  | 'taste'
  | 'lab'
  | 'desk'
  | 'portal'

export type StopMeta = {
  code: string
  name: string
}

export const STOP_META: Record<StopKey, StopMeta> = {
  start: { code: '00', name: '暮色工作室' },
  workshop: { code: '01', name: '正在做什么' },
  tower: { code: '02', name: '做过的项目' },
  taste: { code: '03', name: '玩与看' },
  lab: { code: '04', name: '自媒体 · 黑兔实验室' },
  desk: { code: '05', name: '常用 AI 工具' },
  portal: { code: '06', name: '交个朋友' },
}
