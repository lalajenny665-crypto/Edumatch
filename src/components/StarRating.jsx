const LEVEL_TEXT = ['', '入門', '基礎', '中等', '進階', '高階']

export default function StarRating({ value }) {
  return (
    <span className="inline-flex items-center gap-2" aria-label={`難易度 ${value} 顆星（滿分 5 顆）`}>
      <span className="text-base leading-none tracking-wider" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= value ? 'text-star' : 'text-line'}>
            ★
          </span>
        ))}
      </span>
      <span className="text-xs text-muted">{LEVEL_TEXT[value]}</span>
    </span>
  )
}
