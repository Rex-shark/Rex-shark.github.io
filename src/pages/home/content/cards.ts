import { featuredProjects, profile, projects, type PrivateProject, type Project } from '@/data/profile'
import { BRIEFS } from './briefs'
import templatesArt from '../assets/cards/chibi/templates.webp'
import threadsArt from '../assets/cards/chibi/threads-bot.webp'
import chatroomArt from '../assets/cards/chibi/lumi-chat-room.webp'
import forgeArt from '../assets/cards/chibi/rpgmaker-character-forge.webp'
import dramaArt from '../assets/cards/chibi/drama-3.webp'
import fishingArt from '../assets/cards/chibi/fishing-work.webp'
import petsArt from '../assets/cards/chibi/pokemon-agent-pets.webp'
import vrmArt from '../assets/cards/chibi/vrm-chat-widget.webp'
import blueMagpieArt from '../assets/cards/chibi/blue-magpie-tts.webp'
import codexForgeArt from '../assets/cards/chibi/codex-forge.webp'

export interface CardArt {
  image: string
}

export type CardData =
  // 英雄卡由 components/HeroArt.tsx 呈現直式 Chibi 原畫與微動效果
  | { kind: 'intro'; id: 'intro' }
  // 私人專案（PrivateProject）沒有 repo 連結，放大查看改標「私人專案」
  | ({ kind: 'project'; id: string; project: Project | PrivateProject } & CardArt)

/**
 * 卡圖：統一 Chibi 奇幻公會風格，5:7 直式構圖，下方預留卡名與說明；WebP 為 750×1050。
 * 逐張以 image_gen 生成，方向依題材交錯；原稿與提示詞見 spec/home-card-art/production/。
 * 專案截圖不放卡面，留在簡易介紹與 showcase 頁。
 * 卡圖是裝飾（卡片本身的 aria-label 就是標題），所以不另寫 alt，畫面內容記在各行註解。
 */
const ART: Record<string, CardArt> = {
  // 角色在右、朝左施法的換裝法師，替視窗盾牌切換外觀
  templates: { image: templatesArt },
  // 朝左飛躍的機械信使，把新聞卷軸化為訊息紙鳥
  'threads-bot': { image: threadsArt },
  // 正面盤坐的 AI 公會夥伴，連結左右兩個隊友對話晶體
  'lumi-chat-room': { image: chatroomArt },
  // 角色在左、朝右下落槌的素材鍛造師，敲出角色素材與兩種投影
  'rpgmaker-character-forge': { image: forgeArt },
  // 正面偏左、仰頭歌唱的吟遊詩人，用麥克風法杖送出聲波
  'drama-3': { image: dramaArt },
  // 向右潛行又回頭看的玩家，用工作卷冊遮住遊戲控制器
  'fishing-work': { image: fishingArt },
  // 正面迎向玩家的原創召喚獸，頭頂狀態球呈現 agent 工作狀態的隱喻
  'pokemon-agent-pets': { image: petsArt },
  // 從右側視窗傳送門朝左跨出的虛擬角色，揮手並以聲波回應
  'vrm-chat-widget': { image: vrmArt },
  // 台灣藍鵲本尊朝右唸稿，長尾往左下收，聲波帶出兩張空白字卡
  'blue-magpie-tts': { image: blueMagpieArt },
  // 左側策士朝右操作原型圖板，把對話轉成可操作畫面
  'codex-forge': { image: codexForgeArt },
}

/**
 * 設計範本（/templates，牌卡名「UI 設計試衣間」）：本站的接案展示功能，不在 profile.ts 的專案清單裡，牌桌另外放一張。
 * 文案摘錄自 spec/templates/README.md（版型 4 個、風格 8 種，改規格時這裡一起改）；
 * 程式就在本站 repo 裡，GitHub 連結沿用個人網站專案的 repo。
 */
const SITE_REPO = projects.find((p) => p.slug === 'personal-site')?.href
if (!SITE_REPO) throw new Error('profile.ts 找不到個人網站專案（設計範本卡要用它的 repo 連結）')
const templatesWork: Project = {
  slug: 'templates',
  title: 'UI 設計試衣間',
  desc: '同一份內容與功能、當場切換 8 種設計風格的接案展示範本：後台儀表板、購物網站、公司官網、方案介紹頁 4 個版型，客戶選定風格後可直接帶走那份 DESIGN.md。',
  tags: ['8 種風格', '4 個版型', 'DESIGN.md'],
  href: SITE_REPO,
  to: '/templates',
}

