// 科目線條圖示（48×48）
// 線條顏色跟隨文字顏色（currentColor），點綴色讀取 CSS 變數 --accent（預設萊姆綠），
// 需要「蓋住線條」的圓點讀取 --tile（放圖示的底色）。
const A = 'var(--accent, var(--color-brand))'
const T = 'var(--tile, #edece7)'
const INK = '#1b1b18'
const BUBBLE = 'M10 9h28a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-8 7v-7h-4a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4Z'
const DASH = '2 3.5'

const ICONS = {
  計算機概論: (
    <>
      <rect x="17" y="17" width="14" height="14" rx="3" fill={A} stroke="none" />
      <rect x="11" y="11" width="26" height="26" rx="5" />
      <path d="M18 5v6M24 5v6M30 5v6M18 37v6M24 37v6M30 37v6M5 18h6M5 24h6M5 30h6M37 18h6M37 24h6M37 30h6" />
    </>
  ),
  程式設計: (
    <>
      <rect x="27" y="28" width="8" height="3.5" rx="1.5" fill={A} stroke="none" />
      <rect x="6" y="9" width="36" height="30" rx="5" />
      <path d="M6 17h36" />
      <circle cx="11" cy="13" r="1" fill="currentColor" />
      <circle cx="15" cy="13" r="1" fill="currentColor" />
      <path d="M18 23l-4 4 4 4M23 32l3-10" />
    </>
  ),
  微積分: (
    <>
      <path d="M10 40V30C16 30 20 14 28 16C33 17 34 26 38 25V40Z" fill={A} stroke="none" />
      <path d="M8 6v34h34" />
      <path d="M10 30C16 30 20 14 28 16C33 17 34 26 41 23" />
    </>
  ),
  線性代數: (
    <>
      <path d="M10 38L18 20L40 14L32 32Z" fill={A} stroke="none" />
      <path d="M18 20L40 14M32 32L40 14" strokeDasharray={DASH} />
      <path d="M10 38L18 20M10 38L32 32" />
      <circle cx="18" cy="20" r="2.4" fill="currentColor" />
      <circle cx="32" cy="32" r="2.4" fill="currentColor" />
      <circle cx="10" cy="38" r="2.4" fill="currentColor" />
    </>
  ),
  統計學: (
    <>
      <rect x="18" y="18" width="6" height="22" rx="1.5" fill={A} />
      <rect x="9" y="26" width="6" height="14" rx="1.5" />
      <rect x="27" y="22" width="6" height="18" rx="1.5" />
      <rect x="36" y="31" width="6" height="9" rx="1.5" />
      <path d="M5 40h38" />
      <path d="M6 20C12 20 14 7 21 7C28 7 31 22 43 24" strokeDasharray={DASH} />
    </>
  ),
  機器學習: (
    <>
      <path d="M10 14L24 10M10 14L24 24M10 14L24 38M10 34L24 10M10 34L24 24M10 34L24 38M24 10L38 24M24 24L38 24M24 38L38 24" />
      {[
        [10, 14],
        [10, 34],
        [24, 10],
        [24, 24],
        [24, 38],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill={T} />
      ))}
      <circle cx="38" cy="24" r="5" fill={A} />
    </>
  ),
  經濟學: (
    <>
      <path d="M8 6v34h34" />
      <path d="M13 12L38 36M13 36L38 12" />
      <path d="M25.5 24v16M8 24h17.5" strokeDasharray={DASH} />
      <circle cx="25.5" cy="24" r="4" fill={A} />
    </>
  ),
  會計學: (
    <>
      <path d="M12 6h24v36l-4-3-4 3-4-3-4 3-4-3-4 3Z" />
      <path d="M17 13h14M17 19h9" />
      <rect x="17" y="25" width="14" height="6" rx="2" fill={A} />
    </>
  ),
  刑法: (
    <>
      <path d="M24 9v31M16 40h16M9 14h30" />
      <circle cx="24" cy="8" r="2.2" fill="currentColor" />
      <path d="M9 14L5 27M9 14l4 13M39 14l-4 13M39 14l4 13" />
      <path d="M4 27h10a5 5 0 0 1-10 0ZM34 27h10a5 5 0 0 1-10 0Z" fill={A} />
    </>
  ),
  普通化學: (
    <>
      <path d="M14.5 30h19l4.5 8c1.5 3 0 4-3 4H13c-3 0-4.5-1-3-4Z" fill={A} stroke="none" />
      <path d="M18 6h12M21 6v12L10 38c-1.5 3 0 4 3 4h22c3 0 4.5-1 3-4L27 18V6" />
      <circle cx="21" cy="35" r="1.6" />
      <circle cx="27" cy="31" r="1.1" />
    </>
  ),
  普通物理: (
    <>
      <path d="M10 8h28" />
      <path d="M24 8l8.2 21" />
      <path d="M12 31Q24 40 36 31" strokeDasharray={DASH} />
      <circle cx="14" cy="33" r="4.5" strokeDasharray="2 3" />
      <circle cx="34" cy="33.5" r="5" fill={A} />
    </>
  ),
  電子學: (
    <>
      <path d="M6 24V10h16M26 10h16v14M22 5v10M26 5v10" />
      <path d="M9 24h4l3-6 4 12 4-12 4 12 4-12 3 6h4" />
      <circle cx="6" cy="24" r="3" fill={A} />
      <circle cx="42" cy="24" r="3" fill={A} />
    </>
  ),
  作業系統: (
    <>
      <path d="M6 31l18 9 18-9M6 24l18 9 18-9" />
      <path d="M24 8l18 9-18 9-18-9Z" fill={A} />
    </>
  ),
}

// 語言類：綠色對話框＋字元
const LANG_GLYPH = { 日文: 'あ', 法文: 'É', 英文: 'Aa' }

export default function SubjectIcon({ subject, className = 'size-14' }) {
  const glyph = LANG_GLYPH[subject]
  const body = glyph ? (
    <>
      <path d={BUBBLE} fill={A} />
      <text
        x="24"
        y="28.5"
        textAnchor="middle"
        fontSize={glyph.length > 1 ? 14 : 15}
        fontWeight="700"
        fill={INK}
        stroke="none"
        fontFamily="Inter, 'Noto Sans TC', sans-serif"
      >
        {glyph}
      </text>
    </>
  ) : (
    (ICONS[subject] ?? ICONS['計算機概論'])
  )

  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {body}
    </svg>
  )
}
