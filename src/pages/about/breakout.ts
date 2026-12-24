/**
 * 打磚塊引擎：直接移動 DOM 元素（磚塊是真的文字，讀得到也選得到），不經 React 重繪。
 * 沒人操作時底板自動接球，並瞄準剩下的磚塊；訪客一操作就交給訪客。
 */

interface Rect {
  l: number
  t: number
  r: number
  b: number
}

interface Brick extends Rect {
  el: HTMLElement
  alive: boolean
}

interface Ball {
  el: HTMLElement
  color: string
  x: number
  y: number
  vx: number
  vy: number
  /** 停在底板上的剩餘秒數；0 表示飛行中 */
  wait: number
  /** 太久沒打到磚時的保底：這一趟可以穿過職稱，直到回到底板 */
  pierce: boolean
}

interface Options {
  arena: HTMLElement
  paddle: HTMLElement
  balls: { el: HTMLElement; color: string }[]
}

/** 垂直分量至少佔速度的比例，避免球幾乎水平地來回彈 */
const MIN_VERTICAL = 0.35
/** 鍵盤放開後幾秒交還自動操作 */
const KEY_IDLE = 4
/** 自動操作連續幾秒沒打到磚，就讓下一球穿過職稱（手機上磚塊可能剛好被職稱擋死） */
const STALL = 8

