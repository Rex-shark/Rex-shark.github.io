import { DECK_SLOT, ZONE_ROWS, type Mat } from '../layout'

interface Props {
  mat: Mat
  /** 拖曳中：可以放卡的空格（亮綠框） */
  open?: Set<number>
  /** 拖曳中：放開會落進的那一格（最亮） */
  target?: number
  /** 拖曳中：牌庫格的狀態（可以丟／游標正在上面） */
  deck?: 'open' | 'target'
}

/** 決鬥場地：我方 2 × 5 格（上排怪獸區、下排魔陷區），右下角那格是牌庫；牌庫的卡背疊由 DeckPile 畫在上面 */
export default function DuelField({ mat, open, target, deck }: Props) {
  return (
    <div
      className="duel-mat absolute flex flex-col rounded-2xl"
      style={{ left: mat.left, top: mat.top, width: mat.width, height: mat.height, padding: mat.pad, gap: mat.gap }}
    >
      {ZONE_ROWS.map((row, r) => (
        <div key={r} className="flex" style={{ gap: mat.gap }}>
          {row.map((z, c) => {
            const i = r * row.length + c
            if (i === DECK_SLOT) {
              const deckState = deck === 'target' ? 'is-target' : deck === 'open' ? 'is-open' : ''
              return <div key={c} className={`duel-zone is-deck ${deckState}`} style={{ width: mat.zoneW, height: mat.zoneH }} />
            }
            const state = i === target ? 'is-target' : open?.has(i) ? 'is-open' : ''
            return <div key={c} className={`duel-zone is-${z} ${state}`} style={{ width: mat.zoneW, height: mat.zoneH }} />
          })}
        </div>
      ))}
    </div>
  )
}
