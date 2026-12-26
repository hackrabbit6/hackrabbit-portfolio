// @ts-nocheck
// 插画里那只兔子的“活着”细节：呼吸般的耳朵轻颤、眨眼、敲键盘的手指。
// 全部坐标沿用原画 1586 × 992 的像素坐标系；视角稍微随鼠标移动。
// 由 dusk-air.ts 每帧调用；减少动效时 actor 仍返回绘制函数，但不再被调度。

export function studioActor(canvas, ctx, reduce) {
  const scene = canvas.parentElement
  const img = new Image()
  img.src = '/dusk.webp'
  let x = 0
  let y = 0
  let tx = 0
  let ty = 0
  let last = 0
  const { sin, cos, PI, exp, min, max } = Math
  const clamp = (v) => max(0, min(1, v))
  const ease = (v) => {
    v = clamp(v)
    return v * v * (3 - 2 * v)
  }
  const move = (e) => {
    if (e.pointerType !== 'mouse' || reduce.matches) return
    tx = (e.clientX / innerWidth) * 2 - 1
    ty = (e.clientY / innerHeight) * 2 - 1
  }
  function reset() {
    tx = ty = 0
  }
  document.addEventListener('pointermove', move)
  document.documentElement.addEventListener('pointerleave', reset)
  window.addEventListener('blur', reset)
  reduce.addEventListener('change', () => {
    reset()
    x = y = 0
    scene.style.transform = ''
  })

  // 两只耳朵（近侧 / 远侧）：沿耳机带转动，抖动幅度极小。
  const near = new Path2D(
    'M779 291L776 231L782 232Q797 166 846 117L871 97L899 99Q913 148 872 245L837 287L825 306L814 297L788 298Z',
  )
  const far = new Path2D(
    'M845 308Q882 200 975 150L1015 150Q1034 177 994 234Q956 276 917 289L888 311L875 324L846 313Z',
  )
  function ear(path, px, py, angle) {
    if (Math.abs(angle) < 0.00015) return
    ctx.save()
    ctx.translate(px, py)
    ctx.rotate(angle)
    ctx.translate(-px, -py)
    ctx.clip(path)
    ctx.drawImage(img, 768, 90, 265, 250, 768, 90, 265, 250)
    ctx.restore()
  }
  function flick(t) {
    if (t < 0 || t > 1.35) return 0
    return sin(t * 17) * exp(-t * 4.8) * ease(t / 0.082)
  }
  function eyelid(b) {
    if (b <= 0) return
    ctx.save()
    ctx.translate(662.5, 337.5)
    ctx.scale(1 / 4.055, 1 / 4.055)
    const lid = new Path2D()
    lid.moveTo(265, 229)
    lid.quadraticCurveTo(333, 153, 411, 120)
    lid.lineTo(413, 140)
    lid.lineTo(379, 155 + 25 * b)
    lid.quadraticCurveTo(330 + 38 * b, 179 + 101 * b, 275 + 26 * b, 244 + 53 * b)
    lid.lineTo(265, 263)
    lid.closePath()
    const skin = ctx.createLinearGradient(316, 162, 365, 275)
    skin.addColorStop(0, '#ffbb96')
    skin.addColorStop(1, '#f6a982')
    ctx.fillStyle = skin
    ctx.fill(lid)
    if (b > 0.7) {
      ctx.globalAlpha = ease((b - 0.7) / 0.25)
      ctx.fill(new Path2D('M270 241L393 153Q366 283 311 307Z'))
      ctx.globalAlpha = 1
    }
    ctx.fillStyle = '#1c1119'
    const lash = new Path2D()
    lash.moveTo(268 + 24 * b, 240 + 45 * b)
    lash.quadraticCurveTo(314 + 35 * b, 185 + 71 * b, 402 - 24 * b, 130 + 68 * b)
    lash.quadraticCurveTo(319 + 28 * b, 211 + 64 * b, 274 + 21 * b, 256 + 40 * b)
    lash.closePath()
    ctx.fill(lash)
    ctx.restore()
  }
  // 敲键盘的手指：指尖在第一指节附近轻轻抬起；键盘背光跟着手指亮一下。
  const finger = new Path2D('M439 646Q440 627 460 614L478 616L479 628L469 636L464 644L457 650Z')
  function type(a, b) {
    if (a + b < 0.01) return
    ctx.save()
    ctx.clip(new Path2D('M445 645Q446 636 455 628L465 634L457 645Z'))
    ctx.drawImage(img, 415, 615, 40, 34, 441, 615, 40, 34)
    ctx.restore()
    ctx.save()
    ctx.translate(481, 620)
    ctx.rotate(a * 0.155 + b * 0.035)
    ctx.translate(-481, -620)
    ctx.clip(finger)
    ctx.drawImage(img, 438, 610, 54, 46, 438, 610, 54, 46)
    ctx.restore()
    ctx.fillStyle = 'rgba(132,242,255,' + 0.25 * a + ')'
    ctx.fillRect(446, 645, 10, 1.5)
  }
  // 窗格：远处天际线只在这些玻璃范围里跟着视角移动。
  const panes = [
    'M557 88H782V168L756 288L735 323L701 348H557Z',
    'M928 89H1063V296L957 311L982 270L1042 183L1021 144L928 178Z',
    'M1088 83H1240V189L1213 209V295H1088Z',
    'M562 363H684V446H562Z',
    'M945 326H1062V412H948Z',
    'M1088 311H1174V443H1088Z',
  ].map((d) => new Path2D(d))
  const distant = document.createElement('canvas')
  distant.width = 740
  distant.height = 400
  const sky = distant.getContext('2d')
  img.addEventListener('load', () => {
    sky.fillStyle = 'black'
    sky.translate(-545, -60)
    for (const pane of panes) {
      sky.fill(pane)
      sky.globalCompositeOperation = 'destination-out'
      for (let width = 32; width > 0; width -= 2) {
        sky.lineWidth = width
        sky.globalAlpha = 0.23
        sky.stroke(pane)
      }
      sky.globalAlpha = 1
      sky.globalCompositeOperation = 'source-over'
    }
    sky.globalCompositeOperation = 'source-in'
    sky.drawImage(img, 0, 0)
  })
  function depth(t) {
    const k = 1 - exp(-min(0.1, t - last) * 7)
    last = t
    x += (tx - x) * k
    y += (ty - y) * k
    const root = scene.closest('.dusk')
    if (Math.abs(x) + Math.abs(y) < 0.0008 && tx === 0 && ty === 0) {
      scene.style.transform = ''
      if (root) {
        root.style.setProperty('--px', '0')
        root.style.setProperty('--py', '0')
      }
      return
    }
    const rx = (-y * 2.8).toFixed(3)
    const ry = (x * 3.4).toFixed(3)
    const dx = (-x * 16).toFixed(2)
    const dy = (-y * 10).toFixed(2)
    const sc = (1.045 + 0.015 * Math.max(Math.abs(x), Math.abs(y))).toFixed(4)
    scene.style.transform =
      `translateY(-50%) perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${dx}px,${dy}px,0) scale(${sc})`
    if (root) {
      root.style.setProperty('--px', x.toFixed(4))
      root.style.setProperty('--py', y.toFixed(4))
    }
    ctx.drawImage(distant, 545 + x * 14, 60 + y * 8)
  }

  // 敲键盘的节奏：不规则、带停顿，看起来像真的在写东西。
  const taps = [
    0.28, 0.48, 0.75, 1.07, 1.25, 1.61, 2.78, 3.05, 3.3, 3.45, 3.74, 4.13, 4.33, 6.4, 6.69, 7.22,
    7.46, 7.71, 8.04, 8.24, 8.52, 10.15, 10.47, 10.7, 11.03, 11.24, 11.66, 12.05,
  ]
  return (t) => {
    if (!img.naturalWidth) return
    depth(t)
    let f = 0
    let g = 0
    for (const s of [1.47, 5.85, 9.69, 9.99, 15.78, 19.06]) {
      const d = t % 22.3 - s
      f = max(f, ease(d / 0.074) * (1 - ease((d - 0.106) / 0.126)))
    }
    for (const s of [2.2, 7.82, 14.18, 17.25]) {
      const d = t % 20.7 - s
      g += flick(d)
    }
    ear(far, 859, 312, 0.055 * g + 0.0025 * sin(t * 1.6))
    ear(near, 806, 296, -0.045 * g + 0.003 * sin(t * 1.6 + 0.7))
    eyelid(f)
    let a = 0
    let b = 0
    for (const [i, s] of taps.entries()) {
      const d = t % 13.9 - s
      if (d < -0.14 || d > 0.07) continue
      const lift = ease((d + 0.14) / 0.09) * (1 - ease((d + 0.05) / 0.055))
      if (i % 3 === 1) b = lift
      else a = lift * (0.78 + 0.22 * cos(i * 4))
    }
    type(a, b)
  }
}
