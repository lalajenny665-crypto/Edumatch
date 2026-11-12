// 課程連結健康檢查：npm run check-links
// 逐一打開 src/data/courses.json 裡的每個課程網址，確認：
//   1. 網頁能正常開啟（HTTP 狀態碼 2xx）
//   2. 網頁內容真的有這門課（含有 verifyText，例如老師名字或課號）
//   3. 沒有出現「找不到頁面」「播放清單不存在」等字樣
// 建議每個月、或新增課程後執行一次。
import { readFile } from 'node:fs/promises'

const courses = JSON.parse(await readFile(new URL('../src/data/courses.json', import.meta.url), 'utf8'))

const NOT_FOUND_PATTERNS = [
  'page not found',
  'this playlist does not exist',
  '此播放清單不存在',
  '找不到頁面',
  '頁面不存在',
  '查無此課程',
  '课程不存在',
]

// 這些網站會擋自動化程式，或內容要等網頁程式載入後才出現，需要手動點開確認
const MANUAL_CHECK_HOSTS = ['bilibili.com', 'ctld.video.nccu.edu.tw']

// 這些狀態碼通常代表「網站擋掉自動程式」，用瀏覽器打開多半是正常的
const BLOCKED_STATUS = [401, 403, 429]

const TIMEOUT_MS = 20000
const CONCURRENCY = 5

async function check(course) {
  const host = new URL(course.url).hostname
  if (MANUAL_CHECK_HOSTS.some((h) => host.endsWith(h))) {
    return { course, level: 'MANUAL', note: '此網站會阻擋自動檢查，請手動點開確認' }
  }
  try {
    const res = await fetch(course.url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',
        'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8',
      },
    })
    if (BLOCKED_STATUS.includes(res.status)) {
      return { course, level: 'MANUAL', note: `HTTP ${res.status}：網站阻擋自動檢查，請手動點開確認` }
    }
    if (!res.ok) return { course, level: 'FAIL', note: `HTTP ${res.status}` }

    const html = (await res.text()).toLowerCase()
    const hit = NOT_FOUND_PATTERNS.find((p) => html.includes(p))
    if (hit) return { course, level: 'FAIL', note: `頁面出現「${hit}」` }

    const finalPath = new URL(res.url).pathname
    if (finalPath === '/' && new URL(course.url).pathname !== '/') {
      return { course, level: 'FAIL', note: `被導回網站首頁（${res.url}）` }
    }
    if (course.verifyText && !html.includes(course.verifyText.toLowerCase())) {
      return { course, level: 'WARN', note: `頁面裡找不到「${course.verifyText}」，可能是錯的課程或需要手動確認` }
    }
    return { course, level: 'OK', note: '' }
  } catch (err) {
    const reason = err.name === 'TimeoutError' ? '連線逾時' : err.message
    return { course, level: 'FAIL', note: reason }
  }
}

const results = []
for (let i = 0; i < courses.length; i += CONCURRENCY) {
  const batch = courses.slice(i, i + CONCURRENCY)
  results.push(...(await Promise.all(batch.map(check))))
  process.stdout.write(`\r檢查中… ${results.length}/${courses.length}`)
}
console.log('\n')

const ICON = { OK: '✅', WARN: '⚠️ ', FAIL: '❌', MANUAL: '👀' }
for (const r of results) {
  if (r.level === 'OK') continue
  console.log(`${ICON[r.level]} [${r.course.id}] ${r.course.title}`)
  console.log(`   ${r.course.url}`)
  console.log(`   → ${r.note}\n`)
}

const count = (lv) => results.filter((r) => r.level === lv).length
console.log(`結果：✅ 正常 ${count('OK')}　⚠️ 需確認 ${count('WARN')}　❌ 失效 ${count('FAIL')}　👀 需手動 ${count('MANUAL')}`)
process.exitCode = count('FAIL') > 0 ? 1 : 0
