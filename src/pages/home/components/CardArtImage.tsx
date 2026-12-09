const animations = import.meta.glob<string>('../assets/cards/chibi/animated/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

interface Props {
  id: string
  src: string
  animate?: boolean
}

/** 真正的動畫 WebP；減少動態或牌庫中的卡改載靜態原畫。 */
export default function CardArtImage({ id, src, animate = true }: Props) {
  const animated = animations[`../assets/cards/chibi/animated/${id}.webp`]

  return (
    <picture className="block h-full w-full">
      {animate && animated && (
        <source media="(prefers-reduced-motion: no-preference)" srcSet={animated} />
      )}
      <img src={src} alt="" draggable={false} width={750} height={1050} className="h-full w-full object-cover" />
    </picture>
  )
}
