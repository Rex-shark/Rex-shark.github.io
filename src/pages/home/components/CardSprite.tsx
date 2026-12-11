import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion'
import CardBack from './CardBack'
import CardFace from './CardFace'
import { FACE_W, type Pose } from '../layout'
import { cardTitle, type CardData } from '../content/cards'

/** 正反翻面的時間（秒） */
const FLIP_S = 0.5

export type CardMode = 'hand' | 'hovered' | 'dragging' | 'field' | 'deck'

interface Props {
  card: CardData
  no: number
  pose: Pose
  z: number
  mode: CardMode
  cardW: number
  cardH: number
  /** 開場發牌的起點（牌庫） */
  dealFrom: { x: number; y: number }
  /** 開場發牌的延遲；發完後為 0 */
  delay: number
  /** 開場發牌：從牌庫背面朝上飛出，一邊飛一邊翻成正面 */
  dealFaceDown?: boolean
  onPointerDown: (e: PointerEvent<HTMLDivElement>) => void
  onHover: (on: boolean) => void
  /** 手牌：放上場；場上的卡：放大查看 */
  onPlay: () => void
  /** 場上的卡按 Delete / Backspace 收回手牌 */
  onReturn: () => void
  /** 手牌按 Delete / Backspace 放回牌庫 */
  onToDeck: () => void
  /** 放大查看中：場上的這張先藏起來，看起來像是它本身翻過去 */
  hidden?: boolean
}

/** 一張卡片的「位置層」：同一張卡在手牌、拖曳、牌桌之間移動時都是同一個元素，直接飛過去 */
export default function CardSprite({ card, no, pose, z, mode, cardW, cardH, dealFrom, delay, onPointerDown, onHover, onPlay, onReturn, onToDeck, dealFaceDown = false, hidden = false }: Props) {
  const x = useMotionValue(dealFrom.x)
  const y = useMotionValue(dealFrom.y)
  // 依水平速度擺動：拖著卡甩動時卡片會跟著傾斜，停下來回正
  const vx = useVelocity(x)
  const swing = useSpring(useTransform(vx, [-2400, 0, 2400], [-16, 0, 16]), { stiffness: 320, damping: 22 })
  // 滑鼠停在卡上時，卡面跟著游標做 3D 傾斜
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const dragging = mode === 'dragging'
  // 在牌庫裡：背面朝上、疊在牌庫格上，飛到位後淡出（牌庫格由 DeckPile 畫）；不能點也不能 Tab 到
  const inDeck = mode === 'deck'

  // 剛從放大查看關掉時，等翻面動畫跑完才讓場上這張出現；其他情況（例如從牌庫抽出）馬上出現
  const [seen, setSeen] = useState({ hidden, inDeck, revealDelay: 0 })
  if (seen.hidden !== hidden || seen.inDeck !== inDeck) {
    setSeen({ hidden, inDeck, revealDelay: seen.hidden && !hidden ? 0.25 : 0 })
  }
  const opacity = hidden
    ? { duration: 0.08 }
    : inDeck
      ? // 等翻面（FLIP_S）跑完、卡背落在牌庫疊上再淡出
        { duration: 0.18, delay: FLIP_S + 0.12 }
      : { duration: 0.12, delay: seen.revealDelay }

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (mode !== 'hovered' || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ rx: -py * 16, ry: px * 18 })
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onPlay()
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      if (mode === 'field') onReturn()
      else onToDeck()
    }
  }

  const follow = { type: 'spring' as const, stiffness: 1400, damping: 70, mass: 0.35 }
  const settle = { type: 'spring' as const, stiffness: 240, damping: 24, delay }
  // 回牌庫：飛行時間和翻面一樣長，卡片在空中邊飛邊翻，落到牌庫時剛好背面朝上
  const toDeck = { duration: FLIP_S, ease: [0.4, 0, 0.2, 1] as const, delay }

  return (
    <motion.div
      role="button"
      data-card-id={card.id}
      data-card-mode={mode}
      data-card-hidden={hidden || undefined}
      tabIndex={hidden || inDeck ? -1 : 0}
      // 牌庫裡的卡用 inert（不是 aria-hidden）：焦點不會留在看不見的卡上，輔助技術也讀不到
      inert={inDeck}
      aria-label={mode === 'field' ? `查看：${cardTitle(card)}` : `打出卡片：${cardTitle(card)}`}
      className={`absolute top-0 left-0 touch-none outline-none select-none ${inDeck ? 'pointer-events-none' : dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{ x, y, width: cardW, height: cardH, zIndex: z }}
      animate={{ x: pose.cx - cardW / 2, y: pose.cy - cardH / 2, rotate: pose.rotate, scale: pose.scale, opacity: hidden || inDeck ? 0 : 1 }}
      transition={dragging ? { x: follow, y: follow, rotate: settle, scale: settle } : inDeck ? { ...toDeck, opacity } : { ...settle, opacity }}
      onPointerDown={onPointerDown}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onHover(true)}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return
        onHover(false)
        setTilt({ rx: 0, ry: 0 })
      }}
      onPointerMove={onMove}
      // 只有鍵盤 Tab 過來才當作停留；手機點一下也會觸發 focus，不能讓卡片因此放大
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && onHover(true)}
      onBlur={() => onHover(false)}
      onKeyDown={onKeyDown}
    >
      <motion.div className="h-full w-full" style={{ rotate: swing }}>
        <div className={mode === 'hand' ? 'card-bob' : ''} style={{ animationDelay: `${-no * 0.53}s` }}>
          <div
            className="transition-transform duration-150 ease-out"
            style={
              {
                transform: `perspective(700px) rotateX(${mode === 'hovered' ? tilt.rx : 0}deg) rotateY(${mode === 'hovered' ? tilt.ry : 0}deg)`,
                // 給所有卡圖做微量視差用（-0.5～0.5）
                '--tilt-x': mode === 'hovered' ? tilt.ry / 18 : 0,
                '--tilt-y': mode === 'hovered' ? -tilt.rx / 16 : 0,
              } as CSSProperties
            }
          >
            {/* 翻牌：正面與卡背背對背，在牌庫裡轉成背面朝上；從牌庫抽出時一路翻回正面 */}
            <motion.div
              className="relative"
              style={{ width: cardW, height: cardH, transformStyle: 'preserve-3d', transformPerspective: 900 }}
              initial={{ rotateY: inDeck || dealFaceDown ? 180 : 0 }}
              animate={{ rotateY: inDeck ? 180 : 0 }}
              transition={{ duration: FLIP_S, ease: 'easeInOut' as const, delay: delay + (dealFaceDown ? 0.15 : 0) }}
            >
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <div style={{ transform: `scale(${cardW / FACE_W})`, transformOrigin: '0 0' }}>
                  <CardFace card={card} no={no} glow={mode === 'field' ? 'played' : 'playable'} animate={!hidden && !inDeck && !dragging} />
                </div>
              </div>
              <div className="absolute inset-0 [backface-visibility:hidden]" style={{ transform: 'rotateY(180deg)' }}>
                <div style={{ transform: `scale(${cardW / FACE_W})`, transformOrigin: '0 0' }}>
                  <CardBack />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
