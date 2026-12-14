import { Component, useEffect, useRef, type ReactNode } from 'react'
import { useStore } from './store'
import { back, go, parse, useHash, type Route } from '../lib/router'
import { hasBackButton, tg } from '../lib/telegram'
import { Icon, type IconName } from '../ui/icons'
import { Home } from '../screens/Home'
import { Catalog } from '../screens/Catalog'
import { Marathon } from '../screens/Marathon'
import { Lesson } from '../screens/Lesson'
import { Course } from '../screens/Course'
import { Prompts } from '../screens/Prompts'
import { Skills } from '../screens/Skills'
import { Extras } from '../screens/Extras'
import { Profile } from '../screens/Profile'
import { Missing } from '../screens/Missing'
import { scrollToTop } from '../lib/scroll'

const tabs: { id: 'home' | 'catalog' | 'profile'; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Главная', icon: 'home' },
  { id: 'catalog', label: 'Каталог', icon: 'catalog' },
  { id: 'profile', label: 'Профиль', icon: 'profile' },
]
const parent: Partial<Record<Route['name'], string>> = { marathon: 'catalog', course: 'catalog', prompts: 'catalog', skills: 'catalog', extras: 'catalog', lesson: 'marathon' }

function screen(r: Route) {
  switch (r.name) {
    case 'home': return <Home />
    case 'catalog': return <Catalog />
    case 'marathon': return <Marathon />
    case 'lesson': return <Lesson id={r.id} />
    case 'course': return <Course />
    case 'prompts': return <Prompts />
    case 'skills': return <Skills />
    case 'extras': return <Extras />
    case 'profile': return <Profile />
    default: return <Missing />
  }
}

export function App() {
  const route = parse(useHash())
  const key = route.name === 'lesson' ? `lesson-${route.id}` : route.name
  const { loading, storageOk } = useStore()
  const up = parent[route.name]

  useEffect(() => { scrollToTop() }, [key])
  useEffect(() => {
    if (!hasBackButton()) return
    if (!up) { tg!.BackButton.hide(); return }
    const f = () => back(up)
    tg!.BackButton.onClick(f); tg!.BackButton.show()
    return () => tg!.BackButton.offClick(f)
  }, [up, key])

  // направление перехода между разделами: вперёд по таб-бару — справа, назад — слева
  const idx = tabs.findIndex((t) => t.id === (route.name === 'home' || route.name === 'profile' ? route.name : 'catalog'))
  const nav = useRef({ key, idx, dir: '' })
  if (nav.current.key !== key) nav.current = { key, idx, dir: idx > nav.current.idx ? 'from-right' : idx < nav.current.idx ? 'from-left' : '' }

  if (loading) return <div className="boot" aria-busy="true"><div className="boot-mark"><i /><i /><i /></div><p>Загружаем прогресс…</p></div>

  const active = route.name === 'home' || route.name === 'profile' ? route.name : route.name === 'missing' ? null : 'catalog'
  return (
    <>
      <main className={`screen ${route.name} ${nav.current.dir}`} key={key}>
        {!storageOk && <div className="notice warn" role="alert">Прогресс не сохраняется: браузер запретил хранилище. Он пропадёт после закрытия.</div>}
        {screen(route)}
      </main>
      {route.name !== 'lesson' && (
        <nav className="tabs" aria-label="Разделы" style={{ '--i': tabs.findIndex((t) => t.id === active) } as React.CSSProperties}>
          {active && <i className="tabs-thumb" aria-hidden="true" />}
          {tabs.map((t) => (
            <button type="button" key={t.id} className={active === t.id ? 'on' : ''} aria-current={active === t.id ? 'page' : undefined} onClick={() => go(t.id)}>
              <Icon name={t.icon} size={20} /><span>{t.label}</span>
            </button>
          ))}
        </nav>
      )}
      {/* сюда выносятся шторки, чтобы они перекрывали всё окно приложения */}
      <div id="overlay" />
    </>
  )
}

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return <div className="boot" role="alert"><p>Что-то сломалось при отрисовке экрана.</p><button type="button" className="btn primary" onClick={() => { window.location.hash = 'home'; window.location.reload() }}>Перезапустить</button></div>
  }
}
