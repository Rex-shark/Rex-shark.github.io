import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AI_MARKS } from './aiMarks'
import { createBreakout, type Breakout } from './breakout'

/** 每個職稱的磚塊配色（品牌色：午夜藍、海浪青、白） */
const BRICK_COLORS = [
  'border-[#081638] bg-[#081638] text-white',
  'border-[#00d8de] bg-[#00d8de] text-[#081638]',
  'border-[#081638] bg-white text-[#081638]',
]

const BUTTON =
  'inline-flex min-h-11 items-center gap-1.5 rounded-sm px-2 text-sm font-medium text-[#4b5674] transition-colors hover:text-[#081638] focus-visible:outline-2 focus-visible:outline-[#081638]'

interface Props {
  groups: { role: string; skills: string[] }[]
}

/**
 * 職稱與技能做成打磚塊：技能是磚塊，職稱是打不掉的牆，三顆球是三個 AI。
 * 捲到畫面內才開始；沒人操作時自動進行。使用者設定減少動態時不自動開始，要按「開始」。
 * 磚塊消失只是變透明，文字仍在 dl 裡，螢幕閱讀器讀得到完整清單。
 */
export default function SkillBreakout({ groups }: Props) {
  const arenaRef = useRef<HTMLDivElement>(null)
  const paddleRef = useRef<HTMLDivElement>(null)
  const ballRefs = useRef<(HTMLDivElement | null)[]>([])
  const gameRef = useRef<Breakout | null>(null)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const arena = arenaRef.current!
    const game = createBreakout({
      arena,
      paddle: paddleRef.current!,
      balls: AI_MARKS.map((m, i) => ({ el: ballRefs.current[i]!, color: m.color })),
    })
    gameRef.current = game
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(arena)
    return () => {
      io.disconnect()
      game.destroy()
    }
  }, [])

  const running = inView && !paused
  useEffect(() => {
    if (running) gameRef.current?.play()
    else gameRef.current?.pause()
  }, [running])

  function restart() {
    gameRef.current?.reset()
    setPaused(false)
  }

  function onPointer(e: PointerEvent<HTMLDivElement>) {
    gameRef.current?.point(e.clientX - e.currentTarget.getBoundingClientRect().left)
  }
  const releasePointer = () => gameRef.current?.point(null)

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    gameRef.current?.key(e.type === 'keyup' ? 0 : e.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <section aria-label="職稱與技能">
      <div
        ref={arenaRef}
        tabIndex={0}
        role="group"
        aria-label="打磚塊：用左右方向鍵移動底板"
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={releasePointer}
        onPointerCancel={releasePointer}
        onKeyDown={onKey}
        onKeyUp={onKey}
        onBlur={() => gameRef.current?.key(0)}
        className="relative touch-pan-y overflow-hidden border-y border-[#d9deea] select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#081638]"
      >
        <dl className="space-y-6 pt-10 md:space-y-3">
          {groups.map((g, i) => (
            <div key={g.role} className="grid gap-x-10 gap-y-3 md:grid-cols-[17rem_1fr]">
              <dt className="text-2xl leading-11 font-semibold tracking-[-0.02em]">
                <span data-solid className="inline-block">
                  {g.role}
                </span>
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.skills.map((s) => (
                  <span
                    key={s}
                    data-brick
                    className={cn(
                      'grid h-11 grow place-items-center rounded-[3px] border px-3 text-[15px] font-medium whitespace-nowrap',
                      'data-gone:scale-90 data-gone:border-(--hit) data-gone:bg-(--hit) data-gone:text-white data-gone:opacity-0 data-gone:transition-[opacity,scale] data-gone:delay-100 data-gone:duration-500 data-gone:ease-out',
                      BRICK_COLORS[i % BRICK_COLORS.length],
                    )}
                  >
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        {/* 球的活動空間 */}
        <div className="h-60 sm:h-72" />

        <div aria-hidden="true">
          {AI_MARKS.map((m, i) => (
            <div
              key={m.name}
              ref={(el) => {
                ballRefs.current[i] = el
              }}
              className="absolute top-0 left-0 grid size-9 place-items-center rounded-full text-white will-change-transform sm:size-10"
              style={{ backgroundColor: m.color }}
            >
              <svg viewBox={m.viewBox} style={{ width: m.size, height: m.size }} fill="currentColor">
                {m.paths.map((d) => (
                  <path key={d} d={d} fillRule="evenodd" />
                ))}
              </svg>
            </div>
          ))}
          <div ref={paddleRef} className="absolute top-0 left-0 h-2.5 w-28 rounded-full bg-[#081638] will-change-transform sm:w-36" />
        </div>
      </div>

      <div className="-mr-2 flex justify-end pt-2">
        <button type="button" className={BUTTON} onClick={() => setPaused((p) => !p)}>
          {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          {paused ? '開始' : '暫停'}
        </button>
        <button type="button" className={BUTTON} onClick={restart}>
          <RotateCcw className="size-4" aria-hidden="true" />
          重來
        </button>
      </div>
    </section>
  )
}
