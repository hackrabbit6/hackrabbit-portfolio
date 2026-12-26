export type StopKey =
  | 'start'
  | 'workshop'
  | 'lab'
  | 'tower'
  | 'pillars'
  | 'stairs'
  | 'desk'
  | 'portal'

// 首页区块引题的标注信息（供 MapMark 渲染纸面页眉编号与名称）。
export type StopMeta = {
  /** 标注编号：与首页区块顺序一致（00 是首屏全景） */
  code: string
  name: string
  bearing: string
}

export const STOP_META: Record<StopKey, StopMeta> = {
  start: { code: '00', name: '起点', bearing: 'S' },
  workshop: { code: '01', name: '工坊', bearing: 'WSW' },
  lab: { code: '02', name: '黑兔实验室', bearing: 'NE' },
  tower: { code: '03', name: '作品塔', bearing: 'NNW' },
  pillars: { code: '04', name: '四柱', bearing: 'NNE' },
  stairs: { code: '05', name: '升级台阶', bearing: 'NNW' },
  desk: { code: '06', name: '台灯工作台', bearing: 'N' },
  portal: { code: '07', name: '传送门', bearing: 'N' },
}
