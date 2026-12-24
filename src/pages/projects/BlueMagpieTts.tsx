import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * 藍鵲工作台介紹頁。資料一律取自 spec/projects/blue-magpie-tts.md。
 * 配色與字體沿用該專案（取自台灣藍鵲：尾羽白、頭黑、翅膀藍、嘴喙紅、眼睛黃；稿面用霞鶩文楷 TC）。
 */

const REPO = 'https://github.com/Rex-shark/blue-magpie-tts'
const MODEL_REPO = 'https://github.com/OpenFormosa/BlueMagpie-TTS-v2'

const KAI = { fontFamily: '"LXGW WenKai TC", "BiauKai", "Kaiti TC", serif' }

const FOCUS = 'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4f9e]'
const TEXT_LINK = cn('text-[#1d4f9e] underline decoration-[#1d4f9e]/40 underline-offset-4 transition-colors hover:decoration-[#1d4f9e]', FOCUS)
const H2 = 'text-3xl leading-tight tracking-[0.02em] sm:text-4xl'

/** 截圖裡那份稿子，注音是模型實際給的讀音；第三欄是跟在後面的標點，不能單獨落在行首 */
const MANUSCRIPT: [string, string, string?][] = [
  ['這', 'ㄓㄟˋ'], ['件', 'ㄐㄧㄢˋ'], ['事', 'ㄕˋ'], ['非', 'ㄈㄟ'], ['常', 'ㄔㄤˊ'], ['重', 'ㄓㄨㄥˋ'], ['要', 'ㄧㄠˋ', '，'],
  ['請', 'ㄑㄧㄥˇ'], ['把', 'ㄅㄚˇ'], ['銀', 'ㄧㄣˊ'], ['行', 'ㄏㄤˊ'], ['的', '˙ㄉㄜ'], ['資', 'ㄗ'], ['料', 'ㄌㄧㄠˋ'],
  ['再', 'ㄗㄞˋ'], ['確', 'ㄑㄩㄝˋ'], ['認', 'ㄖㄣˋ'], ['一', 'ㄧ'], ['次', 'ㄗ', '。'],
]
const WRONG = MANUSCRIPT.findIndex(([ch]) => ch === '次')

const CAPABILITIES = [
  { title: '先看到會怎麼唸', desc: '華語稿子的每個字旁邊，會標出模型實際要唸的注音。讀音和字典不同時會提醒，按一下就能改。' },
  { title: '點字改唸法', desc: '點一個字或拖選幾個字，就能指定讀音、重音、長度和停頓，不用記標記語法。' },
  { title: '選擇聲音', desc: '三種預設聲音：明亮播報、活潑輕快、嚴肅低沉。也可以隨機，或用一句話描述你要的聲音。' },
  { title: '複製聲音', desc: '用 3 到 10 秒的錄音複製聲音。只留下聲音特徵，不保留錄音檔。' },
  { title: '說台語', desc: '輸入台語漢字或台羅，並可指定腔調：臺北、三峽、鹿港、新竹、臺中、臺南、高雄、宜蘭、馬公、金門。' },
  { title: '管理成品', desc: '播放、下載、刪除，或把喜歡的聲音留下來重複使用。' },
]

const ZHUYIN_STEPS = [
  { title: '引擎斷詞、給音素', desc: '呼叫引擎自己的文字前端，取得每個詞的音素。已經指定讀音的字，會像合成時一樣切開。' },
  { title: '查對照表', desc: '安裝時用字典裡「只有一種讀音」的單字投票，反推每組音素是哪個音節，先做成一張表。' },
  { title: '切回每個字', desc: '把一個詞的音素切成和字數一樣多的音節，優先選字典裡有的讀音。切不出來就不標，寧可不標也不標錯。' },
  { title: '和字典比對', desc: '引擎對單字詞常選錯，讀音不在字典裡就提醒。只比音節、不比聲調，避免把變調當成錯。' },
]

const DECISIONS = [
  { title: '所有引擎工作排進同一條執行緒', desc: 'PyTorch、MLX 和文字前端都不能跨執行緒共用，所以載入、讀音預覽、合成都走同一個入口。' },
  { title: '預設聲音用固定種子產生一次', desc: '之後每次都是同一個人在說話，這一步也順便讓模型暖機。' },
  { title: '沒有浮水印就不輸出', desc: '引擎回傳的語音沒帶浮水印時直接報錯，不會產生檔案。' },
  { title: '複製聲音必須先確認同意', desc: '沒確認是自己的聲音或已取得本人同意，後端直接拒絕。錄音放在暫存資料夾，用完就刪。' },
  { title: '錯誤訊息告訴你怎麼改', desc: '引擎的例外會翻成看得懂的說明，例如「台羅拼音讀不懂，請檢查拼法和聲調」。' },
  { title: '安裝腳本可以重複執行', desc: '完成的步驟會略過。官方程式鎖定測試過的版本，環境和模型都裝在專案資料夾裡，刪掉就乾淨。' },
]

