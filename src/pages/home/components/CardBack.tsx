import backImg from '../assets/card-back.webp'
import { FACE_H, FACE_W } from '../layout'

/**
 * 卡背：和 CardFace 同一套卡框（172 × 241 設計稿，外層等比縮放），框內鋪滿卡背插畫。
 * 卡背插畫上下對稱（轉 180° 一樣），Codex image_gen 生成，沿用 Chibi 卡圖的灰藍配色與鯊魚徽章。
 */
export default function CardBack() {
  return (
    <div className="card-frame card-back relative" style={{ width: FACE_W, height: FACE_H }} aria-hidden="true">
      <img src={backImg} alt="" draggable={false} width={750} height={1050} className="absolute inset-[5.5px] h-[calc(100%-11px)] w-[calc(100%-11px)] rounded-[10px] object-cover" />
    </div>
  )
}
