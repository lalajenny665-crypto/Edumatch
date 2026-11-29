import StarRating from './StarRating'

// 科目圖示（卡片封面與側欄共用）
export const SUBJECT_ICON = {
  計算機概論: '💻',
  程式設計: '🐍',
  微積分: '📈',
  線性代數: '🧮',
  統計學: '📊',
  機器學習: '🤖',
  經濟學: '💹',
  會計學: '🧾',
  刑法: '⚖️',
  普通化學: '⚗️',
  普通物理: '🧲',
  電子學: '🔌',
  作業系統: '🖥️',
  日文: '🗾',
  法文: '🥐',
  英文: '🔤',
}

// 封面：純色色塊（不用漸層），以低飽和中性色為主，少數深色做節奏
const COVER_STYLE = {
  '台大 OCW': 'bg-[#1d1d1a]',
  '清大 OCW': 'bg-[#e3e0ef]',
  '陽明交大 OCW': 'bg-[#2c63b8]',
  '政大 DKB': 'bg-[#dbe6dc]',
  '成大 OCW': 'bg-[#e4e1da]',
  '中央大學 NCUx': 'bg-[#d8e4f3]',
  '宜大 OCW': 'bg-[#ebe2d2]',
  'MIT OCW': 'bg-[#3b3b37]',
  YouTube: 'bg-[#eadcdb]',
  Coursera: 'bg-[#dde4f2]',
  CS50: 'bg-[#6e2f2b]',
  bilibili: 'bg-[#dfeaf3]',
}

function Chip({ children, tone = 'neutral' }) {
  const tones = {
    neutral: 'bg-surface text-body',
    free: 'bg-brand-soft text-brand-ink',
  }
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>{children}</span>
}

function BackSection({ title, children }) {
  return (
    <div>
      <h4 className="text-eyebrow mb-1.5">{title}</h4>
      {children}
    </div>
  )
}

export default function CourseCard({ course }) {
  const { ai } = course
  const cover = COVER_STYLE[course.platformLabel] ?? COVER_STYLE[course.platform] ?? 'bg-[#e4e1da]'
  const yearText = course.yearLabel ?? course.year ?? '年份未標示'

  return (
    <article
      className="flip-card h-[468px] rounded-[24px] focus-visible:ring-2 focus-visible:ring-ink/25"
      tabIndex={0}
      aria-label={`${course.title}，滑鼠移入或聚焦以查看 AI 剖析`}
    >
      <div className="flip-card-inner">
        {/* ===== 正面 ===== */}
        <div className="flip-card-face flex flex-col rounded-[24px] bg-card p-5">
          <div className="flex items-center justify-between gap-3 text-[11px] font-medium tracking-[0.08em] text-muted">
            <span className="truncate uppercase">{course.platformLabel}</span>
            <span className="shrink-0">{yearText}</span>
          </div>

          <h3 className="mt-3 line-clamp-2 min-h-[2lh] text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">
            {course.title}
          </h3>
          <p className="mt-2.5 line-clamp-1 border-l-2 border-brand pl-3 text-sm text-body">
            {course.instructor}
            <span className="mx-1.5 text-muted">·</span>
            {course.school}
          </p>

          <div className={`relative mt-4 grid h-36 shrink-0 place-items-center rounded-[16px] ${cover}`}>
            <span className="text-5xl" aria-hidden="true">
              {SUBJECT_ICON[course.subject] ?? '📚'}
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-ink">
              {course.subject}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            <Chip tone={course.fee === 'free' ? 'free' : 'neutral'}>
              {course.fee === 'free' ? '免費' : '付費（含證書費）'}
            </Chip>
            <Chip>{course.language === 'zh' ? '中文授課' : '英文授課'}</Chip>
            <Chip>難度 {ai.difficulty}/5</Chip>
          </div>
          {course.feeNote && <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted">※ {course.feeNote}</p>}

          <p className="mt-auto flex items-center justify-between pt-3 text-xs text-muted">
            <span>移到卡片上，看 AI 剖析</span>
            <span aria-hidden="true">↺</span>
          </p>
        </div>

        {/* ===== 背面 ===== */}
        <div className="flip-card-face flip-card-back flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface shadow-[0_18px_50px_-20px_rgba(27,27,24,0.28)]">
          <div className="shrink-0 px-5 pt-5">
            <p className="text-eyebrow flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
              AI 剖析
            </p>
            <p className="mt-1.5 line-clamp-1 text-[15px] font-semibold text-ink">{course.title}</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
            <p className="text-sm leading-relaxed text-body">{ai.summary}</p>

            <BackSection title="難易度">
              <StarRating value={ai.difficulty} />
            </BackSection>

            <BackSection title="適合對象">
              <ul className="space-y-1 text-sm text-body">
                {ai.targets.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-muted" aria-hidden="true">
                      —
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </BackSection>

            <BackSection title="核心單元">
              <ol className="space-y-1 text-sm text-body">
                {ai.topics.map((t, i) => (
                  <li key={t} className="flex gap-2">
                    <span className="w-4 shrink-0 tabular-nums text-muted">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </BackSection>

            <BackSection title="授課風格">
              <div className="flex flex-wrap gap-1.5">
                {ai.style.map((s) => (
                  <span key={s} className="rounded-full bg-chip px-2.5 py-1 text-xs font-medium text-body">
                    {s}
                  </span>
                ))}
              </div>
            </BackSection>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-5 py-3.5">
            <span className="line-clamp-1 text-xs text-muted">{ai.duration}</span>
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-[14px] bg-brand px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-brand-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/30"
            >
              前往課程 →
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
