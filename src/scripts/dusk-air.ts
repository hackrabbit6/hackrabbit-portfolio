// @ts-nocheck
// 暮色环境动画：驶过窗前的列车、台灯与窗内的灯、飘起的蒸汽、转动的唱片、
// CRT 扫描线、空气中的浮尘。全部在 1586 × 992 的画布坐标里画。
// 首屏滚出视口、标签页隐藏、或用户开启“减少动效”时停下，不空烧 CPU。

export function startDuskAir(air, actor) {
  const c = air.getContext('2d')
  const { sin, cos, PI } = Math
  const tau = PI * 2
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')

  function glow(x, y, r, rgb, v) {
    if (v <= 0) return
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(' + rgb + ',' + v + ')')
    g.addColorStop(1, 'rgba(' + rgb + ',0)')
    c.fillStyle = g
    c.fillRect(x - r, y - r, r * 2, r * 2)
  }
  function clip(points) {
    c.save()
    c.beginPath()
    for (const p of points) c.lineTo(...p)
    c.closePath()
    c.clip()
  }
  function train(t) {
    const x = ((t + 2.5) % 16) * 184 - 750
    if (x > 1330) return
    c.save()
    c.translate(x, 451)
    c.fillStyle = '#242547'
    c.beginPath()
    c.moveTo(0, 0)
    c.lineTo(564, 0)
    c.quadraticCurveTo(585, 0, 594, 19)
    c.lineTo(0, 19)
    c.fill()
    for (let j = 0; j < 5; j++) {
      const a = j * 116
      c.fillStyle = '#706287'
      c.fillRect(a, 0, 114, 2)
      c.fillStyle = '#ff6442'
      c.fillRect(a, 13, 114, 2)
      for (let k = 0; k < 11; k++) {
        c.fillStyle = (k + j) % 4 ? '#ffe4a8' : '#ffa96b'
        c.fillRect(a + k * 10 + 3, 4, 7, 6)
      }
      c.fillStyle = '#131733'
      c.fillRect(a, 0, 2, 19)
      glow(a + 60, 8, 44, '255,158,94', 0.14)
    }
    glow(592, 13, 24, '255,199,114', 0.84)
    c.fillStyle = '#fffbd6'
    c.fillRect(587, 12, 4, 3)
    c.restore()
  }

  const lamps = [
    [572, 397], [585, 458], [633, 465], [683, 320], [665, 394], [962, 350], [1010, 390],
    [1041, 436], [1109, 346], [1141, 439], [1169, 333], [1248, 370], [980, 315], [606, 331],
    [1136, 311],
  ]

  function paint(t) {
    c.clearRect(0, 0, 1586, 992)
    actor(t)
    for (const [i, [x, y]] of lamps.entries()) {
      const v = Math.pow(0.5 + 0.5 * sin(t * (0.65 + (i % 4) * 0.35) + i * 11), 3)
      glow(x, y, 13, '255,154,62', 0.64 * v)
      c.fillStyle = 'rgba(255,221,140,' + v * 0.85 + ')'
      c.fillRect(x - 2, y - 3, 4, 6)
    }
    glow(1195, 207, 9, '255,58,35', 0.95 * Math.pow(0.5 + 0.5 * sin(t * 3), 6))
    clip([[552, 431], [700, 431], [719, 451], [684, 474], [552, 474]])
    train(t)
    c.restore()
    clip([[1010, 430], [1067, 430], [1067, 474], [1040, 474]])
    train(t)
    c.restore()
    clip([[1083, 430], [1182, 430], [1182, 474], [1083, 474]])
    train(t)
    c.restore()
    // 窗外的飞机灯：慢慢滑过窗棂与远处天线之间。
    const x = 1260 - ((t + 2) % 20) * 18
    const y = 130 + (1260 - x) * 0.225
    if (x > 1000 && Math.abs(x - 1075) > 9) {
      const a = 0.28 + 0.65 * Math.pow(Math.max(0, cos(t * 5)), 10)
      glow(x, y, 10, '255,231,184', a)
      c.fillStyle = '#fff5d9'
      c.fillRect(x - 2, y, 4, 1.6)
      c.fillStyle = '#fe6648'
      c.fillRect(x + 3, y + 1, 2, 2)
    }
    // 热饮的蒸汽：三缕，各自上升、变宽、变淡。
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 34; i++) {
        const f = (t * 0.26 + i / 34 + j * 0.19) % 1
        const sx = 183 + j * 10 + f * 13 + (5 + 9 * f) * sin(f * 9 - t * 1.25 + j * 0.7)
        glow(sx, 610 - f * 106, 6 + f * 13, '255,232,200', 0.11 * sin(PI * f))
      }
    // 唱片旋转。
    c.save()
    c.translate(1205, 562)
    c.scale(1, 0.205)
    for (let j = 0; j < 4; j++) {
      const angle = 3.48 * t + j * PI * 0.5
      c.beginPath()
      c.arc(0, 0, 75 + j * 8, angle, angle + 0.6)
      c.lineWidth = 6
      c.strokeStyle = 'rgba(255,187,118,.34)'
      c.stroke()
      c.beginPath()
      c.arc(0, 0, 33, angle, angle + 0.21)
      c.lineWidth = 9
      c.strokeStyle = '#782b19'
      c.stroke()
    }
    c.restore()
    // CRT 荧光屏的呼吸与扫描线。
    clip([[334, 404], [361, 399], [489, 410], [505, 428], [514, 561], [505, 573], [342, 580]])
    c.fillStyle = 'rgba(81,255,246,' + (0.052 + 0.035 * sin(t * 3)) + ')'
    c.fillRect(330, 390, 190, 200)
    const scan = 389 + ((t * 63) % 220)
    for (let k = 0; k < 12; k++) {
      c.fillStyle = 'rgba(189,255,255,' + 0.012 * k + ')'
      c.fillRect(330, scan - k * 2, 190, 2)
    }
    c.restore()
    // 浮尘：在灯光和窗边慢慢飘。
    for (let i = 0; i < 59; i++) {
      const life = (t * (0.04 + (i % 5) * 0.009) + i * 0.618) % 1
      const dx = 120 + ((i * 263) % 1370) + 19 * sin(t * 0.49 + i * 7) + life * 38
      const dy = 310 + ((i * 53) % 598) - life * 170
      if (dx > 696 && dx < 917 && dy < 470) continue
      const v = sin(life * PI) ** 2 * (0.49 + 0.25 * sin(t * 1.6 + i))
      glow(dx, dy, 5, '255,188,94', 0.52 * v)
      c.fillStyle = 'rgba(255,231,159,' + v + ')'
      c.beginPath()
      c.arc(dx, dy, 0.8 + (i % 3) * 0.48, 0, tau)
      c.fill()
    }
  }

  let id = 0
  let last = -100
  const start = performance.now()
  let onScreen = true
  function tick(now) {
    if (now - last >= 32) {
      paint((now - start) / 1000)
      last = now
    }
    id = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(id)
    id = 0
    if (reduce.matches || document.hidden || !onScreen) {
      c.clearRect(0, 0, 1586, 992)
      return
    }
    id = requestAnimationFrame(tick)
  }
  reduce.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    }).observe(air)
  }
  sync()
}
