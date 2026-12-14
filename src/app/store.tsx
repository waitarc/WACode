import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { applyTheme, watchSystem, type ThemePref } from '../lib/theme'
import { emptyProgress, loadCloud, loadLocal, save, type Progress } from '../lib/storage'
import { haptic } from '../lib/telegram'
import { lessons } from '../data/lessons'

type Store = {
  p: Progress
  loading: boolean
  storageOk: boolean
  isPaid: boolean
  doneCount: number
  nextLesson: number | null
  /** Урок, с которого продолжать: последний открытый незавершённый, иначе следующий по порядку. */
  resumeId: number | null
  totalCards: number
  readCards: number
  setPos(lesson: number, card: number): void
  complete(lesson: number): void
  markCopied(id: string): void
  setWork(key: string, value: string): void
  setSettings(s: Partial<Progress['settings']>): void
  setDemoPaid(v: boolean): void
  setTheme(t: ThemePref): void
  reset(): void
  tap(): void
}
const Ctx = createContext<Store | null>(null)
export const useStore = () => {
  const s = useContext(Ctx)
  if (!s) throw new Error('StoreProvider отсутствует')
  return s
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadLocal)
  const [p, setP] = useState(initial.data)
  const [loading, setLoading] = useState(true)
  const [storageOk, setStorageOk] = useState(initial.ok)

  useEffect(() => {
    let alive = true
    loadCloud().then((cloud) => {
      if (!alive) return
      if (cloud && cloud.updatedAt > initial.data.updatedAt) setP(cloud)
      setLoading(false)
    })
    return () => { alive = false }
  }, [initial])

  useEffect(() => { if (!loading && p.updatedAt) setStorageOk(save(p)) }, [p, loading])

  const theme = p.settings.theme
  useLayoutEffect(() => {
    applyTheme(theme)
    return theme === 'system' ? watchSystem(() => applyTheme('system')) : undefined
  }, [theme])

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setP((prev) => { const next = fn(prev); return next === prev ? prev : { ...next, updatedAt: Date.now() } })
  }, [])
  const log = (h: Progress['history'], type: 'start' | 'done', lesson: number) => [{ t: Date.now(), type, lesson }, ...h].slice(0, 30)

  const value = useMemo<Store>(() => {
    const totalCards = lessons.reduce((n, l) => n + l.cards.length, 0)
    const readCards = lessons.reduce((n, l) => n + (p.done.includes(l.id) ? l.cards.length : Math.min(p.pos[l.id] ?? 0, l.cards.length)), 0)
    const tap = () => { if (p.settings.haptics) haptic('tap') }
    return {
      p, loading, storageOk, totalCards, readCards, tap,
      isPaid: p.demoPaid,
      doneCount: p.done.length,
      nextLesson: lessons.find((l) => !p.done.includes(l.id))?.id ?? null,
      resumeId: p.last && !p.done.includes(p.last) ? p.last : lessons.find((l) => !p.done.includes(l.id))?.id ?? null,
      setPos: (lesson, card) => update((s) => {
        const started = s.history.some((h) => h.lesson === lesson)
        if (s.pos[lesson] === card && s.last === lesson && started) return s
        return { ...s, last: lesson, pos: { ...s.pos, [lesson]: card }, history: started ? s.history : log(s.history, 'start', lesson) }
      }),
      complete: (lesson) => {
        if (p.settings.haptics) haptic('success')
        update((s) => s.done.includes(lesson) ? s : { ...s, done: [...s.done, lesson], history: log(s.history, 'done', lesson) })
      },
      markCopied: (id) => update((s) => s.copied.includes(id) ? s : { ...s, copied: [...s.copied, id] }),
      setWork: (key, val) => update((s) => (s.work[key] ?? '') === val ? s : { ...s, work: { ...s.work, [key]: val } }),
      setSettings: (patch) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })),
      setTheme: (next) => {
        const apply = () => { flushSync(() => update((s) => ({ ...s, settings: { ...s.settings, theme: next } }))); applyTheme(next) }
        const doc = document as Document & { startViewTransition?: (f: () => void) => { finished: Promise<void>; ready: Promise<void> } }
        if (doc.startViewTransition) { const t = doc.startViewTransition(apply); t.ready.catch(() => {}); t.finished.catch(() => {}) } else apply()
      },
      setDemoPaid: (demoPaid) => update((s) => ({ ...s, demoPaid })),
      reset: () => update((s) => ({ ...emptyProgress(), settings: s.settings })),
    }
  }, [p, loading, storageOk, update])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
