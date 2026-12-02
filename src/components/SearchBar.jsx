function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

// 主搜尋框：大尺寸、柔和陰影，是工作區的視覺焦點
export default function SearchBar({ value, onChange }) {
  return (
    <div>
      <label htmlFor="course-search" className="sr-only">
        搜尋課程
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex sm:left-6 items-center text-ink" aria-hidden="true">
          <SearchIcon />
        </span>
        <input
          id="course-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="搜尋課程名稱、老師或關鍵字，例如：作業系統、會計、李宏毅"
          className="h-14 w-full rounded-[18px] border border-line bg-white pl-12 pr-20 text-base sm:h-[68px] sm:rounded-[22px] sm:pl-[60px] sm:pr-28 sm:text-lg text-ink shadow-[0_10px_40px_-16px_rgba(27,27,24,0.18)] outline-none transition placeholder:text-muted focus:border-ink/25 focus:shadow-[0_14px_44px_-14px_rgba(27,27,24,0.26)] [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-[12px] bg-chip px-3 py-1.5 text-sm font-medium text-body transition hover:bg-line hover:text-ink"
          >
            清除
          </button>
        )}
      </div>
    </div>
  )
}
