import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, Check, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * lumi-chat-room 介紹頁。資料一律取自 spec/projects/lumi-chat-room.md。
 * 配色、圓角與字體沿用該專案的「Lumi Soft」（淡紫底、奶油白、Lumi 的蜜桃色泡泡；粉圓體）。
 */

const REPO = 'https://github.com/Rex-shark/lumi-chat-room-public'
const IMG = '/projects/lumi-chat-room'

const HEADING = { fontFamily: '"Varela Round", "Huninn", "Noto Sans TC", sans-serif' }
const BODY = { fontFamily: '"Nunito Sans", "Huninn", "Noto Sans TC", sans-serif' }

const FOCUS = 'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cc4]'
const TEXT_LINK = cn('text-[#6a4bb0] underline decoration-[#6a4bb0]/40 underline-offset-4 transition-colors hover:decoration-[#6a4bb0]', FOCUS)
const H2 = 'text-balance text-[1.7rem] leading-snug sm:text-4xl'
const SHOT = 'w-full rounded-[20px] border border-[#e4deec]'

interface Talk {
  id: string
  chip: string
  /** 訊息上方的標籤；對所有人不另加標籤 */
  label?: string
  who: string
  text: string
  bubble: string
  reply?: { label?: string; text: string }
  result: string
}

/** 前兩段取自 room.webp 裡的實際對話，旁白那則是示意 */
const TALKS: Talk[] = [
  {
    id: 'all',
    chip: '對所有人',
    who: '小雨',
    text: '今天的天空是粉紅色的耶！',
    bubble: 'bg-white',
    reply: { text: '哇，真的耶！粉紅色的天空看起來好夢幻喔，感覺像是走進了童話世界一樣～✨' },
    result: 'Lumi 聽得到。想說話才開口，沒她的事就安靜。',
  },
  {
    id: 'lumi',
    chip: '對 Lumi',
    label: '對 Lumi',
    who: '阿澈',
    text: '隔天黃昏，我們又回到海邊看夕陽了，Lumi 開心嗎？',
    bubble: 'bg-[#efe8fb]',
    reply: { label: 'Lumi 對 阿澈', text: '當然超級開心的呀！看到這麼美的夕陽，感覺心情都變得超好喔～✨' },
    result: '有人點名，Lumi 一定回應。',
  },
  {
    id: 'aside',
    chip: '旁白',
    label: '旁白',
    who: '小雨',
    text: '我去倒杯水，馬上回來。',
    bubble: 'bg-[#f2f0f5] text-[#5e5873]',
    result: '旁白是劇情外的話，Lumi 看不到，之後也不會提起。',
  },
]

const TURN = [
  { title: '等大家說完', desc: '最後一則新訊息之後等 2 秒，最久等 5 秒。連續的幾句會合在一起看。' },
  { title: '一次看完', desc: '讀最近 30 則劇情內的對話，知道誰對誰說，也記得自己說過什麼。' },
  { title: '決定要不要開口', desc: '她可以選擇不說話。這批訊息裡有人點名她，就一定回應。' },
  { title: '逐字說出來', desc: '全房看到同一個泡泡逐字出現。途中失敗就收掉半句話，聊天照常。' },
]

const RULES = [
  { title: '不用註冊', desc: '取個暱稱就能開房，或用房號、邀請連結加入。' },
  { title: '最多 10 位真人', desc: 'Lumi 一直都在，不佔名額，也不會變成房主。' },
  { title: '斷線會等你', desc: '2 分鐘內回來，位置還在，漏掉的訊息會補上。' },
  { title: '沒人就關房', desc: '沒有人在線滿 10 分鐘，或開房滿 24 小時，房間就會關閉。' },
  { title: '關房就刪除', desc: '訊息、場景圖和語音只在房間開著時保存。' },
  { title: '附管理後台', desc: '管理帳號與權限、監控與關閉房間、看用量統計，但看不到任何對話內容。' },
]

