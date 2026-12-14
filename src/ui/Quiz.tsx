import { useState } from 'react'
import type { Quiz } from '../data/types'
import { useStore } from '../app/store'
import { Icon } from './icons'

/** Короткая самопроверка: можно выбрать несколько вариантов, оценка не сохраняется. */
export function QuizBlock({ quiz }: { quiz: Quiz }) {
  const { tap } = useStore()
  const [picked, setPicked] = useState<number[]>([])
  const [checked, setChecked] = useState(false)
  const right = quiz.options.every((o, i) => o.correct === picked.includes(i))
  const toggle = (i: number) => { tap(); setChecked(false); setPicked((s) => s.includes(i) ? s.filter((x) => x !== i) : [...s, i]) }
  return (
    <section className="practice quiz" aria-label="Проверьте себя">
      <header>
        <span className="practice-tag"><Icon name="target" size={15} />Проверьте себя</span>
        <p>{quiz.question}</p>
      </header>
      <ul className="checks">
        {quiz.options.map((o, i) => (
          <li key={o.text} className={checked ? (o.correct === picked.includes(i) ? 'ok' : 'miss') : ''}>
            <button type="button" role="checkbox" aria-checked={picked.includes(i)} onClick={() => toggle(i)}>
              <i><Icon name="check" size={13} /></i><span>{o.text}</span>
            </button>
            {checked && <p className="why">{(quiz.verdicts ?? ['Да.', 'Нет.'])[o.correct ? 0 : 1]} {o.why}</p>}
          </li>
        ))}
      </ul>
      <button type="button" className="btn ghost wide" disabled={!picked.length} onClick={() => { tap(); setChecked(true) }}>Проверить</button>
      <p className="verdict" aria-live="polite">{checked ? (right ? 'Всё верно.' : 'Есть расхождения, посмотрите пояснения.') : ''}</p>
    </section>
  )
}