const STACK = [
  { layer: '模型', items: 'BlueMagpie-TTS V2（語音合成）、Barbet 1B（文字編碼器）' },
  { layer: '推理', items: 'MLX、PyTorch（MPS）' },
  { layer: '後端', items: 'Python 3.12、FastAPI、uvicorn、ffmpeg' },
  { layer: '前端', items: 'React 19、Vite 8、純 CSS、霞鶩文楷 TC' },
  { layer: '測試', items: 'pytest、node:test' },
]

const COMMANDS = [
  { use: '安裝工具', cmd: 'brew install git node ffmpeg' },
  { use: '安裝 conda', cmd: 'brew install --cask miniforge' },
  { use: '下載專案', cmd: 'git clone https://github.com/Rex-shark/blue-magpie-tts.git' },
  { use: '安裝，可重複執行', cmd: 'cd blue-magpie-tts && bash setup.sh' },
  { use: '啟動', cmd: 'bash start.sh' },
]

const RULES = [
  '只複製自己的聲音，或已取得本人明確同意的聲音。',
  '不要用來冒充他人或機構，也不要用於詐騙或身分驗證。',
  '公開發布時，標示為 AI 合成。',
]

const SOURCES = [
  { name: 'BlueMagpie-TTS V2', href: MODEL_REPO, use: '語音合成引擎與模型', license: 'Apache 2.0' },
  { name: 'Barbet 1B', href: 'https://huggingface.co/OpenFormosa/barbet-1b-structured-sft', use: '文字編碼器', license: 'Apache 2.0' },
  { name: 'Montreal Forced Aligner 華語字典', href: 'https://montreal-forced-aligner.readthedocs.io', use: '詞語讀音、注音對照表', license: 'CC BY 4.0' },
  { name: 'MLX', href: 'https://github.com/ml-explore/mlx', use: 'Apple 晶片加速', license: 'MIT' },
  { name: '霞鶩文楷 TC', href: 'https://github.com/lxgw/LxgwWenkaiTC', use: '稿面字型', license: 'OFL 1.1' },
]

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

/** 專案自己的標誌（frontend/public/magpie.svg） */
function MagpieMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#1d4f9e" />
      <circle cx="15" cy="16" r="8.5" fill="#12151d" />
      <path d="M22.5 13.5 30 16l-7.5 3z" fill="#d23f2a" />
      <circle cx="17.5" cy="14" r="2" fill="#f2c230" />
      <circle cx="17.5" cy="14" r=".9" fill="#12151d" />
    </svg>
  )
}

/** 直排注音：輕聲點在最上面，其他聲調在右側 */
function Zhuyin({ value, wrong }: { value: string; wrong: boolean }) {
  const light = value.startsWith('˙')
  const tone = /[ˊˇˋ]$/.exec(value)?.[0]
  const letters = value.replace(/[˙ˊˇˋ]/g, '')
  return (
    <span className={cn('relative flex w-[1.5em] flex-col items-center text-[0.36em] leading-[1.02]', wrong ? 'text-[#8a5a00]' : 'text-[#4a5160]')}>
      {light && <span className="-mb-[0.45em]">˙</span>}
      {[...letters].map((l, i) => (
        <span key={i}>{l}</span>
      ))}
      {tone && <span className="absolute top-1/2 left-[1.12em] -translate-y-[0.85em]">{tone}</span>}
    </span>
  )
}

