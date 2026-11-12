import { FEE_OPTIONS, LANGUAGE_OPTIONS, YEAR_OPTIONS } from '../lib/filterCourses'

function FilterGroup({ title, children }) {
  return (
    <fieldset className="border-b border-line pb-5 last:border-b-0 last:pb-0">
      <legend className="mb-3 text-sm font-semibold text-ink">{title}</legend>
      {children}
    </fieldset>
  )
}

function RadioList({ name, options, value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <label key={opt.value} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="size-4 accent-brand"
          />
          {opt.label}
        </label>
      ))}
    </div>
  )
}

export default function FilterPanel({ filters, onChange, onReset, canReset }) {
  const set = (key) => (value) => onChange({ ...filters, [key]: value })

  return (
    <aside className="h-fit rounded-2xl border border-line bg-surface p-5 shadow-sm lg:sticky lg:top-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-bold">篩選條件</h2>
        <button
          type="button"
          onClick={onReset}
          disabled={!canReset}
          className="text-sm text-brand transition hover:underline disabled:cursor-default disabled:text-muted/50 disabled:no-underline"
        >
          清除全部
        </button>
      </div>

      <div className="flex flex-col gap-5">
        <FilterGroup title="💰 費用">
          <RadioList name="fee" options={FEE_OPTIONS} value={filters.fee} onChange={set('fee')} />
        </FilterGroup>

        <FilterGroup title="📅 年份">
          <RadioList name="year" options={YEAR_OPTIONS} value={filters.year} onChange={set('year')} />
        </FilterGroup>

        <FilterGroup title="📎 附屬資源">
          <div className="flex flex-col gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={filters.slides}
                onChange={(e) => set('slides')(e.target.checked)}
                className="size-4 accent-brand"
              />
              包含書面講義 / PPT 簡報
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={filters.code}
                onChange={(e) => set('code')(e.target.checked)}
                className="size-4 accent-brand"
              />
              包含程式碼範例 / 實作作業
            </label>
          </div>
        </FilterGroup>

        <FilterGroup title="🗣️ 授課語言">
          <RadioList name="language" options={LANGUAGE_OPTIONS} value={filters.language} onChange={set('language')} />
        </FilterGroup>
      </div>
    </aside>
  )
}
