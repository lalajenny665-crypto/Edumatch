export default function SearchBar({ value, onChange, subjects }) {
  return (
    <div>
      <label htmlFor="course-search" className="sr-only">
        搜尋課程
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted" aria-hidden="true">
          🔍
        </span>
        <input
          id="course-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="搜尋課程名稱、老師或關鍵字，例如：作業系統、會計、李宏毅"
          className="w-full rounded-2xl border border-line bg-surface py-4 pl-12 pr-4 text-base shadow-sm outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted">依科目找：</span>
        {subjects.map((word) => (
          <button
            key={word}
            type="button"
            onClick={() => onChange(value === word ? '' : word)}
            aria-pressed={value === word}
            className={`rounded-full border px-3 py-1 transition ${
              value === word
                ? 'border-brand bg-brand text-white'
                : 'border-line bg-surface text-ink hover:border-brand hover:text-brand'
            }`}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  )
}