/**
 * 手牌：自介卡在最左，接著設計範本，其餘依 profile.ts 的精選專案順序（公開專案＋私人專案）。
 * 個人網站不放進牌組（Rex 2026-11-18 指示）；牌桌本身就是個人網站。文字資料一律讀 profile.ts。
 */
const deckWorks: (Project | PrivateProject)[] = [templatesWork, ...featuredProjects.filter((p) => p.slug !== 'personal-site')]

export const cards: CardData[] = [
  { kind: 'intro', id: 'intro' },
  ...deckWorks.map((project): CardData => {
    const art = ART[project.slug]
    if (!art) throw new Error(`cards.ts 缺少專案卡圖：${project.slug}`)
    // 漏了簡易介紹就直接報錯，不要讓點開的卡靜默變成只剩標頭
    if (!BRIEFS[project.slug]) throw new Error(`briefs.ts 缺少簡易介紹：${project.slug}`)
    return { kind: 'project', id: project.slug, project, ...art }
  }),
]

/** 起手手牌張數（英雄卡另外放在場上，不算在內） */
export const OPENING_HAND_SIZE = 7

/**
 * 起手手牌：依牌組順序（上面的 deckWorks）取前 7 張專案卡，其餘留在牌庫，訪客點牌庫自己挑。
 * 想換哪幾張起手，調整 deckWorks 的順序即可（牌組編號會跟著變）。
 */
export const OPENING_HAND: string[] = cards
  .filter((c) => c.kind === 'project')
  .slice(0, OPENING_HAND_SIZE)
  .map((c) => c.id)

/**
 * 牌桌上的卡名（Rex 2026-12-24 選定）：讓外人一眼看懂在做什麼，卡名條約放得下 9 個中文字。
 * 只用在牌桌；簡易介紹會另外標出專案原名，專案頁與 GitHub 一律用原名（profile.ts 的 title）。
 */
const CARD_NAMES: Record<string, string> = {
  'threads-bot': 'AI 自動小編',
  'lumi-chat-room': 'AI 群聊夥伴',
  'rpgmaker-character-forge': 'RPG 角色鍛造所',
  'drama-3': 'AI 配音工作台',
  'fishing-work': '上班摸魚遊戲廳',
  'pokemon-agent-pets': '寶可夢 Agent 牧場',
  'vrm-chat-widget': '3D 虛擬聊天夥伴',
  'blue-magpie-tts': '台灣藍鵲播音員',
  'codex-forge': 'AI 需求顧問',
}

/** 沒有另取卡名的（設計範本）用原名 */
export function cardTitle(card: CardData) {
  return card.kind === 'intro' ? profile.name : (CARD_NAMES[card.id] ?? card.project.title)
}

/**
 * 卡面上的一句話說明：取 profile.ts 原文（自介第一句／專案 desc）的第一個子句，
 * 切在第一個「。」「，」「：」之前。不另寫文案，原文改了這裡就跟著變。
 */
export function cardBrief(card: CardData) {
  const text = card.kind === 'intro' ? profile.intro[0] : card.project.desc
  return text.split(/[。，：]/)[0].trim()
}

/** 羅馬數字單字元（Ⅰ～Ⅻ），一個字就放得進卡片左上角的圓鈕 */
const ROMAN_GLYPHS = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ', 'Ⅹ', 'Ⅺ', 'Ⅻ']
const ROMAN_PARTS: [number, string][] = [
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
]

/** 圓鈕上的牌組編號：英雄卡（0）是 ★，專案卡用羅馬數字；超過 12 張改用一般英文字母組合 */
export function cardBadge(no: number) {
  if (no <= 0) return '★'
  if (no <= ROMAN_GLYPHS.length) return ROMAN_GLYPHS[no - 1]
  let n = no
  let out = ''
  for (const [v, s] of ROMAN_PARTS) {
    while (n >= v) {
      out += s
      n -= v
    }
  }
  return out
}
