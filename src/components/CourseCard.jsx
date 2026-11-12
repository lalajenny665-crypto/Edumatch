import StarRating from './StarRating'

// 科目圖示
const SUBJECT_ICON = {
  計算機概論: '💻',
  'Python 程式設計': '🐍',
  微積分: '📈',
  線性代數: '🧮',
  統計學: '📊',
  機器學習: '🤖',
  經濟學原理: '💹',
  會計學: '🧾',
  刑法分則: '⚖️',
  普通化學: '⚗️',
  普通物理: '🧲',
  電子學: '🔌',
  作業系統: '🖥️',
}

// 依平台決定封面色塊（先比對 platformLabel，再比對 platform）
const COVER_STYLE = {
  '台大 OCW': 'from-amber-600 to-orange-800',
  '清大 OCW': 'from-purple-600 to-fuchsia-800',
  '陽明交大 OCW': 'from-sky-600 to-cyan-800',
  '政大 OCW': 'from-emerald-600 to-teal-800',
  'MIT OCW': 'from-slate-600 to-slate-900',
  YouTube: 'from-red-500 to-rose-700',
  Coursera: 'from-blue-500 to-indigo-700',
  CS50: 'from-rose-700 to-red-900',
  bilibili: 'from-pink-400 to-sky-500',
}

function Tag({ children, tone = 'neutral' }) {
  const tones = {
    neutral: 'bg-canvas text-ink border-line',
    free: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    paid: 'bg-amber-50 text-amber-800 border-amber-200',
  }
  return <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
}

function BackSection({ icon, title, children }) {
  return (
    <div>
      <h4 className="mb-1 text-xs font-semibold text-muted">
        <span aria-hidden="true">{icon}</span> {title}
      </h4>
      {children}
    </div>
  )
}

export default function CourseCard({ course }) {
  const { ai } = course
  const cover = COVER_STYLE[course.platformLabel] ?? COVER_STYLE[course.platform] ?? 'from-gray-500 to-gray-700'

  return (
    <article className="flip-card h-[480px]" tabIndex={0} aria-label={`${course.title}，滑鼠移入或聚焦以查看 AI 剖析`}>
      <div className="flip-card-inner">
        {/* ===== 正面 ===== */}
        <div className="flip-card-face flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
          <div className={`relative flex h-36 shrink-0 items-center justify-center bg-gradient-to-br ${cover}`}>
            <span className="text-6xl drop-shadow" aria-hidden="true">
              {SUBJECT_ICON[course.subject] ?? '📚'}
            </span>
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink shadow">
              {course.platformLabel}
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              {course.subject}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="line-clamp-2 text-lg font-bold leading-snug">{course.title}</h3>
            <p className="mt-2 text-sm text-muted">
              {course.instructor}
              <span className="mx-1.5">·</span>
              {course.school}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Tag tone={course.fee === 'free' ? 'free' : 'paid'}>{course.fee === 'free' ? '免費' : '付費（含證書費）'}</Tag>
              <Tag>{course.yearLabel ?? course.year ?? '年份未標示'}</Tag>
              <Tag>{course.language === 'zh' ? '中文' : '英文'}</Tag>
            </div>
            {course.feeNote && <p className="mt-2 text-xs text-muted">※ {course.feeNote}</p>}

            <p className="mt-auto pt-4 text-center text-sm font-medium text-brand">鼠標移至卡片查看 AI 剖析 ↺</p>
          </div>
        </div>

        {/* ===== 背面 ===== */}
        <div className="flip-card-face flip-card-back flex flex-col overflow-hidden rounded-2xl border border-brand/30 bg-surface shadow-lg">
          <div className="flex-1 space-y-3 overflow-y-auto p-5">
            <BackSection icon="🤖" title="AI 核心總結">
              <p className="text-sm leading-relaxed text-ink">{ai.summary}</p>
            </BackSection>

            <BackSection icon="⭐" title="難易度">
              <StarRating value={ai.difficulty} />
            </BackSection>

            <BackSection icon="🎯" title="適合系所與對象">
              <ul className="space-y-0.5 text-sm text-ink">
                {ai.targets.map((t) => (
                  <li key={t}>・{t}</li>
                ))}
              </ul>
            </BackSection>

            <BackSection icon="📚" title="核心單元">
              <ul className="list-disc space-y-0.5 pl-5 text-sm text-ink">
                {ai.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </BackSection>

            <BackSection icon="🎨" title="授課風格">
              <div className="flex flex-wrap gap-1.5">
                {ai.style.map((s) => (
                  <span key={s} className="rounded-md bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand">
                    {s}
                  </span>
                ))}
              </div>
            </BackSection>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-5 py-3">
            <span className="text-xs text-muted">
              <span aria-hidden="true">⏱️</span> {ai.duration}
            </span>
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white shadow transition hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-brand/30"
            >
              🔗 前往課程 →
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
