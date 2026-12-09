import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FACE_W } from '../layout'
import { cardTitle, type CardData } from '../content/cards'
import CardFace from './CardFace'

interface Props {
  /** 牌庫裡的卡（依牌組編號排） */
  cards: CardData[]
  cardNo: (card: CardData) => number
  narrow: boolean
  onPick: (id: string) => void
  onClose: () => void
}

/**
 * 點牌庫打開的挑牌面板：攤開牌庫裡剩下的牌（正面），點一張就加入手牌。
 * 面板不會自動關，可以連續挑；挑光了才自動關掉（由 Home 處理）。
 */
export default function DeckPicker({ cards, cardNo, narrow, onPick, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const w = narrow ? 104 : 140

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[400] grid place-items-center p-3 sm:p-6"
      initial={{ backgroundColor: 'rgba(10,12,16,0)' }}
      animate={{ backgroundColor: 'rgba(10,12,16,0.62)' }}
      exit={{ backgroundColor: 'rgba(10,12,16,0)' }}
      onPointerDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="deck-picker-title"
        className={`inspect-frame flex max-h-full w-full max-w-[760px] flex-col overflow-hidden ${narrow ? 'is-narrow' : ''}`}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98, transition: { duration: 0.18 } }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      >
        <div className={`flex max-h-[inherit] min-h-0 flex-col bg-deck-surface text-deck-fg ${narrow ? 'rounded-[10px]' : 'rounded-[18px]'}`}>
          <header className="relative z-10 flex h-14 shrink-0 items-center gap-3 px-4 shadow-[0_6px_14px_var(--header-shadow)]">
            <div className="min-w-0 flex-1">
              <p id="deck-picker-title" className="truncate text-base font-bold tracking-[-0.02em]">
                牌庫 <span className="text-deck-muted tabular-nums">剩 {cards.length} 張</span>
              </p>
              <p className="truncate text-xs text-deck-muted">點一張加入手牌，可以連續挑</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="關閉牌庫"
              className="soft-pill shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-shadow hover:shadow-[var(--raise-sm)] focus-visible:outline-2 focus-visible:outline-deck-accent active:shadow-[var(--press-sm)]"
            >
              關閉 ✕
            </button>
          </header>

          <ul className="flex min-h-0 flex-1 flex-wrap content-start justify-center gap-4 overflow-y-auto p-5 sm:p-6">
            <AnimatePresence initial={false}>
              {cards.map((card) => (
                <motion.li
                  key={card.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, y: 30, transition: { duration: 0.2 } }}
                >
                  <button
                    type="button"
                    onClick={() => onPick(card.id)}
                    aria-label={`加入手牌：${cardTitle(card)}`}
                    className="block cursor-pointer rounded-[14px] transition-transform duration-150 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deck-accent active:translate-y-0"
                    style={{ width: w, height: w * 1.4 }}
                  >
                    <span className="block" style={{ transform: `scale(${w / FACE_W})`, transformOrigin: '0 0' }}>
                      <CardFace card={card} no={cardNo(card)} glow="playable" />
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </motion.div>
    </motion.div>
  )
}
