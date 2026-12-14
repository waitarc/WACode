import type { Card } from '../data/types'
import { CopyButton } from './kit'
import { Icon, type IconName } from './icons'
import { PracticeBlock } from './Practice'
import { QuizBlock } from './Quiz'

function Label({ icon, children }: { icon: IconName; children: string }) {
  return <b><Icon name={icon} size={15} />{children}</b>
}

/** Одна карточка урока. Блоки выводятся только те, что есть в данных. */
export function CardBody({ lesson, card: c }: { lesson: number; card: Card }) {
  return (
    <>
      {c.text.map((t) => typeof t === 'string' ? <p key={t}>{t}</p> : <h2 key={t.h}>{t.h}</h2>)}
      {c.list && <ul>{c.list.map((t) => <li key={t}>{t}</li>)}</ul>}
      {c.steps && <ol className="numbered">{c.steps.map((t) => <li key={t}>{t}</li>)}</ol>}
      {c.code && <div className="slip"><div className="slip-head"><span>{c.codeLabel ?? 'Можно скопировать'}</span><CopyButton text={c.code} /></div><pre>{c.code}</pre></div>}
      {c.example && <aside className="example"><Label icon="layers">Пример из практики</Label>{[c.example].flat().map((t) => <p key={t}>{t}</p>)}</aside>}
      {c.compare && (
        <div className="compare">
          <div className="bad"><Label icon="close">Плохо</Label><p>{c.compare.bad}</p></div>
          <div className="good"><Label icon="check">Хорошо</Label><p>{c.compare.good}</p></div>
          {c.compare.why && <p className="why">{c.compare.why}</p>}
        </div>
      )}
      {c.practice && <PracticeBlock lesson={lesson} practice={c.practice} />}
      {c.note && <aside className="note"><Label icon="alert">Важно</Label><p>{c.note}</p></aside>}
      {c.quiz && <QuizBlock quiz={c.quiz} />}
      {c.key && <aside className="keyline"><Label icon="bulb">Главное</Label><p>{c.key}</p></aside>}
      {(c.simple || c.terms) && (
        <aside className="simple">
          <Label icon="info">Простыми словами</Label>
          {c.simple && <p>{c.simple}</p>}
          {c.terms && <dl>{c.terms.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>}
        </aside>
      )}
    </>
  )
}
