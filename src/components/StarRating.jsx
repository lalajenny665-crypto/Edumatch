const LEVEL_TEXT = ['', '入門', '基礎', '中等', '進階', '高階']

// 難易度：5 格長條（填滿的格數＝難度），只用墨色，不額外增加顏色
export default function StarRating({ value }) {
  return (
    <span className="inline-flex items-center gap-3" aria-label={`難易度 ${value}／5，${LEVEL_TEXT[value]}`}>
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={`h-1.5 w-6 rounded-full ${n <= value ? 'bg-ink' : 'bg-chip'}`} />
        ))}
      </span>
      <span className="text-sm font-medium text-ink">
        {LEVEL_TEXT[value]}
        <span className="ml-1 text-muted">{value}/5</span>
      </span>
    </span>
  )
}
