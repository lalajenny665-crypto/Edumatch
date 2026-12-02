// 常見問題：白色圓角手風琴，右側灰色「＋」按鈕，展開時轉成「×」
export default function Faq({ items }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      {items.map(({ q, a }) => (
        <details key={q} className="group rounded-[22px] bg-surface px-5 py-1 sm:px-7 transition open:pb-4">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-base font-medium sm:text-[17px] tracking-[-0.01em] text-ink">
            {q}
            <span
              className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-chip text-lg text-body transition group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="max-w-2xl pb-2 text-[15px] leading-relaxed text-body">{a}</p>
        </details>
      ))}
    </div>
  )
}
