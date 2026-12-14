import { paintTelegram, tg } from './telegram'
export type ThemePref = 'system' | 'light' | 'dark'
export type Mode = 'light' | 'dark'
export const THEME_BG: Record<Mode, string> = { dark: '#0B0C0E', light: '#F4F4F6' }
const media = window.matchMedia('(prefers-color-scheme: light)')

export function resolveMode(pref: ThemePref): Mode {
  if (pref !== 'system') return pref
  const host = document.documentElement.dataset.theme
  return tg?.colorScheme ?? (host === 'light' || host === 'dark' ? host : media.matches ? 'light' : 'dark')
}
export function applyTheme(pref: ThemePref) {
  const mode = resolveMode(pref)
  document.documentElement.dataset.mode = mode
  paintTelegram(THEME_BG[mode])
}
/** Следит за сменой системной темы и темы Telegram. */
export function watchSystem(f: () => void) {
  media.addEventListener('change', f)
  tg?.onEvent?.('themeChanged', f)
  const obs = new MutationObserver(f)
  obs.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => { media.removeEventListener('change', f); tg?.offEvent?.('themeChanged', f); obs.disconnect() }
}
