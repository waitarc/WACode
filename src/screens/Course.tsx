import { useState } from 'react'
import { useStore } from '../app/store'
import { course } from '../data/course'
import { plural } from '../lib/plural'
import { back } from '../lib/router'
import { hasBackButton } from '../lib/telegram'
import { Button, Lock, Paywall, SecHead, Sheet } from '../ui/kit'
import { Icon } from '../ui/icons'

export function Course() {
  const { isPaid } = useStore()
  const [open, setOpen] = useState(0)
  const [pick, setPick] = useState<{ title: string; module: string; result: string } | null>(null)
  const [buy, setBuy] = useState(false)
  const topics = course.reduce((n, m) => n + m.lessons.length, 0)
  return (
    <>
      {!hasBackButton() && <button type="button" className="backlink" onClick={() => back('catalog')}><Icon name="back" size={16} />Каталог</button>}
      <header className="product static">
        <span className="product-top">{isPaid ? <span className="tag">Демо-доступ</span> : <Lock label="По доступу" />}</span>
        <span className="cover-blocks big" aria-hidden="true">{course.map((m) => <i key={m.title} />)}</span>
        <h1>Полный курс</h1>
        <span className="product-lead">Для тех, кто собрал первый сайт и хочет брать задачи сложнее и зарабатывать на них регулярно.</span>
        <span className="product-foot"><span>{course.length} {plural(course.length, 'модуль', 'модуля', 'модулей')}</span><span>{topics} {plural(topics, 'тема', 'темы', 'тем')}</span></span>
      </header>

      <section>
        <SecHead title="Программа" />
        <p className="section-lead">Тексты уроков ещё пишутся. Здесь видно, что войдёт в каждый модуль.</p>
        <div className="modules">
          {course.map((m, n) => (
            <div key={m.title} className={`module ${open === n ? 'open' : ''}`}>
              <h3><button type="button" aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>
                <span className="num">{n + 1}</span>
                <span><strong>{m.title}</strong><small>{m.lessons.length} {plural(m.lessons.length, 'тема', 'темы', 'тем')}</small></span>
                <Icon name="chevron" size={16} />
              </button></h3>
              <div className="collapse">
                <div className="module-body">
                  <p className="result"><span>Результат</span>{m.result}</p>
                  <ul>{m.lessons.map((l) => (
                    <li key={l}><button type="button" tabIndex={open === n ? 0 : -1} onClick={() => setPick({ title: l, module: m.title, result: m.result })}><span>{l}</span><Icon name={isPaid ? 'clock' : 'lock'} size={14} /></button></li>
                  ))}</ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {!isPaid && <div className="entry"><h2>Один доступ ко всему</h2><p>Программа курса, расширенные промпты и разборы Skills.</p><Button wide icon="arrow" onClick={() => setBuy(true)}>Как получить доступ</Button></div>}
      {buy && <Paywall what="Полный доступ" about="Программа, расширенные промпты и разборы Skills в одном доступе." onClose={() => setBuy(false)} />}
      {pick && (isPaid
        ? <Sheet title={pick.title} onClose={() => setPick(null)}><p>Модуль «{pick.module}». {pick.result}</p><div className="notice">Урок в разработке. Он появится здесь после публикации.</div><Button wide kind="ghost" onClick={() => setPick(null)}>Понятно</Button></Sheet>
        : <Paywall what={pick.title} about={`Тема модуля «${pick.module}». Итог модуля: ${pick.result.charAt(0).toLowerCase()}${pick.result.slice(1)}`} onClose={() => setPick(null)} />)}
    </>
  )
}
