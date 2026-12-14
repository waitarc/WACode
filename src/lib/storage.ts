import { hasCloud, tg } from './telegram'
import type { ThemePref } from './theme'

export type Progress = {
  v: 1
  updatedAt: number
  done: number[]
  pos: Record<number, number>
  last: number | null
  history: { t: number; type: 'start' | 'done'; lesson: number }[]
  copied: string[]
  settings: { textSize: 'm' | 'l'; haptics: boolean; theme: ThemePref }
  demoPaid: boolean
  /** ответы из практики, ключ вида l1.name */
  work: Record<string, string>
}
export const emptyProgress = (): Progress => ({ v: 1, updatedAt: 0, done: [], pos: {}, last: null, history: [], copied: [], settings: { textSize: 'm', haptics: true, theme: 'system' }, demoPaid: false, work: {} })

const KEY = 'sborka_progress_v1'
/** Раньше ответы хранились по урокам (l3.name). Теперь это общие поля проекта (name). */
function moveWork(work: Record<string, string> = {}) {
  const next: Record<string, string> = {}
  const rename: Record<string, string> = { look: 'style' }
  for (const [key, value] of Object.entries(work)) {
    const old = /^l\d\.(.+)$/.exec(key)
    if (!old) { next[key] = value; continue }
    const id = rename[old[1]] ?? old[1]
    if (!old[1].startsWith('check.') && value.trim()) next[id] ||= value
  }
  return next
}

function parse(s: string | null | undefined): Progress | null {
  if (!s) return null
  try {
    const d = JSON.parse(s) as Progress
    if (d?.v !== 1 || !Array.isArray(d.done)) return null
    return { ...emptyProgress(), ...d, work: moveWork(d.work), settings: { ...emptyProgress().settings, ...d.settings } }
  } catch { return null }
}

export function loadLocal(): { data: Progress; ok: boolean } {
  try {
    const data = parse(localStorage.getItem(KEY)) ?? emptyProgress()
    localStorage.setItem(KEY + '_probe', '1')
    return { data, ok: true }
  } catch { return { data: emptyProgress(), ok: false } }
}

/** В облаке ответы лежат отдельно от прогресса и режутся на части: лимит значения 4096 символов. */
const WORK_KEYS = Array.from({ length: 4 }, (_, i) => `sborka_work_${i}`)
const chunks = (p: Progress) => {
  const json = JSON.stringify(p.work)
  return WORK_KEYS.map((key, i): [string, string] => [key, json.slice(i * 4000, (i + 1) * 4000)])
}

/** Облако Telegram: прогресс переезжает между устройствами. Ждём не дольше 2,5 с. */
export function loadCloud(): Promise<Progress | null> {
  if (!hasCloud()) return Promise.resolve(null)
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), 2500)
    const done = (p: Progress | null) => { clearTimeout(timer); resolve(p) }
    tg!.CloudStorage.getItems([KEY, ...WORK_KEYS], (err, values) => {
      const data = err || !values ? null : parse(values[KEY])
      if (!data) return done(null)
      for (const k of WORK_KEYS) sent.set(k, values![k] ?? '')
      try { Object.assign(data.work, moveWork(JSON.parse(WORK_KEYS.map((k) => values![k] ?? '').join('') || '{}'))) } catch { /* повреждённое значение пропускаем */ }
      done(data)
    })
  })
}

const sent = new Map<string, string>()
let pending: Progress | null = null
let timer = 0
function flushCloud() {
  clearTimeout(timer)
  const p = pending
  pending = null
  if (!p || !hasCloud()) return
  const values: [string, string][] = [[KEY, JSON.stringify({ ...p, work: {} })], ...chunks(p)]
  for (const [k, v] of values) {
    if (v.length > 4096 || (sent.get(k) ?? '') === v) continue
    sent.set(k, v)
    tg!.CloudStorage.setItem(k, v)
  }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushCloud() })

export function save(p: Progress): boolean {
  let ok = true
  try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { ok = false }
  // при наборе текста не шлём в облако каждую букву
  pending = p
  clearTimeout(timer)
  timer = window.setTimeout(flushCloud, 700)
  return ok
}
