// 暮色环境音：默认关闭。点击左下角音量条才创建 AudioContext，
// 播一段很轻的四和弦琶音（A 大调色彩、长衰减），再点一次挂起。
// 不自动播放，不加载任何音频文件 —— 全是 WebAudio 现场合成。

export function initDuskSound() {
  const button = document.querySelector<HTMLButtonElement>('[data-dusk-sound]')
  const tip = document.querySelector<HTMLElement>('[data-dusk-tip]')
  if (!button) return

  let ctx: AudioContext | null = null
  let loop: number | null = null
  let n = 0

  function beat() {
    if (!ctx) return
    const chords = [
      [50, 57, 61, 66],
      [47, 54, 57, 62],
      [43, 50, 54, 59],
      [45, 52, 55, 61],
    ]
    const chord = chords[Math.floor(n / 8) % 4]
    const t = ctx.currentTime
    const pattern = [0, 2, 1, 3, 2, 1, 3, 1]
    const notes = [chord[pattern[n % 8]] + 12, ...(n % 8 === 0 ? chord : [])]
    for (const pitch of notes) {
      const osc = ctx.createOscillator()
      const vol = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = 440 * 2 ** ((pitch - 69) / 12)
      vol.gain.setValueAtTime(0, t)
      vol.gain.linearRampToValueAtTime(0.028, t + 0.08)
      vol.gain.exponentialRampToValueAtTime(0.0001, t + 3.3)
      osc.connect(vol).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 3.4)
    }
    n++
  }

  let tipTimer = 0
  function showTip(text: string) {
    if (!tip) return
    tip.textContent = text
    tip.classList.add('is-show')
    window.clearTimeout(tipTimer)
    tipTimer = window.setTimeout(() => tip.classList.remove('is-show'), 1600)
  }

  button.addEventListener('click', () => {
    const on = button.getAttribute('aria-pressed') !== 'true'
    if (on) {
      if (!ctx) {
        const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        if (!Ctor) {
          showTip('这台设备暂不支持环境音')
          return
        }
        ctx = new Ctor()
      }
      void ctx.resume()
      beat()
      loop = window.setInterval(beat, 420)
      showTip('暮色 · 播放中')
    } else {
      if (loop !== null) window.clearInterval(loop)
      loop = null
      void ctx?.suspend()
      showTip('已暂停')
    }
    button.setAttribute('aria-pressed', String(on))
  })

  // 离开页面或切走标签时暂停出声，回来不自动续播（尊重用户当下环境）。
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && loop !== null) button.click()
  })
}
