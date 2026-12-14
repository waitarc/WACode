import { useEffect, useState } from 'react'
import { useStore } from '../app/store'
import { lessons } from '../data/lessons'
import { back, go } from '../lib/router'
import { scrollToTop } from '../lib/scroll'
import { Button } from '../ui/kit'
import { CardBody } from '../ui/CardBody'
import { lessonPractice, practiceDone } from '../lib/practice'
import { Icon } from '../ui/icons'
import { Missing } from './Missing'

export function Lesson({ id }: { id: number }) {
  const lesson = lessons.find((l) => l.id === id)
  const { p, setPos, complete, tap } = useStore()
  const last = lesson ? lesson.cards.length - 1 : 0
  const [i, setI] = useState(() => (p.done.includes(id) ? 0 : Math.min(p.pos[id] ?? 0, last)))
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (!lesson || finished) return
    setPos(id, i)
    scrollToTop()
  }, [i, id, finished]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!lesson) return <Missing />

  if (finished) {
    const next = lessons.find((l) => l.id === id + 1)
    return (
      <div className="finish">
        <span className="tag open">Урок {id} пройден</span>
        <h1>{lesson.title}</h1>
        {lesson.outcome && (() => {
          const o = lesson.outcome
          const task = lessonPractice(lesson)
          const open = task && !practiceDone(p.work, id, task.practice) ? task : null
          const main = open?.practice.level === 'main'
          return (
            <dl className="outcome">
              <div><dt>Что вы узнали</dt><dd><ul>{o.learned.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
              <div><dt>Что вы сделали сами</dt><dd>
                {main ? 'Главное задание пока не отмечено.' : o.did}
                {open && <> <button type="button" className="textbtn" onClick={() => { setI(open.card); setFinished(false) }}>{main ? 'Вернуться к заданию' : 'Открыть задание по желанию'}</button></>}
              </dd></div>
              <div><dt>Какой результат у вас есть</dt><dd>{main ? 'Появится после задания.' : o.result}</dd></div>
              <div><dt>Что дальше</dt><dd>{o.next}</dd></div>
            </dl>
          )
        })()}
        <div className="stack">
          {next
            ? <Button wide icon="arrow" onClick={() => go(`lesson-${next.id}`)}>Урок {next.id}: {next.title}</Button>
            : <Button wide icon="arrow" onClick={() => go('course')}>Что дальше: полный курс</Button>}
          <Button wide kind="ghost" onClick={() => go('home')}>На главную</Button>
        </div>
      </div>
    )
  }

  const c = lesson.cards[i]
  const practiceAt = lessonPractice(lesson)?.card ?? -1
  const toPractice = () => { tap(); document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const move = (d: number) => { tap(); setI((v) => Math.max(0, Math.min(last, v + d))) }
  return (
    <>
      <div className="reader-top">
        <button type="button" className="icon-btn" onClick={() => back('marathon')} aria-label="Закрыть урок"><Icon name="close" /></button>
        <div className="segs">
          {lesson.cards.map((card, n) => (
            <button type="button" key={card.title} className={`${n <= i ? 'on' : ''} ${card.practice ? 'task' : ''}`} aria-current={n === i ? 'step' : undefined} aria-label={`Карточка ${n + 1}: ${card.title}${card.practice ? ', с практикой' : ''}`} onClick={() => setI(n)} />
          ))}
        </div>
        <span className="count">{i + 1}/{lesson.cards.length}</span>
      </div>

      <article className={`reading ${p.settings.textSize}`} key={i}>
        <p className="muted">Урок {id}. {lesson.title}</p>
        <h1>{c.title}</h1>
        {c.practice && <button type="button" className="jump" onClick={toPractice}><Icon name="target" size={15} />Перейти к заданию ↓</button>}
        {i === 0 && practiceAt > 0 && <p className="soon"><Icon name="target" size={15} />Сначала разберём тему. {lesson.cards[practiceAt].practice!.level === 'main' ? 'Задание' : 'Задание по желанию'} — на карточке {practiceAt + 1}.</p>}
        <CardBody lesson={id} card={c} />
      </article>

      <div className="dock">
        <button type="button" className="btn ghost square" onClick={() => move(-1)} disabled={i === 0} aria-label="Предыдущая карточка"><Icon name="back" /></button>
        {i < last
          ? <Button wide icon="arrow" onClick={() => setI(i + 1)}>Дальше</Button>
          : <Button wide icon="check" onClick={() => { complete(id); setFinished(true); scrollToTop() }}>{p.done.includes(id) ? 'К итогу урока' : 'Завершить урок'}</Button>}
      </div>
    </>
  )
}
