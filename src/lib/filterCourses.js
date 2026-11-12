// 篩選條件的預設值（「全部」）
export const DEFAULT_FILTERS = {
  query: '',
  fee: 'all', // all | free | paid
  year: 'all', // all | 2024+ | 2022-2023 | 2020-2021 | before2020
  slides: false, // 只看有書面講義 / PPT 的課程
  code: false, // 只看有程式碼範例 / 實作作業的課程
  language: 'all', // all | zh | en
}

export const FEE_OPTIONS = [
  { value: 'all', label: '全部' },
  { value: 'free', label: '免費' },
  { value: 'paid', label: '付費（含證書費）' },
]

export const YEAR_OPTIONS = [
  { value: 'all', label: '全部' },
  { value: '2024+', label: '2024 以後' },
  { value: '2022-2023', label: '2022–2023' },
  { value: '2020-2021', label: '2020–2021' },
  { value: 'before2020', label: '2020 以前' },
]

export const LANGUAGE_OPTIONS = [
  { value: 'all', label: '全部' },
  { value: 'zh', label: '中文' },
  { value: 'en', label: '英文' },
]

function matchYear(year, range) {
  if (range === 'all') return true
  if (year == null) return false // 年份未標示的課程只在「全部」時顯示
  switch (range) {
    case '2024+':
      return year >= 2024
    case '2022-2023':
      return year >= 2022 && year <= 2023
    case '2020-2021':
      return year >= 2020 && year <= 2021
    case 'before2020':
      return year < 2020
    default:
      return true
  }
}

function matchQuery(course, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const haystack = [
    course.title,
    course.subject,
    course.instructor,
    course.school,
    course.platformLabel,
    ...course.keywords,
    ...course.ai.topics,
  ]
    .join(' ')
    .toLowerCase()
  // 支援用空白分隔多個關鍵字，每個關鍵字都要符合
  return q.split(/\s+/).every((word) => haystack.includes(word))
}

// 所有條件都要同時符合（AND）
export function filterCourses(courses, filters) {
  return courses.filter(
    (c) =>
      matchQuery(c, filters.query) &&
      (filters.fee === 'all' || c.fee === filters.fee) &&
      matchYear(c.year, filters.year) &&
      (!filters.slides || c.hasSlides) &&
      (!filters.code || c.hasCode) &&
      (filters.language === 'all' || c.language === filters.language),
  )
}

export function isDefaultFilters(filters) {
  return Object.keys(DEFAULT_FILTERS).every((key) => filters[key] === DEFAULT_FILTERS[key])
}
