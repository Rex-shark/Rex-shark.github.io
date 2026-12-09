import type { Ref } from 'react'
import { FACE_W, type Mat } from '../layout'
import CardBack from './CardBack'

interface Props {
  mat: Mat
  /** 手牌卡寬（場上的卡依 mat.cardScale 縮小） */
  cardW: number
  count: number
  onOpen: () => void
  /** 卡片放回牌庫、關掉挑牌面板時，Home 把焦點移到這顆按鈕 */
  ref?: Ref<HTMLButtonElement>
}

/** 牌庫：右下角疊起來的卡背＋剩餘張數；點一下打開挑牌面板（不是隨機抽） */
export default function DeckPile({ mat, cardW, count, onOpen, ref }: Props) {
  const w = cardW * mat.cardScale
  const h = w * 1.4
  // 疊幾層卡背：張數越多越厚，最多 3 層
  const layers = Math.min(count, 3)

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      disabled={count === 0}
      aria-label={count > 0 ? `牌庫，剩 ${count} 張，點開挑牌` : '牌庫，沒有牌了'}
      title={count > 0 ? '點開牌庫挑牌' : '牌庫沒有牌了'}
      className="deck-pile group absolute z-[8] cursor-pointer rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deck-accent disabled:cursor-default"
      style={{ left: mat.deck.cx - w / 2, top: mat.deck.cy - h / 2, width: w, height: h }}
    >
      {Array.from({ length: layers }, (_, i) => {
        // 最上面那張（i = layers - 1）在原位，底下的往右下錯開，像一疊牌
        const off = (layers - 1 - i) * 2.5
        return (
          <span
            key={i}
            className="absolute transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
            style={{ left: off, top: off, transitionDelay: `${(layers - 1 - i) * 30}ms` }}
          >
            <span className="block" style={{ transform: `scale(${w / FACE_W})`, transformOrigin: '0 0' }}>
              <CardBack />
            </span>
          </span>
        )
      })}
      {count === 0 && <span className="grid h-full w-full place-items-center text-[11px] font-semibold text-deck-muted">牌庫空了</span>}
      <span className="deck-count absolute -right-2 -bottom-2 z-[1] grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs font-extrabold tabular-nums">
        {count}
      </span>
    </button>
  )
}
