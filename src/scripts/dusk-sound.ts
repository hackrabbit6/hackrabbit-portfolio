// 暮色背景音乐：页面打开即尝试自动播放；
// 若浏览器首次访问拦截自动播放，则在用户首次点击/触碰/按键任意位置时无感自动开启。
// 点击左下角按钮可随时手动暂停或恢复（手动暂停后不会再被自动唤醒）。

export function initDuskSound() {
  const button = document.querySelector<HTMLButtonElement>('[data-dusk-sound]')
  const tip = document.querySelector<HTMLElement>('[data-dusk-tip]')
  if (!button) return

  let ctx: AudioContext | null = null
  let filter: BiquadFilterNode | null = null
  let loop: number | null = null
  let n = 0
  let playing = false
  let userPaused = false

  function ensureContext(): AudioContext | null {
    if (ctx) return ctx
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
    // 柔化高频，让合成音色更接近温暖的夜间黑胶氛围
    filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1350
    filter.connect(ctx.destination)
    return ctx
  }

  function beat() {
    if (!ctx || !filter || ctx.state !== 'running') return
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
      vol.gain.linearRampToValueAtTime(0.032, t + 0.09)
      vol.gain.exponentialRampToValueAtTime(0.0001, t + 3.4)
      osc.connect(vol).connect(filter)
      osc.start(t)
      osc.stop(t + 3.5)
    }
    n++
  }

  let tipTimer = 0
  function showTip(text: string, duration = 1800) {
    if (!tip) return
    tip.textContent = text
    tip.classList.add('is-show')
    window.clearTimeout(tipTimer)
    tipTimer = window.setTimeout(() => tip.classList.remove('is-show'), duration)
  }

  function startLoop() {
    if (loop !== null) return
    playing = true
    button?.setAttribute('aria-pressed', 'true')
    beat()
    loop = window.setInterval(beat, 420)
  }

  function stopLoop(silent = false) {
    playing = false
    if (loop !== null) window.clearInterval(loop)
    loop = null
    button?.setAttribute('aria-pressed', 'false')
    void ctx?.suspend()
    if (!silent) showTip('已暂停')
  }

  async function tryStart(showNotice = true): Promise<boolean> {
    if (userPaused) return false
    const audio = ensureContext()
    if (!audio) {
      if (showNotice) showTip('当前设备暂不支持背景音')
      return false
    }
    try {
      if (audio.state !== 'running') await audio.resume()
    } catch {
      return false
    }
    if (audio.state === 'running') {
      startLoop()
      if (showNotice) showTip('暮色背景音 · 播放中')
      return true
    }
    return false
  }

  // 手动切换按钮
  button.addEventListener('click', (event) => {
    event.stopPropagation()
    if (playing) {
      userPaused = true
      stopLoop()
    } else {
      userPaused = false
      void tryStart(true)
    }
  })

  // 页面加载即尝试自动播放；若浏览器策略拦住，则首次任意交互立刻无感解锁播放
  const unlock = () => {
    if (userPaused || playing) {
      cleanupUnlock()
      return
    }
    void tryStart(true).then((ok) => {
      if (ok) cleanupUnlock()
    })
  }
  const cleanupUnlock = () => {
    window.removeEventListener('pointerdown', unlock, true)
    window.removeEventListener('keydown', unlock, true)
    window.removeEventListener('touchstart', unlock, true)
  }

  void tryStart(false).then((started) => {
    if (!started && !userPaused) {
      showTip('轻触页面开启暮色背景音', 3200)
      window.addEventListener('pointerdown', unlock, true)
      window.addEventListener('keydown', unlock, true)
      window.addEventListener('touchstart', unlock, true)
    }
  })

  // 切走标签页暂停，回来时若未手动关闭则自动恢复
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) {
      stopLoop(true)
    } else if (!document.hidden && !userPaused && !playing) {
      void tryStart(false)
    }
  })
}