/** 可以動手的稿面：重現截圖裡「次」唸錯、改用字典讀音的過程（只示範標注，不會發出聲音） */
function Manuscript() {
  const [fixed, setFixed] = useState(false)
  return (
    <div>
      <div className="rounded-lg border border-[#14171f]/10 bg-[#fcfdfe] px-5 py-7 sm:px-10 sm:py-10">
        <p className="flex flex-wrap gap-x-1 gap-y-4 text-[2.1rem] leading-none sm:gap-x-2 sm:text-[2.75rem]" style={KAI}>
          <span className="sr-only">{MANUSCRIPT.map(([ch, , punct]) => ch + (punct ?? '')).join('')}</span>
          {MANUSCRIPT.map(([ch, reading, punct], i) => {
            const wrong = i === WRONG && !fixed
            const value = i === WRONG && fixed ? 'ㄘˋ' : reading
            return (
              <span key={i} aria-hidden="true" className="flex items-center">
                <span className={cn('flex min-h-[1.35em] items-center border-b-2 border-dotted pb-1', wrong ? 'border-[#e0a92e]' : 'border-transparent')}>
                  {ch}
                  <Zhuyin value={value} wrong={wrong} />
                </span>
                {punct}
              </span>
            )
          })}
        </p>
      </div>
      <div className="mt-4 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2 text-[15px]">
        <p aria-live="polite" className={fixed ? 'text-[#4a5160]' : 'text-[#8a5a00]'}>
          {fixed ? '「次」改唸 ㄘˋ 了' : '「次」的讀音和字典不同'}
        </p>
        <button
          type="button"
          onClick={() => setFixed((v) => !v)}
          className={cn('min-h-11 cursor-pointer font-medium', TEXT_LINK)}
        >
          {fixed ? '改回模型的讀音' : '改用字典讀音'}
        </button>
      </div>
    </div>
  )
}

