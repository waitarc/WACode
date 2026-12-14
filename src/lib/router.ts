import { useSyncExternalStore } from 'react'
/** Маршруты вида #lesson-3. Чужие значения (в т. ч. #tgWebAppData=…) считаются главной. */
export type Route =
  | { name: 'home' | 'catalog' | 'marathon' | 'course' | 'prompts' | 'skills' | 'extras' | 'profile' | 'missing' }
  | { name: 'lesson'; id: number }
export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '')
  if (!h || h === 'home' || h.startsWith('tgWebApp')) return { name: 'home' }
  const m = /^lesson-(\d+)$/.exec(h)
  if (m) return { name: 'lesson', id: Number(m[1]) }
  if (h === 'catalog' || h === 'marathon' || h === 'course' || h === 'prompts' || h === 'skills' || h === 'extras' || h === 'profile') return { name: h }
  return { name: 'missing' }
}
let depth = 0
const subscribe = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }
export const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash)
export function go(to: string) { if (window.location.hash !== '#' + to) { depth++; window.location.hash = to } }
export function back(fallback: string) {
  if (depth > 0) { depth--; window.history.back() } else go(fallback)
}
