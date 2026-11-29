// 品牌標誌：墨色圓角方塊＋萊姆綠圓點，搭配字標
export default function Logo({ size = 'md' }) {
  const box = size === 'sm' ? 'size-7 rounded-[9px]' : 'size-8 rounded-[10px]'
  const dot = size === 'sm' ? 'size-2.5' : 'size-3'
  const text = size === 'sm' ? 'text-[15px]' : 'text-[17px]'
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`relative grid place-items-center bg-ink ${box}`} aria-hidden="true">
        <span className={`rounded-full bg-brand ${dot}`} />
      </span>
      <span className={`font-extrabold tracking-[-0.03em] text-ink ${text}`}>EduMatch</span>
    </span>
  )
}
