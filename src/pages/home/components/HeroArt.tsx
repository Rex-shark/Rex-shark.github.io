import heroImg from '../assets/cards/chibi/intro.webp'

/**
 * Chibi 英雄卡使用 5:7 直式原畫，微動、視差及閃卡由 CardFace 統一處理。
 * 舊版人物、背景和眨眼貼片座標只適用於舊插畫，不能疊到新角色上。
 * 微動只作用在原畫，下方卡名與說明維持穩定；減少動態時停用。
 */
export default function HeroArt() {
  return (
    <img
      src={heroImg}
      alt=""
      width={750}
      height={1050}
      draggable={false}
      className="h-full w-full object-cover"
    />
  )
}
