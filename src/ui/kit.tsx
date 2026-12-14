import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Icon, type IconName } from './icons'
import { back, go } from '../lib/router'
import { copyText } from '../lib/clipboard'
import { useStore } from '../app/store'
import { hasBackButton } from '../lib/telegram'

export function Button({ children, onClick, kind = 'primary', icon, wide }: { children: ReactNode; onClick: () => void; kind?: 'primary' | 'ghost'; icon?: IconName; wide?: boolean }) {
  const { tap } = useStore()
  return (
    <button type="button" className={`btn ${kind} ${wide ? 'wide' : ''}`} onClick={() => { tap(); onClick() }}>
      <span>{children}</span>{icon && <Icon name={icon} size={18} />}
    </button>
  )
}
export function Head({ title, lead, to }: { title: string; lead?: string; to?: string }) {
  return (
    <header className="head">
      {to && !hasBackButton() && <button type="button" className="backlink" onClick={() => back(to)}><Icon name="back" size={16} />Назад</button>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}
export function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div className="meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      {Array.from({ length: max }, (_, i) => <i key={i} className={i < value ? 'on' : ''} />)}
    </div>
  )
}
export function Row({ title, sub, onClick, lead, end }: { title: string; sub?: string; onClick: () => void; lead?: ReactNode; end?: ReactNode }) {
  const { tap } = useStore()
  return (
    <button type="button" className="item" onClick={() => { tap(); onClick() }}>
      {lead && <span className="item-ic">{lead}</span>}
      <span className="item-main"><strong>{title}</strong>{sub && <small>{sub}</small>}</span>
      <span className="item-end">{end ?? <Icon name="chevron" size={16} />}</span>
    </button>
  )
}
export function Ring({ pct, size = 56, children }: { pct: number; size?: number; children?: ReactNode }) {
  const r = 24, c = 2 * Math.PI * r
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 54 54" aria-hidden="true">
        <circle cx="27" cy="27" r={r} />
        <circle cx="27" cy="27" r={r} className="val" style={{ strokeDasharray: c, strokeDashoffset: c * (1 - pct / 100), '--c': c } as React.CSSProperties} />
      </svg>
      <span>{children}</span>
    </span>
  )
}
export function SecHead({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return <div className="sec-head"><h2>{title}</h2>{action && <button type="button" className="textbtn" onClick={onAction}>{action}<Icon name="chevron" size={14} /></button>}</div>
}
export function Lock({ label = 'Полный курс' }: { label?: string }) { return <span className="tag lock"><Icon name="lock" size={13} /> {label}</span> }

export function CopyButton({ text, id, compact }: { text: string; id?: string; compact?: boolean }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle')
  const { markCopied, tap } = useStore()
  const timer = useRef<number>()
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <button type="button" className={`copy ${compact ? 'compact' : ''} ${state}`} aria-label={compact ? 'Копировать' : undefined} onClick={async () => {
      tap()
      const ok = await copyText(text)
      if (ok && id) markCopied(id)
      setState(ok ? 'ok' : 'fail')
      timer.current = window.setTimeout(() => setState('idle'), 2200)
    }}>
      <Icon name={state === 'ok' ? 'check' : 'copy'} size={16} />
      <span aria-live="polite" className={compact ? 'sr' : undefined}>{state === 'ok' ? 'Скопировано' : state === 'fail' ? 'Выделите и скопируйте вручную' : 'Копировать'}</span>
    </button>
  )
}

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    ref.current?.focus()
    document.body.style.overflow = 'hidden'
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current()
      if (e.key === 'Tab') {
        const f = ref.current!.querySelectorAll<HTMLElement>('button, a[href]')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last?.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }
    const nav = () => close.current()
    window.addEventListener('keydown', key)
    window.addEventListener('hashchange', nav)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key); window.removeEventListener('hashchange', nav); prev?.focus() }
  }, [])
  return createPortal(
    <div className="scrim" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head"><h2>{title}</h2><button type="button" className="icon-btn" onClick={onClose} aria-label="Закрыть"><Icon name="close" /></button></div>
        {children}
      </div>
    </div>,
    document.getElementById('overlay') ?? document.body,
  )
}

export function Paywall({ what, about, onClose }: { what: string; about: string; onClose: () => void }) {
  return (
    <Sheet title={what} onClose={onClose}>
      <p>{about}</p>
      <p className="muted">Входит в полный доступ вместе с программой из 7 модулей, расширенными промптами и разборами Skills.</p>
      <div className="notice">Оплата ещё не подключена, цена не объявлена. Никаких списаний здесь не происходит.</div>
      <div className="stack">
        <Button wide icon="arrow" onClick={() => { onClose(); go('course') }}>Посмотреть программу</Button>
        <Button wide kind="ghost" onClick={onClose}>Продолжить бесплатно</Button>
      </div>
    </Sheet>
  )
}