export default function BlueMagpieTts() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-[#f3f5f8] font-sans text-[#14171f] antialiased selection:bg-[#1d4f9e] selection:text-white">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC&display=swap" />

      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 text-[15px] sm:px-8" aria-label="頁面導覽">
        <Link to="/" className={cn('inline-flex min-h-11 items-center gap-2 text-[#4a5160] transition-colors hover:text-[#14171f]', FOCUS)}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          返回首頁
        </Link>
        <a href={REPO} target="_blank" rel="noopener noreferrer" className={cn('inline-flex min-h-11 items-center gap-2 text-[#4a5160] transition-colors hover:text-[#14171f]', FOCUS)}>
          <GithubIcon className="size-4" />
          GitHub
        </a>
      </nav>

      <main className="mx-auto max-w-5xl px-5 pb-24 sm:px-8 sm:pb-32">
        <header className="pt-10 sm:pt-16">
          <div className="flex items-center gap-4 sm:gap-6">
            <MagpieMark className="size-14 shrink-0 sm:size-20" />
            <h1 className="text-5xl leading-none tracking-[0.04em] sm:text-7xl" style={KAI}>
              藍鵲工作台
            </h1>
          </div>
          <p className="mt-7 max-w-[34em] text-lg leading-8 text-[#4a5160] sm:text-xl sm:leading-9">
            在 Mac 上用瀏覽器操作台灣藍鵲語音合成模型，能說台灣華語、台語和中英夾雜。語音全部在自己的電腦上產生，不會上傳。
          </p>
          <p className="mt-4 max-w-[42em] text-[15px] leading-7 text-[#4a5160]">
            這是非官方的操作介面。語音模型{' '}
            <a href={MODEL_REPO} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
              BlueMagpie-TTS V2
            </a>{' '}
            由 OpenFormosa 社群開發，這個專案只負責介面，不包含模型權重。
          </p>
        </header>

        <section className="pt-16 sm:pt-20" aria-labelledby="manuscript">
          <h2 id="manuscript" className={H2} style={KAI}>
            還沒出聲，就先看到它會怎麼唸
          </h2>
          <p className="mt-3 mb-7 max-w-[42em] leading-7 text-[#4a5160]">
            這份稿子的注音是模型實際給的讀音。最後的「次」它想唸成 ㄗ，按一下就能改。
          </p>
          <Manuscript />
        </section>

        <figure className="pt-16 sm:pt-20">
          <img
            src="/projects/blue-magpie-tts/workbench.webp"
            width={1262}
            height={860}
            loading="lazy"
            alt="藍鵲工作台的畫面：左邊是稿子，每個字旁邊標著注音；右邊選聲音與語速；下面是兩段已產生的語音"
            className="w-full rounded-lg border border-[#14171f]/10"
          />
          <figcaption className="mt-3 text-sm leading-6 text-[#4a5160]">
            左邊寫稿、看讀音，右邊選誰來唸，下面是成品。在 M5 Max 上選用固定聲音時，產生 4.6 秒的語音約需 0.2 秒，其他機型會比較慢。
          </figcaption>
        </figure>

        <section className="pt-20 sm:pt-28" aria-labelledby="capabilities">
          <h2 id="capabilities" className={H2} style={KAI}>
            可以做什麼
          </h2>
          <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="border-t border-[#14171f]/15 py-6">
                <dt className="text-lg font-semibold">{c.title}</dt>
                <dd className="mt-1.5 leading-7 text-[#4a5160]">{c.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-20 rounded-lg bg-[#1d4f9e] px-6 py-12 text-white sm:mt-28 sm:px-12 sm:py-16" aria-labelledby="zhuyin">
          <h2 id="zhuyin" className={H2} style={KAI}>
            注音是怎麼標出來的
          </h2>
          <p className="mt-4 max-w-[40em] leading-7 text-white/85">
            模型內部用音素表示讀音，不是注音。直接查字典標上去很簡單，但那是「應該怎麼唸」，不是「它會怎麼唸」。所以要把模型的音素還原回來。
          </p>
          <ol className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {ZHUYIN_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="w-6 shrink-0 text-2xl leading-8 text-[#f2c230]" style={KAI} aria-hidden="true">
                  {'一二三四'[i]}
                </span>
                <div>
                  <h3 className="text-lg leading-8 font-semibold">{s.title}</h3>
                  <p className="mt-1 leading-7 text-white/85">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="pt-20 sm:pt-28" aria-labelledby="decisions">
          <h2 id="decisions" className={H2} style={KAI}>
            設計上的取捨
          </h2>
          <dl className="mt-8">
            {DECISIONS.map((d) => (
              <div key={d.title} className="grid gap-x-12 gap-y-1.5 border-t border-[#14171f]/15 py-5 md:grid-cols-[19rem_1fr]">
                <dt className="leading-7 font-semibold">{d.title}</dt>
                <dd className="leading-7 text-[#4a5160]">{d.desc}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid gap-x-12 gap-y-20 pt-20 sm:pt-28 lg:grid-cols-2">
          <section aria-labelledby="stack" className="min-w-0">
            <h2 id="stack" className={H2} style={KAI}>
              技術
            </h2>
            <dl className="mt-8">
              {STACK.map((s) => (
                <div key={s.layer} className="flex gap-6 border-t border-[#14171f]/15 py-3.5 leading-7">
                  <dt className="w-10 shrink-0 font-semibold">{s.layer}</dt>
                  <dd className="text-[#4a5160]">{s.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="start" className="min-w-0">
            <h2 id="start" className={H2} style={KAI}>
              安裝與啟動
            </h2>
            <dl className="mt-8">
              {COMMANDS.map((c) => (
                <div key={c.use} className="border-t border-[#14171f]/15 py-3">
                  <dt className="text-sm text-[#4a5160]">{c.use}</dt>
                  <dd className="mt-0.5 font-mono text-sm leading-6 break-words">{c.cmd}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-6 text-[#4a5160]">
              需要 Apple 晶片的 Mac、約 10 GB 硬碟空間，以及 Hugging Face 帳號（申請下載模型，自動核准）。
            </p>
          </section>
        </div>

        <section className="pt-20 sm:pt-28" aria-labelledby="rules">
          <h2 id="rules" className={H2} style={KAI}>
            使用聲音的規矩
          </h2>
          <ul className="mt-6 space-y-2 leading-7">
            {RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="mt-4 leading-7 text-[#4a5160]">
            模型輸出的語音帶有浮水印。使用前請先閱讀 OpenFormosa 的{' '}
            <a href="https://openformosa.com/acceptable-use/" target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
              可接受使用政策
            </a>
            。
          </p>
        </section>

        <section className="pt-20 sm:pt-28" aria-labelledby="sources">
          <h2 id="sources" className={H2} style={KAI}>
            來源與授權
          </h2>
          <p className="mt-4 leading-7 text-[#4a5160]">專案的程式碼採用 Apache License 2.0。以下項目在安裝時從原始來源下載，各自適用自己的授權。</p>
          <ul className="mt-6">
            {SOURCES.map((s) => (
              <li key={s.name} className="grid gap-x-8 border-t border-[#14171f]/15 py-3.5 leading-7 sm:grid-cols-[1fr_1fr_7rem]">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={cn('justify-self-start', TEXT_LINK)}>
                  {s.name}
                </a>
                <span className="text-[#4a5160]">{s.use}</span>
                <span className="text-[#4a5160]">{s.license}</span>
              </li>
            ))}
          </ul>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#cf3b27] px-6 font-medium text-white transition-colors hover:bg-[#b22f1d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4f9e]"
          >
            <GithubIcon className="size-5" />
            在 GitHub 上看原始碼
          </a>
        </section>
      </main>
    </div>
  )
}