const DECISIONS = [
  { title: '對話不留存', desc: '考慮過保留 30 天，後來否決。代價是關房後沒有歷史紀錄，也無法審查內容。' },
  { title: '安全底線寫在後端', desc: '角色設定、場景文字、成員的話都放在隔離的區段，改不動底線。內容分級由部署設定決定，預設全年齡。' },
  { title: '有簡體才轉繁體', desc: '提示詞擋不住模型偶爾冒出簡體。系統逐段檢查，只轉有簡體字的那一段，才不會改壞原本正確的「里長」「法律程序」。' },
  { title: '有人要聽才合成語音', desc: '同一台機器還要跑 Ollama 和 ComfyUI，不替沒人聽的訊息佔用。' },
  { title: '測試不連真的模型', desc: '用照腳本回答的假模型，和可以快轉的時鐘。真模型只在手動驗收時用。' },
]

const STACK = [
  { layer: '後端', items: 'Java 25、Spring Boot 4.1、Spring AI 2.0、WebSocket + STOMP' },
  { layer: '資料', items: 'Redis 存房間狀態，PostgreSQL 16 存後台帳號與權限' },
  { layer: '前端', items: 'React 19、TypeScript、Vite 8、Tailwind CSS 4、WebGL2' },
  { layer: '模型', items: 'Ollama（預設）或 Google Gemini' },
  { layer: '選用', items: 'ComfyUI 畫背景圖，BlueMagpie-TTS 合成語音。沒開也能聊天' },
  { layer: '測試', items: 'JUnit 5、Testcontainers、Vitest' },
]

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

/** 切換說話對象，看 Lumi 會怎麼做（重現專案裡的泡泡樣式，不會連到模型） */
function TalkDemo() {
  const [id, setId] = useState(TALKS[0].id)
  const talk = TALKS.find((t) => t.id === id) ?? TALKS[0]
  return (
    <div className="rounded-[20px] bg-[#e7dff5] p-4 sm:p-8">
      <div role="group" aria-label="選擇說話的對象" className="flex flex-wrap gap-2">
        {TALKS.map((t) => {
          const on = t.id === id
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setId(t.id)}
              className={cn(
                'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cc4]',
                on ? 'border-[#7c5cc4] bg-[#7c5cc4] text-white' : 'border-[#c9c0d6] bg-white text-[#5e5873] hover:border-[#7c5cc4]',
              )}
            >
              {on && <Check className="size-4" aria-hidden="true" />}
              {t.chip}
            </button>
          )
        })}
      </div>

      <div aria-live="polite" className="mt-6 flex min-h-[21rem] flex-col sm:min-h-[17.5rem]">
        <div className="max-w-[34rem]">
          <p className="mb-1 text-[13px] text-[#5e5873]">{talk.who}</p>
          <div className={cn('w-fit rounded-[18px] px-4 py-3 leading-7', talk.bubble)}>
            {talk.label && <BubbleLabel>{talk.label}</BubbleLabel>}
            {talk.text}
          </div>
        </div>
        {talk.reply ? (
          <div className="mt-4 max-w-[34rem] self-end">
            <p className="mb-1 text-right text-[13px] text-[#5e5873]">Lumi</p>
            <div className="rounded-[18px] bg-[#fff0e6] px-4 py-3 leading-7">
              {talk.reply.label && <BubbleLabel>{talk.reply.label}</BubbleLabel>}
              {talk.reply.text}
            </div>
          </div>
        ) : (
          <p className="mt-6 inline-flex items-center gap-2 self-end text-sm text-[#5e5873]">
            <EyeOff className="size-4" aria-hidden="true" />
            Lumi 沒有看到這一則
          </p>
        )}
        <p className="mt-auto pt-6 leading-7 font-semibold text-[#4a3385]">{talk.result}</p>
      </div>
    </div>
  )
}

function BubbleLabel({ children }: { children: string }) {
  return (
    <span className="flex items-center gap-1 text-[13px] font-semibold text-[#6a4bb0]">
      <ArrowRight className="size-3.5" aria-hidden="true" />
      {children}
    </span>
  )
}

