import { useMemo, useState } from 'react'
import courses from './data/courses.json'
import CourseCard from './components/CourseCard'
import Faq from './components/Faq'
import FilterPanel from './components/FilterPanel'
import Logo from './components/Logo'
import SearchBar from './components/SearchBar'
import SubjectIcon from './components/SubjectIcon'
import { DEFAULT_FILTERS, filterCourses, isDefaultFilters } from './lib/filterCourses'

// 依課程資料自動產生科目清單（依出現順序）與數量
const SUBJECTS = [...new Set(courses.map((c) => c.subject))].map((name) => ({
  name,
  count: courses.filter((c) => c.subject === name).length,
}))
const POPULAR = [...SUBJECTS].sort((a, b) => b.count - a.count).slice(0, 8)

const FAQ_ITEMS = [
  {
    q: '這些課程是從哪裡來的？',
    a: '台灣的課程來自台大、清大、陽明交大、成大、政大、中央、宜大等學校的開放式課程，多數透過臺灣開放式課程暨教育聯盟（TOCEC）找到後，再逐一打開確認；國外課程則來自 MIT OCW、Coursera、Harvard CS50 等官方平台。',
  },
  {
    q: '為什麼有些熱門影片沒有收錄？',
    a: '這裡只收錄大學或專業機構開設、有完整學期結構的課程。短篇科普影片、非官方轉載（例如搬運到 bilibili 的影片）都不收錄，因為內容不完整，也可能隨時被下架。',
  },
  {
    q: '「AI 剖析」是怎麼產生的？',
    a: '由 Claude 根據各課程公開的介紹與大綱整理而成（2026 年 11 月），包含難易度、適合對象、核心單元與授課風格。部分核心單元是依課程名稱推斷的常見內容，僅供參考，實際內容請以原平台為準。',
  },
  {
    q: '課程都是免費的嗎？',
    a: '台灣各校的開放式課程都可免費觀看；中央大學 NCUx 需要先免費註冊帳號。Coursera 自 2025 年 8 月起免費只能預覽，卡片上會標示「付費」並附上說明。',
  },
  {
    q: '點進去發現連結失效怎麼辦？',
    a: '學校網站改版時常讓舊連結失效。我們會定期用連結檢查工具逐一確認，如果你還是遇到打不開的課程，可以先在原學校的開放式課程網站用課名搜尋。',
  },
  {
    q: `為什麼只有 ${SUBJECTS.length} 個科目？`,
    a: '我們優先收錄大學必修、而且多個平台都有開課的科目，讓你能真的「比較」。語言類（日文、法文、英文）完整課程較少，之後會持續擴充。',
  },
]

function scrollToCourses() {
  document.getElementById('courses')?.scrollIntoView()
}

