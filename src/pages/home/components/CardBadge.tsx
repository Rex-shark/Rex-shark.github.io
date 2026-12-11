/** 六角紫水晶的切面：[多邊形頂點, 顏色]，左上亮、右下暗 */
const FACETS: [string, string][] = [
  ['15,0 30,8.25 30,24.75 15,33 0,24.75 0,8.25', '#6b4bbd'],
  ['15,0 0,8.25 8,12.2 15,8.5', '#c9b2ff'],
  ['15,0 30,8.25 22,12.2 15,8.5', '#9f80ec'],
  ['0,8.25 0,24.75 8,20.8 8,12.2', '#8a68dc'],
  ['30,8.25 30,24.75 22,20.8 22,12.2', '#4b318f'],
  ['0,24.75 15,33 15,24.5 8,20.8', '#57399f'],
  ['30,24.75 15,33 15,24.5 22,20.8', '#3b2577'],
  ['15,8.5 22,12.2 22,20.8 15,24.5 8,20.8 8,12.2', '#7a59cf'],
]

interface Props {
  /** 羅馬數字單字元或 ★（見 cardBadge） */
  glyph: string
  /** 尺寸與位置（寬高比 30:33） */
  className?: string
}

/**
 * 卡片編號徽章：六角切面紫水晶，不加金邊，只留一圈淡紫亮邊；白字加深紫描邊。
 * 卡面左上角與簡易介紹標頭共用。Rex 2026-12-11 從 DEMO 選定（原本是龍珠橘圓鈕）。
 */
export default function CardBadge({ glyph, className = '' }: Props) {
  return (
    <span className={`card-badge block ${className}`} aria-hidden="true">
      <svg viewBox="0 0 30 33" className="block h-full w-full overflow-visible">
        {FACETS.map(([points, fill]) => (
          <polygon key={points} points={points} fill={fill} />
        ))}
        <polygon points={FACETS[0][0]} fill="none" stroke="#e6dcff" strokeWidth={0.9} strokeOpacity={0.75} />
        <text
          x={15}
          y={16.8}
          fontSize={12.5}
          fontWeight={800}
          fill="#fff"
          stroke="#2c1a63"
          strokeWidth={2.2}
          paintOrder="stroke"
          textAnchor="middle"
          dominantBaseline="central"
        >
          {glyph}
        </text>
      </svg>
    </span>
  )
}
