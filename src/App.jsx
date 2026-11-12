import { useMemo, useState } from 'react'
import courses from './data/courses.json'
import CourseCard from './components/CourseCard'
import FilterPanel from './components/FilterPanel'
import SearchBar from './components/SearchBar'
import { DEFAULT_FILTERS, filterCourses, isDefaultFilters } from './lib/filterCourses'

// 依課程資料自動產生科目清單（依出現順序）
const SUBJECTS = [...new Set(courses.map((c) => c.subject))]

export default function App() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const results = useMemo(() => filterCourses(courses, filters), [filters])
  const resetFilters = () => setFilters(DEFAULT_FILTERS)

  return (
    <div className="min-h-screen">
      {/* ===== 頁首 ===== */}
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-6 pb-8 pt-10">
          <p className="text-sm font-semibold tracking-wide text-brand">EduMatch AI</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">選課前，先看懂這門課適不適合你</h1>
          <p className="mt-3 max-w-2xl text-muted">
            統整台大、清大、陽明交大、政大等台灣各大學開放式課程，以及 MIT OCW、Coursera、edX 的完整大學課程，由 AI 剖析難易度、適合系所與授課風格，幫你避開「上了兩週才發現不適合」的坑。
          </p>
          <div className="mt-6 max-w-3xl">
            <SearchBar
              value={filters.query}
              subjects={SUBJECTS}
              onChange={(query) => setFilters({ ...filters, query })}
            />
          </div>
        </div>
      </header>

      {/* ===== 主要內容 ===== */}
      <main className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[260px_1fr]">
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          onReset={resetFilters}
          canReset={!isDefaultFilters(filters)}
        />

        <section aria-live="polite">
          <p className="mb-4 text-sm text-muted">
            共找到 <span className="font-bold text-ink">{results.length}</span> 門課程
          </p>

          {results.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center">
              <p className="text-4xl" aria-hidden="true">
                🔎
              </p>
              <p className="mt-4 text-lg font-bold">找不到符合條件的課程</p>
              <p className="mt-1 text-sm text-muted">試試其他關鍵字，或放寬篩選條件</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
              >
                清除所有篩選
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-line py-6 text-center text-xs text-muted">
        AI 剖析內容由 Claude 根據各課程公開資訊整理（2026 年 11 月），僅供參考；課程內容、費用與連結請以原平台為準。
        <br />
        收錄標準：僅收錄大學或專業機構開設、具完整學期結構的課程，不收錄短篇科普影片與非官方轉載。
      </footer>
    </div>
  )
}
