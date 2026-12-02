import SubjectIcon from './SubjectIcon'
import { DEFAULT_FILTERS, FEE_OPTIONS, LANGUAGE_OPTIONS, YEAR_OPTIONS, filterCourses } from '../lib/filterCourses'

// 側欄的一列：左邊小方塊＋文字，右邊數量；選取時整列變成灰底粗體
const ROW =
  'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] px-3 py-2 text-[15px] text-body transition hover:bg-chip/60'
const ROW_ACTIVE = 'bg-chip font-semibold text-ink hover:bg-chip'

function Count({ n }) {
  return <span className="text-xs tabular-nums text-muted">{n}</span>
}

function Section({ title, children }) {
  return (
    <fieldset className="mt-8 first:mt-0">
      <legend className="text-eyebrow mb-2 px-3">{title}</legend>
      <div className="flex flex-col gap-0.5">{children}</div>
    </fieldset>
  )
}

function OptionRow({ type, name, checked, onChange, label, count }) {
  return (
    <label
      className={`${ROW} has-focus-visible:ring-2 has-focus-visible:ring-ink/20 ${checked ? ROW_ACTIVE : ''}`}
    >
      <span className="flex items-center gap-3">
        <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
        <span
          className={`grid size-3.5 place-items-center transition ${
            type === 'radio' ? 'rounded-full' : 'rounded-[4px]'
          } ${checked ? 'bg-ink' : 'bg-chip ring-1 ring-line'}`}
          aria-hidden="true"
        >
          {checked && <span className={`size-1.5 bg-brand ${type === 'radio' ? 'rounded-full' : 'rounded-[1px]'}`} />}
        </span>
        {label}
      </span>
      {count != null && <Count n={count} />}
    </label>
  )
}

export default function FilterPanel({ id, className = '', courses, subjects, filters, onChange, onReset, canReset }) {
  const set = (key, value) => onChange({ ...filters, [key]: value })
  // 每個選項旁的數字：只套用該選項時會有幾門課（跟目前其他篩選無關，數字固定不跳動）
  const countFor = (key, value) => filterCourses(courses, { ...DEFAULT_FILTERS, [key]: value }).length

  const radioSection = (title, key, options) => (
    <Section title={title}>
      {options.map((opt) => (
        <OptionRow
          key={opt.value}
          type="radio"
          name={key}
          checked={filters[key] === opt.value}
          onChange={() => set(key, opt.value)}
          label={opt.label}
          count={countFor(key, opt.value)}
        />
      ))}
    </Section>
  )

  return (
    <aside id={id} className={`${className} border-line p-5 lg:sticky lg:block lg:border-b-0 lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto lg:border-r [scrollbar-width:thin] [scrollbar-color:var(--color-line)_transparent]`}>
      {/* 瀏覽：全部課程＋科目清單（點選＝搜尋該科目） */}
      <Section title="瀏覽">
        <button
          type="button"
          onClick={() => set('query', '')}
          aria-pressed={filters.query === ''}
          className={`${ROW} ${filters.query === '' ? ROW_ACTIVE : ''}`}
        >
          <span>全部課程</span>
          <Count n={courses.length} />
        </button>
      </Section>

      <Section title="科目">
        {subjects.map(({ name, count }) => {
          const active = filters.query === name
          return (
            <button
              key={name}
              type="button"
              onClick={() => set('query', active ? '' : name)}
              aria-pressed={active}
              className={`${ROW} ${active ? ROW_ACTIVE : ''}`}
            >
              <span className="flex items-center gap-3">
                <SubjectIcon
                  subject={name}
                  className={`size-[18px] shrink-0 text-ink ${active ? '[--tile:var(--color-chip)]' : '[--tile:var(--color-surface)]'}`}
                />
                {name}
              </span>
              <Count n={count} />
            </button>
          )
        })}
      </Section>

      {radioSection('費用', 'fee', FEE_OPTIONS)}
      {radioSection('年份', 'year', YEAR_OPTIONS)}

      <Section title="附屬資源">
        <OptionRow
          type="checkbox"
          checked={filters.slides}
          onChange={(e) => set('slides', e.target.checked)}
          label="書面講義 / PPT"
          count={countFor('slides', true)}
        />
        <OptionRow
          type="checkbox"
          checked={filters.code}
          onChange={(e) => set('code', e.target.checked)}
          label="程式碼 / 實作作業"
          count={countFor('code', true)}
        />
      </Section>

      {radioSection('授課語言', 'language', LANGUAGE_OPTIONS)}

      <button
        type="button"
        onClick={onReset}
        disabled={!canReset}
        className="mt-8 w-full rounded-[12px] border border-line px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-chip disabled:cursor-default disabled:text-muted/60 disabled:hover:bg-transparent"
      >
        清除全部篩選
      </button>
    </aside>
  )
}
