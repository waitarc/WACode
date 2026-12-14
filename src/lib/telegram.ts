/** Тонкая обёртка над Telegram WebApp. Вне Telegram всё превращается в безопасные заглушки. */
type CloudCb = (err: unknown, value?: string) => void
type TG = {
  platform: string
  colorScheme?: 'light' | 'dark'
  onEvent?(e: 'themeChanged', f: () => void): void
  offEvent?(e: 'themeChanged', f: () => void): void
  version: string
  initDataUnsafe?: { user?: { first_name?: string; last_name?: string; username?: string; photo_url?: string } }
  ready(): void
  expand(): void
  isVersionAtLeast(v: string): boolean
  setHeaderColor(c: string): void
  setBackgroundColor(c: string): void
  setBottomBarColor?(c: string): void
  disableVerticalSwipes?(): void
  openLink(url: string): void
  openTelegramLink(url: string): void
  BackButton: { show(): void; hide(): void; onClick(f: () => void): void; offClick(f: () => void): void }
  HapticFeedback: { impactOccurred(s: 'light' | 'medium'): void; notificationOccurred(s: 'success' | 'warning'): void }
  CloudStorage: { getItems(keys: string[], cb: (err: unknown, values?: Record<string, string>) => void): void
    getItem(k: string, cb: CloudCb): void; setItem(k: string, v: string, cb?: CloudCb): void }
}
const raw = (window as unknown as { Telegram?: { WebApp?: TG } }).Telegram?.WebApp
export const tg = raw && raw.platform !== 'unknown' ? raw : undefined
const at = (v: string) => !!tg && tg.isVersionAtLeast(v)

export function initTelegram() {
  if (!tg) return
  tg.ready()
  tg.expand()
  if (at('7.7')) tg.disableVerticalSwipes?.()
}
/** Цвет шапки и подложки Telegram должен совпадать с темой приложения. */
export function paintTelegram(color: string) {
  if (at('6.1')) { tg!.setHeaderColor(color); tg!.setBackgroundColor(color) }
  if (at('7.10')) tg!.setBottomBarColor?.(color)
}
export const tgUser = () => tg?.initDataUnsafe?.user
export const hasBackButton = () => at('6.1')
export const hasCloud = () => at('6.9')
export function haptic(kind: 'tap' | 'success') {
  if (!at('6.1')) return
  if (kind === 'tap') tg!.HapticFeedback.impactOccurred('light')
  else tg!.HapticFeedback.notificationOccurred('success')
}