export function createBreakout({ arena, paddle, balls: ballEls }: Options) {
  let width = 0
  let height = 0
  let radius = 18
  let speed = 110
  let paddleW = 120
  let paddleY = 0
  let paddleX = 0
  let bricks: Brick[] = []
  let solids: Rect[] = []
  let frame = 0
  let last = 0
  let pointerX: number | null = null
  let keyDir = 0
  let keyIdle = 0
  let sinceHit = 0
  const balls: Ball[] = ballEls.map((b) => ({ ...b, x: 0, y: 0, vx: 0, vy: 0, wait: 0, pierce: false }))

  function rectOf(el: HTMLElement): Rect {
    // 用版面座標（offset*）而不是 getBoundingClientRect：磚塊消失時的縮放不會影響量測
    let l = 0
    let t = 0
    for (let n: HTMLElement | null = el; n && n !== arena; n = n.offsetParent as HTMLElement | null) {
      l += n.offsetLeft
      t += n.offsetTop
    }
    return { l, t, r: l + el.offsetWidth, b: t + el.offsetHeight }
  }

  function measure() {
    const oldWidth = width
    width = arena.clientWidth
    height = arena.clientHeight
    radius = balls[0].el.offsetWidth / 2
    paddleW = paddle.offsetWidth
    paddleY = height - 28
    // 刻意放慢：訪客要來得及讀完技能，也呼應「慢慢被取代」
    // 手機版面窄但很高，球要飛得遠，所以也看高度
    speed = Math.min(120, Math.max(95, width * 0.12, height * 0.15))

    const alive = new Map(bricks.map((b) => [b.el, b.alive]))
    bricks = [...arena.querySelectorAll<HTMLElement>('[data-brick]')].map((el) => ({ ...rectOf(el), el, alive: alive.get(el) ?? true }))
    solids = [...arena.querySelectorAll<HTMLElement>('[data-solid]')].map(rectOf)

    if (!oldWidth) {
      paddleX = width / 2
    } else if (oldWidth !== width) {
      paddleX *= width / oldWidth
      // 寬度變了磚塊會重排，飛行中的球可能卡進磚塊裡，全部收回底板重發
      balls.forEach((b, i) => (b.wait = 0.4 + i * 0.6))
    }
    draw()
  }

  function draw() {
    paddle.style.transform = `translate(${paddleX - paddleW / 2}px, ${paddleY}px)`
    balls.forEach((b, i) => {
      if (b.wait > 0) {
        b.x = paddleX + (i - 1) * radius * 2.1
        b.y = paddleY - radius
      }
      b.el.style.transform = `translate(${b.x - radius}px, ${b.y - radius}px)`
    })
  }

  /** 朝 (dx, dy) 方向以固定速率前進，並保證有足夠的垂直分量 */
  function aim(b: Ball, dx: number, dy: number) {
    const len = Math.hypot(dx, dy) || 1
    let nx = dx / len
    let ny = dy / len
    if (Math.abs(ny) < MIN_VERTICAL) {
      ny = MIN_VERTICAL * (ny < 0 ? -1 : 1)
      nx = Math.sqrt(1 - ny * ny) * (nx < 0 ? -1 : 1)
    }
    b.vx = nx * speed
    b.vy = ny * speed
  }

  const manual = () => pointerX !== null || keyDir !== 0 || keyIdle > 0

  /** 從球的位置直飛到磚塊中心，途中會不會撞到職稱 */
  function reachable(b: Ball, k: Rect) {
    const dx = (k.l + k.r) / 2 - b.x
    const dy = (k.t + k.b) / 2 - b.y
    const steps = Math.ceil(Math.hypot(dx, dy) / 8)
    for (let i = 1; i < steps; i++) {
      const x = b.x + (dx * i) / steps
      const y = b.y + (dy * i) / steps
      for (const s of solids) {
        if (Math.hypot(x - Math.max(s.l, Math.min(x, s.r)), y - Math.max(s.t, Math.min(y, s.b))) < radius) return false
      }
    }
    return true
  }

  /** 從底板送出：自動時瞄準隨機一塊剩下的磚，手動時依擊中底板的位置決定角度 */
  function serve(b: Ball) {
    b.pierce = false
    if (manual()) {
      const offset = Math.max(-1, Math.min(1, (b.x - paddleX) / (paddleW / 2)))
      const angle = offset * 1.05 + (Math.random() - 0.5) * 0.1
      aim(b, Math.sin(angle), -Math.cos(angle))
      return
    }
    const left = bricks.filter((k) => k.alive)
    // 優先選沒被職稱擋住的，否則最後幾塊會一直打不到
    const open = left.filter((k) => reachable(b, k))
    const pool = open.length ? open : left
    b.pierce = left.length > 0 && sinceHit > STALL
    const target = pool[Math.floor(Math.random() * pool.length)]
    if (target) aim(b, (target.l + target.r) / 2 - b.x, Math.min(-1, (target.t + target.b) / 2 - b.y))
    else aim(b, (Math.random() - 0.5) * 2.4, -1)
  }

  /** 圓與矩形相撞就反彈並推出去；回傳有沒有撞到 */
  function bounce(b: Ball, k: Rect) {
    const cx = Math.max(k.l, Math.min(b.x, k.r))
    const cy = Math.max(k.t, Math.min(b.y, k.b))
    let nx = b.x - cx
    let ny = b.y - cy
    const dist = Math.hypot(nx, ny)
    if (dist >= radius) return false

    if (dist === 0) {
      // 圓心已在矩形內：從最近的一邊推出去
      const sides = [b.x - k.l, k.r - b.x, b.y - k.t, k.b - b.y]
      const i = sides.indexOf(Math.min(...sides))
      nx = i === 0 ? -1 : i === 1 ? 1 : 0
      ny = i === 2 ? -1 : i === 3 ? 1 : 0
      b.x += nx * (sides[i] + radius)
      b.y += ny * (sides[i] + radius)
    } else {
      nx /= dist
      ny /= dist
      b.x += nx * (radius - dist)
      b.y += ny * (radius - dist)
    }
    const dot = b.vx * nx + b.vy * ny
    // 加一點點隨機，避免球陷入重複的路線
    if (dot < 0) aim(b, b.vx - 2 * dot * nx + (Math.random() - 0.5) * speed * 0.08, b.vy - 2 * dot * ny)
    return true
  }

  function stepBall(b: Ball, dt: number) {
    b.x += b.vx * dt
    b.y += b.vy * dt

    if (b.x < radius) {
      b.x = radius
      b.vx = Math.abs(b.vx)
    } else if (b.x > width - radius) {
      b.x = width - radius
      b.vx = -Math.abs(b.vx)
    }
    if (b.y < radius) {
      b.y = radius
      b.vy = Math.abs(b.vy)
    }

    // 底板
    if (b.vy > 0 && b.y + radius >= paddleY && b.y < paddleY + 6 && Math.abs(b.x - paddleX) <= paddleW / 2 + radius * 0.6) {
      b.y = paddleY - radius
      serve(b)
      return
    }
    // 漏接：不扣分，稍後從底板重新發出
    if (b.y - radius > height) {
      b.wait = 0.9
      return
    }

    if (!b.pierce) for (const s of solids) if (bounce(b, s)) return
    for (const k of bricks) {
      if (!k.alive || !bounce(b, k)) continue
      k.alive = false
      sinceHit = 0
      k.el.style.setProperty('--hit', b.color)
      k.el.dataset.gone = ''
      return
    }
  }

  function movePaddle(dt: number) {
    if (keyDir) {
      paddleX += keyDir * 420 * dt
      keyIdle = KEY_IDLE
    } else if (pointerX !== null) {
      paddleX += (pointerX - paddleX) * Math.min(1, dt * 18)
    } else if (keyIdle > 0) {
      keyIdle -= dt
    } else {
      // 自動：追最快落地的那顆球，速度有限，偶爾會漏接
      let next: Ball | null = null
      for (const b of balls) if (b.wait <= 0 && b.vy > 0 && (!next || (paddleY - b.y) / b.vy < (paddleY - next.y) / next.vy)) next = b
      if (next) {
        const max = speed * 1.8 * dt
        paddleX += Math.max(-max, Math.min(max, next.x - paddleX))
      }
    }
    paddleX = Math.max(paddleW / 2, Math.min(width - paddleW / 2, paddleX))
  }

  function tick(now: number) {
    const dt = Math.min(0.033, (now - last) / 1000)
    last = now
    movePaddle(dt)
    sinceHit += dt
    // 切成小步，球速再快也不會穿過磚塊
    const steps = Math.max(1, Math.ceil((speed * dt) / 4))
    for (const b of balls) {
      if (b.wait > 0) {
        b.wait -= dt
        if (b.wait <= 0) {
          b.wait = 0
          serve(b)
        }
        continue
      }
      for (let i = 0; i < steps && b.wait <= 0; i++) stepBall(b, dt / steps)
    }
    draw()
    // 磚塊打光後不停，球繼續彈，按「重來」才重新排磚
    frame = requestAnimationFrame(tick)
  }

  function reset() {
    sinceHit = 0
    for (const k of bricks) {
      k.alive = true
      delete k.el.dataset.gone
    }
    balls.forEach((b, i) => (b.wait = 1.2 + i * 1.2))
    draw()
  }

  const observer = new ResizeObserver(measure)
  observer.observe(arena)
  measure()
  reset()

  return {
    play() {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    },
    pause() {
      cancelAnimationFrame(frame)
      frame = 0
    },
    reset,
    /** 傳 null 表示指標離開，交還自動操作 */
    point(x: number | null) {
      pointerX = x
    },
    key(dir: -1 | 0 | 1) {
      keyDir = dir
    },
    destroy() {
      cancelAnimationFrame(frame)
      observer.disconnect()
    },
  }
}

export type Breakout = ReturnType<typeof createBreakout>
