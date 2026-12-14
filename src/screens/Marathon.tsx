import { useStore } from '../app/store'
import { lessons } from '../data/lessons'
import { go } from '../lib/router'
import { plural } from '../lib/plural'
import { Head, Meter } from '../ui/kit'
import { Icon } from '../ui/icons'

export function Marathon() {
  const { p, doneCount, resumeId } = useStore()
  const minutes = lessons.reduce((n, l) => n + l.minutes, 0)
  return (
    <>
      <Head to="catalog" title="Бесплатный марафон" lead={`7 уроков, вместе с практикой примерно ${minutes} ${plural(minutes, 'минута', 'минуты', 'минут')}. Лучше идти по порядку, но открыты все.`} />
      <div className="meter-line"><Meter value={doneCount} max={7} label="Пройдено уроков" /><span>{doneCount}/7</span></div>
      <ol className="route">
        {lessons.map((l) => {
          const done = p.done.includes(l.id)
          const pos = p.pos[l.id]
          const state = done ? 'done' : l.id === resumeId ? 'now' : ''
          return (
            <li key={l.id} className={state}>
              <button type="button" className="press" onClick={() => go(`lesson-${l.id}`)}>
                <span className="num">{done ? <Icon name="check" size={16} /> : l.id}</span>
                <span className="route-main">
                  <strong>{l.title}</strong>
                  <span>{l.summary}</span>
                  <small>{done ? 'Пройден' : pos ? `Остановились на карточке ${pos + 1} из ${l.cards.length}` : `${l.cards.length} карточек, ${l.minutes} мин`}</small>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </>
  )
}
