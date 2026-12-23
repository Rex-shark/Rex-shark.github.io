import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { allSkills, profile } from '@/data/profile'
import { cn } from '@/lib/utils'
import SharkMark from './SharkMark'
import SkillBreakout from './SkillBreakout'

/**
 * 自介頁（/about）：牌桌英雄卡的完整介紹。
 * 走工程師履歷的簡潔風格（白底、午夜藍、細線），刻意和牌桌的遊戲風分開，也不跟牌桌的深淺色。
 * 職稱、技能、學歷、聯絡方式一律讀 profile.ts，這裡只決定挑哪些、怎麼排。
 */

/** 職稱與對應技能；兩邊的字都必須和 profile.ts 一致，對不上就直接報錯 */
const ROLE_SKILLS: Record<(typeof profile.roles)[number], string[]> = {
  'Java 全端工程師': ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
  'AI 應用工程師': ['Spring AI', 'Ollama（本地 LLM）', 'RAG', 'Function Calling', 'MCP', 'AI Agent', 'Claude Code（Skills / Subagent / Hooks）', 'Codex'],
  系統分析師: ['系統分析', 'UML', 'ERD'],
}
for (const skill of Object.values(ROLE_SKILLS).flat()) {
  if (!allSkills.includes(skill)) throw new Error(`自介頁的技能不在 profile.ts：${skill}`)
}

/** 磚塊上的字：去掉括號補充，例如「Ollama（本地 LLM）」→「Ollama」 */
const SKILL_GROUPS = profile.roles.map((role) => ({ role, skills: ROLE_SKILLS[role].map((s) => s.replace(/（.*）/, '')) }))

const FOCUS = 'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#081638]'
const TEXT_LINK = cn('underline decoration-[#00b4ba] decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-[#081638]', FOCUS)
const H2 = 'text-2xl font-semibold tracking-[-0.02em]'
/** 左欄標題、右欄內容，整頁共用同一條對齊線 */
const ROW = 'grid gap-x-10 gap-y-3 md:grid-cols-[17rem_1fr]'

export default function About() {
  return (
    <div className="min-h-dvh bg-white font-sans text-[#081638] antialiased selection:bg-[#081638] selection:text-white">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <nav className="flex items-center justify-between pt-6">
          <Link to="/" className={cn('inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#4b5674] transition-colors hover:text-[#081638]', FOCUS)}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            回首頁
          </Link>
          <SharkMark className="w-9" />
        </nav>

        <header className="flex items-center justify-between gap-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div>
            <h1 className="text-7xl leading-none font-semibold tracking-[-0.04em] sm:text-8xl">{profile.name}</h1>
            <p className="mt-6 text-lg text-[#4b5674] sm:text-xl">{profile.tagline}</p>
          </div>
          <img
            src={profile.photo}
            alt={`${profile.name} 的大頭照`}
            width={512}
            height={512}
            className="size-28 shrink-0 rounded-full object-cover sm:size-52"
          />
        </header>

        <main>
          <section className={cn(ROW, 'pb-16 sm:pb-20')} aria-labelledby="about">
            <h2 id="about" className={H2}>
              關於
            </h2>
            <p className="text-lg leading-8">
              工作 {profile.years} 年，待過{profile.industry}。
              <br />
              接下來，想{profile.goal}。
            </p>
          </section>

          <SkillBreakout groups={SKILL_GROUPS} />

          <Records id="education" title="學歷" items={profile.education.map((e) => ({ name: e.school, detail: e.detail }))} />

          <section className={cn(ROW, 'pt-16 pb-24 sm:pt-20 sm:pb-32')} aria-labelledby="contact">
            <h2 id="contact" className={H2}>
              聯絡
            </h2>
            <ul className="flex flex-col gap-x-10 gap-y-3 text-lg leading-8 sm:flex-row sm:flex-wrap">
              <li>
                <a href={`mailto:${profile.email}`} className={TEXT_LINK}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                  github.com/{profile.githubHandle}
                </a>
              </li>
            </ul>
          </section>
        </main>
      </div>
    </div>
  )
}

/** 逐筆列出名稱與說明：左欄標題，右欄清單 */
function Records({ id, title, items }: { id: string; title: string; items: { name: string; detail: string }[] }) {
  return (
    <section className={cn(ROW, 'pt-16 sm:pt-20')} aria-labelledby={id}>
      <h2 id={id} className={H2}>
        {title}
      </h2>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.name} className="grid gap-x-8 sm:grid-cols-[11rem_1fr] sm:items-baseline">
            <span className="text-lg leading-8 font-medium">{item.name}</span>
            <span className="leading-7 text-[#4b5674]">{item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