export default function App() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [heroQuery, setHeroQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false) // 手機版：篩選面板展開／收合
  const results = useMemo(() => filterCourses(courses, filters), [filters])
  const resetFilters = () => setFilters(DEFAULT_FILTERS)
  const searchFor = (query) => {
    setFilters({ ...filters, query })
    scrollToCourses()
  }

  const freeCount = results.filter((c) => c.fee === 'free').length
  const zhCount = results.filter((c) => c.language === 'zh').length

  return (
    <div className="min-h-screen pb-3">
      {/* ===== 上半部：導覽列＋主視覺＋工作區，放在同一塊淺色大面板 ===== */}
      <div className="mx-3 mt-3 rounded-[32px] bg-surface pb-20">
        {/* 浮動膠囊導覽列 */}
        <header className="sticky top-3 z-30 px-3 pt-3">
          <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-[24px] border border-line bg-surface/90 py-2.5 pl-4 pr-2.5 backdrop-blur sm:py-3 sm:pl-6 sm:pr-3">
            <a href="#top" aria-label="EduMatch 首頁">
              <Logo />
            </a>
            <div className="flex items-center gap-4 sm:gap-8">
              <a href="#courses" className="hidden whitespace-nowrap text-[15px] sm:inline font-medium text-ink transition hover:text-muted">
                找課程
              </a>
              <a href="#faq" className="hidden whitespace-nowrap text-[15px] sm:inline font-medium text-ink transition hover:text-muted">
                常見問題
              </a>
              <button
                type="button"
                onClick={scrollToCourses}
                className="whitespace-nowrap rounded-[14px] bg-brand px-4 py-2.5 text-sm font-semibold sm:rounded-[16px] sm:px-5 sm:py-3 sm:text-[15px] text-ink transition hover:bg-brand-strong"
              >
                開始找課 →
              </button>
            </div>
          </nav>
        </header>

        {/* 主視覺 */}
        <section id="top" className="mx-auto max-w-4xl px-5 pb-6 pt-14 text-center sm:px-6 sm:pt-24">
          <span className="inline-flex items-center gap-2 rounded-[10px] bg-chip px-3 py-1.5 text-sm font-semibold text-ink">
            <span aria-hidden="true">✦</span> 選課前的 AI 剖析
          </span>
          <h1 className="text-display mt-7 text-[34px] sm:text-[76px]">
            選課前，先看懂
            <br />
            <span className="mr-2 inline-block rounded-[14px] bg-brand px-2.5 pb-0.5 sm:rounded-[22px] sm:px-4 sm:pb-1">這門課</span>
            適不適合你
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:mt-7 sm:text-lg">
            統整台灣各大學開放式課程與 MIT、Coursera 的完整大學課程，
            <br className="hidden sm:block" />
            AI 幫你剖析難易度、適合對象與授課風格。
          </p>

          <form
            className="mx-auto mt-8 flex max-w-lg items-center sm:mt-10 rounded-[20px] border border-line bg-surface p-2"
            onSubmit={(e) => {
              e.preventDefault()
              searchFor(heroQuery.trim())
            }}
          >
            <label htmlFor="hero-search" className="sr-only">
              想學什麼科目
            </label>
            <input
              id="hero-search"
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder="想學什麼？例如：線性代數"
              className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-ink outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="rounded-[14px] bg-chip px-5 py-3 text-[15px] font-medium text-body transition hover:bg-brand hover:text-ink"
            >
              找課程
            </button>
          </form>

          <p className="mt-6 text-sm text-muted">
            {courses.length} 門完整課程 · {SUBJECTS.length} 個科目 · 每門都附 AI 剖析
          </p>
        </section>

        {/* 工作區：側欄篩選＋搜尋＋卡片 */}
        <div className="mt-14 px-3 sm:mt-20">
        <section
          id="courses"
          className="mx-auto max-w-[1320px] scroll-mt-24 rounded-[24px] border border-line bg-surface sm:rounded-[28px]"
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-4 sm:px-6">
            <Logo size="sm" />
            <span className="hidden rounded-[10px] bg-chip px-3 py-1.5 text-xs font-medium text-body sm:inline">
              資料更新：2026 年 11 月
            </span>
            {/* 手機、平板：篩選面板預設收合，用這個按鈕展開 */}
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              aria-controls="filter-panel"
              className="rounded-[12px] bg-chip px-3.5 py-2 text-sm font-medium text-ink transition hover:bg-line lg:hidden"
            >
              {showFilters ? '收合篩選' : '篩選與科目'}
              {!isDefaultFilters(filters) && <span className="ml-1.5 inline-block size-2 rounded-full bg-brand" aria-label="已套用篩選" />}
            </button>
          </div>

          <div className="grid lg:grid-cols-[272px_1fr]">
            <FilterPanel
              id="filter-panel"
              className={showFilters ? 'block border-b' : 'hidden'}
              courses={courses}
              subjects={SUBJECTS}
              filters={filters}
              onChange={setFilters}
              onReset={resetFilters}
              canReset={!isDefaultFilters(filters)}
            />

            <div className="min-w-0 px-4 pb-12 pt-6 sm:px-8 sm:pt-8" aria-live="polite">
              <SearchBar value={filters.query} onChange={(query) => setFilters({ ...filters, query })} />
              <p className="mt-4 px-1 text-[15px] text-body">
                {results.length > 0
                  ? `找到 ${results.length} 門課，其中 ${freeCount} 門免費、${zhCount} 門中文授課。`
                  : '目前沒有符合的課程。'}
              </p>

              <div className="mt-12 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-ink">
                    {filters.query ? `「${filters.query}」的課程` : '所有課程'}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">
                    <span className="[@media(hover:none)]:hidden">把滑鼠移到卡片上翻面</span>
                    <span className="hidden [@media(hover:none)]:inline">點一下卡片翻面</span>
                    ，看 AI 怎麼剖析這門課
                  </p>
                </div>
              </div>

              {results.length > 0 ? (
                <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-[24px] bg-card px-6 py-20 text-center">
                  <p className="text-xl font-extrabold tracking-[-0.02em] text-ink">找不到符合條件的課程</p>
                  <p className="mt-2 text-[15px] text-muted">試試其他關鍵字，或放寬左側的篩選條件</p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-7 rounded-[14px] bg-brand px-5 py-3 text-[15px] font-semibold text-ink transition hover:bg-brand-strong"
                  >
                    清除所有篩選
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
        </div>
      </div>

      {/* ===== 常見問題 ===== */}
      <section id="faq" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
        <div className="mb-14 text-center">
          <h2 className="text-display inline-flex items-center gap-3 text-3xl sm:gap-4 sm:text-5xl">
            <span
              className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-brand text-xl sm:size-14 sm:rounded-[16px] sm:text-2xl"
              aria-hidden="true"
            >
              ?
            </span>
            選課前，你可能想問
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            把一學期交給一門課之前，先弄清楚這些。
          </p>
        </div>
        <Faq items={FAQ_ITEMS} />
      </section>

      {/* ===== 綠色行動區塊 ===== */}
      <section className="mx-3 rounded-[28px] bg-brand px-6 py-16 sm:rounded-[32px] sm:px-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-display text-3xl sm:text-5xl">不知道從哪開始？</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
            從收錄最多的科目挑一個，同一科一次比較好幾個學校、好幾位老師的版本。
          </p>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {POPULAR.map(({ name, count }) => (
              <button
                key={name}
                type="button"
                onClick={() => searchFor(name)}
                className="inline-flex items-center gap-2 rounded-[14px] bg-surface px-4 py-3 text-[15px] font-medium text-ink transition hover:bg-white"
              >
                <SubjectIcon subject={name} className="size-5 [--accent:var(--color-brand)] [--tile:var(--color-surface)]" />
                {name}
                <span className="text-sm text-muted">{count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 py-14 text-center">
        <Logo size="sm" />
        <a
          href="https://forms.gle/KauLMD1q1W4bzG229"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 rounded-[12px] bg-chip px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-line"
        >
          連結打不開或資訊有誤？回報課程問題 →
        </a>
        <p className="text-xs leading-relaxed text-muted">
          AI 剖析內容由 Claude 根據各課程公開資訊整理（2026 年 11 月），僅供參考；課程內容、費用與連結請以原平台為準。
        </p>
      </footer>
    </div>
  )
}
