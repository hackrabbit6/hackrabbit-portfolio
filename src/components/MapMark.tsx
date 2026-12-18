import type { StopKey } from '../lib/night-map'
import { STOP_META } from '../lib/map-stops'

/**
 * 区块引题：暮色工作室的纸面页眉。
 * 一行等宽小字 —— 编号 / 名字（如「01 / 工坊」），像手账的页眉页码；
 * 引线、方位与地图已一同退场，样式在 tokens.css 的 .map-mark。
 */
export function MapMark({ stop }: { stop: StopKey }) {
  const mark = STOP_META[stop]
  return (
    <p className="map-mark">
      <span className="map-mark-code">{mark.code}</span>
      <span className="map-mark-sep">/</span>
      <span>{mark.name}</span>
    </p>
  )
}