export default function LumiChatRoom() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-[#fff9f3] text-[#2e2a3d] antialiased selection:bg-[#7c5cc4] selection:text-white" style={BODY}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Huninn&family=Nunito+Sans:wght@400;600&family=Varela+Round&display=swap"
      />

      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 text-[15px] sm:px-8" aria-label="頁面導覽">
        <Link to="/" className={cn('inline-flex min-h-11 items-center gap-2 text-[#5e5873] transition-colors hover:text-[#2e2a3d]', FOCUS)}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          返回首頁
        </Link>
        <a href={REPO} target="_blank" rel="noopener noreferrer" className={cn('inline-flex min-h-11 items-center gap-2 text-[#5e5873] transition-colors hover:text-[#2e2a3d]', FOCUS)}>
          <GithubIcon className="size-4" />
          GitHub
        </a>
      </nav>

      <main className="mx-auto max-w-5xl px-5 pb-24 sm:px-8 sm:pb-32">
        <header className="pt-8 sm:pt-14">
          <h1 className="text-[2.6rem] leading-tight text-[#6a4bb0] sm:text-7xl" style={HEADING}>
            lumi-chat-room
          </h1>
          <p className="mt-5 max-w-[34em] text-lg leading-8 text-[#5e5873] sm:text-xl sm:leading-9">
            多人即時聊天室，房裡有一位 AI 夥伴 Lumi。她會看氣氛加入對話、附上符合情緒的圖、跟著劇情換場景，也能把自己說的話唸出來。預設用本機的模型，對話在關房時刪除。
          </p>
          <figure className="mt-10">
            <img
              src={`${IMG}/room.webp`}
              width={1600}
              height={1000}
              alt="房間主畫面：左邊是海邊夕陽場景裡的對話，右邊是 Lumi 的動態形象和成員列表"
              className={SHOT}
            />
            <figcaption className="mt-3 text-sm leading-6 text-[#5e5873]">背景的夕陽是 Lumi 換場景之後，由本機的 ComfyUI 畫的。</figcaption>
          </figure>
        </header>

        <section className="pt-20 sm:pt-28" aria-labelledby="talk">
          <h2 id="talk" className={H2} style={HEADING}>
            她是成員，不是客服
          </h2>
          <p className="mt-3 mb-7 max-w-[42em] leading-7 text-[#5e5873]">Lumi 不會每句都接。換個說話的對象，看看她會怎麼做。</p>
          <TalkDemo />
        </section>

        <section className="pt-20 sm:pt-28" aria-labelledby="turn">
          <h2 id="turn" className={H2} style={HEADING}>
            從你說完，到她開口
          </h2>
          <p className="mt-3 max-w-[42em] leading-7 text-[#5e5873]">
            前一版是每則訊息呼叫一次模型，人一多，回應就會積壓，順序也跟著亂。這一版改成回合制：同一間房一次只進行一個回合，每分鐘最多 6 段。
          </p>
          <ol className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {TURN.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#efe8fb] text-[#6a4bb0]" style={HEADING} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg leading-9 font-semibold">{s.title}</h3>
                  <p className="leading-7 text-[#5e5873]">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pt-20 sm:pt-28" aria-labelledby="scene">
          <h2 id="scene" className={H2} style={HEADING}>
            說要去夜市，房間就變成夜市
          </h2>
          <div className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-2">
            <figure>
              <img src={`${IMG}/scene.webp`} width={1600} height={1112} loading="lazy" alt="場景換成夜市，背景是燈火通明的街道，Lumi 說想先去逛炸雞攤" className={SHOT} />
              <figcaption className="mt-4 leading-7 text-[#5e5873]">
                <strong className="block text-lg font-semibold text-[#2e2a3d]">跟著劇情換場景</strong>
                場景文字立刻更新，背景圖畫好才換上。連續換了幾次，只畫最新的那一個。
              </figcaption>
            </figure>
            <figure>
              <img src={`${IMG}/emotion.webp`} width={1600} height={1112} loading="lazy" alt="Lumi 說最喜歡草莓冰淇淋，附上一張開心揮手的圖，右邊的動態形象也跟著微笑" className={SHOT} />
              <figcaption className="mt-4 leading-7 text-[#5e5873]">
                <strong className="block text-lg font-semibold text-[#2e2a3d]">附上符合情緒的圖</strong>
                依 16 種情緒和 17 種情境挑一張。同一間房不會連續兩次出現同一張。
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="mt-20 grid items-center gap-x-14 gap-y-10 rounded-[20px] bg-[#e7dff5] px-6 py-10 sm:mt-28 sm:px-12 sm:py-14 md:grid-cols-[1fr_15rem]" aria-labelledby="alive">
          <div>
            <h2 id="alive" className={H2} style={HEADING}>
              會看你，也會說話
            </h2>
            <dl className="mt-6 space-y-5 leading-7">
              <div>
                <dt className="text-lg font-semibold">動態形象</dt>
                <dd className="text-[#4f4963]">Lumi 會看向滑鼠，輸入時露出思考的樣子，附圖時換成同樣的表情。不需要攝影機或麥克風。</dd>
              </div>
              <div>
                <dt className="text-lg font-semibold">語音</dt>
                <dd className="text-[#4f4963]">
                  按一下就唸出那則訊息，嘴巴跟著聲音開合。聲音來自另一個作品{' '}
                  <Link to="/projects/blue-magpie-tts" className={cn('whitespace-nowrap', TEXT_LINK)}>
                    藍鵲工作台
                  </Link>
                  。
                </dd>
              </div>
              <div>
                <dt className="text-lg font-semibold">跑不動也沒關係</dt>
                <dd className="text-[#4f4963]">引擎和 2.7 MB 的圖層用到才下載。瀏覽器不支援，或系統設定要減少動態時，改顯示靜止的圖。</dd>
              </div>
            </dl>
          </div>
          <img
            src={`${IMG}/mobile.webp`}
            width={780}
            height={1688}
            loading="lazy"
            alt="手機版的房間：Lumi 的動態形象在對話上方，場景是夜市"
            className="mx-auto w-full max-w-[15rem] rounded-[20px]"
          />
        </section>

        <section className="pt-20 sm:pt-28" aria-labelledby="rules">
          <h2 id="rules" className={H2} style={HEADING}>
            房間怎麼運作
          </h2>
          <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {RULES.map((r) => (
              <div key={r.title} className="border-t border-[#c9c0d6] py-5">
                <dt className="text-lg font-semibold">{r.title}</dt>
                <dd className="mt-1 leading-7 text-[#5e5873]">{r.desc}</dd>
              </div>
            ))}
          </dl>
          <img src={`${IMG}/lobby.webp`} width={1600} height={800} loading="lazy" alt="大廳：左邊開新房間，右邊用房號加入，都只要填暱稱" className={cn('mt-6', SHOT)} />
        </section>

        <section className="pt-20 sm:pt-28" aria-labelledby="decisions">
          <h2 id="decisions" className={H2} style={HEADING}>
            設計上的取捨
          </h2>
          <dl className="mt-8">
            {DECISIONS.map((d) => (
              <div key={d.title} className="grid gap-x-12 gap-y-1 border-t border-[#c9c0d6] py-5 md:grid-cols-[15rem_1fr]">
                <dt className="leading-7 font-semibold">{d.title}</dt>
                <dd className="leading-7 text-[#5e5873]">{d.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid gap-x-12 gap-y-20 pt-20 sm:pt-28 lg:grid-cols-2">
          <section aria-labelledby="stack" className="min-w-0">
            <h2 id="stack" className={H2} style={HEADING}>
              技術
            </h2>
            <dl className="mt-8">
              {STACK.map((s) => (
                <div key={s.layer} className="flex gap-6 border-t border-[#c9c0d6] py-3.5 leading-7">
                  <dt className="w-10 shrink-0 font-semibold">{s.layer}</dt>
                  <dd className="text-[#5e5873]">{s.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="source" className="min-w-0">
            <h2 id="source" className={H2} style={HEADING}>
              原始碼與授權
            </h2>
            <div className="mt-8 space-y-4 leading-7 text-[#5e5873]">
              <p>在本機執行需要 Java 25、Node.js、Docker 和 Ollama，步驟寫在 README。</p>
              <p>程式以 AGPL-3.0 授權。改過之後架成網站給別人用，要讓使用者拿得到你的原始碼。</p>
              <p>
                動態形象的引擎改寫自{' '}
                <a href="https://github.com/Misakago/langcore-live2d-studio" target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                  LangCore Live2D Studio
                </a>
                。Lumi 的圖像由 AI 生成，不在授權範圍內。
              </p>
            </div>
            <a
              href={REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#7c5cc4] px-6 font-semibold text-white transition-colors hover:bg-[#6a4bb0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cc4]"
            >
              <GithubIcon className="size-5" />
              在 GitHub 上看原始碼
            </a>
          </section>
        </div>
      </main>
    </div>
  )
}
