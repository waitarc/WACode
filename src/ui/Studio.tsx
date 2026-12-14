import { useEffect, useState } from 'react'
import { Icon } from './icons'

const stages = ['Идея', 'Работа с ИИ', 'Готовый сайт'] as const
const idea = 'Сайт для пекарни у дома: цены на торты и кнопка заказа.'
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Живой пример пути: идея → диалог с ИИ → сайт. Проигрывается один раз и останавливается на результате. */
export function Studio() {
  const [stage, setStage] = useState(() => (still() ? 2 : 0))
  const [auto, setAuto] = useState(() => !still())
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!auto) return
    if (stage === 2) { setAuto(false); return }
    const t = window.setTimeout(() => setStage(stage + 1), stage === 0 ? 2800 : 3600)
    return () => clearTimeout(t)
  }, [stage, auto, run])

  const show = (n: number) => `studio-pane ${stage === n ? 'on' : ''}`
  return (
    <div className="studio">
      <div className="studio-tabs" role="group" aria-label="Этапы примера">
        {stages.map((s, n) => (
          <button type="button" key={s} aria-pressed={stage === n} className={stage === n ? 'on' : stage > n ? 'past' : ''} onClick={() => { setAuto(false); setStage(n) }}>
            <i />{s}
          </button>
        ))}
      </div>

      <div className="studio-stage" key={run}>
        <div className={show(0)} aria-hidden={stage !== 0}>
          <span className="studio-label">Ваша задача обычными словами</span>
          <p className="studio-idea">{idea}<span className="caret" /></p>
          <div className="studio-hints"><span>для кого</span><span>какое действие</span><span>что показать</span></div>
        </div>

        <div className={show(1)} aria-hidden={stage !== 1}>
          <p className="bubble me">{idea}</p>
          <div className="bubble ai">
            <span><Icon name="spark" size={15} /> Собираю страницу</span>
            <ul>
              <li><Icon name="check" size={14} />Структура: 4 блока</li>
              <li><Icon name="check" size={14} />Тексты и меню с ценами</li>
              <li><Icon name="check" size={14} />Версия для телефона</li>
            </ul>
          </div>
        </div>

        <div className={show(2)} aria-hidden={stage !== 2}>
          <div className="mini">
            <div className="mini-bar"><Icon name="lock" size={11} />teply-ugol.netlify.app</div>
            <div className="mini-body">
              <div className="mini-top"><b>Тёплый угол</b><span>Меню</span></div>
              <div className="mini-hero">
                <div><strong>Пироги, которые пекут утром</strong><em>Заказать торт</em></div>
                <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="40" fill="#dfe6dc" /><path d="M18 52h44c0-16-9-26-22-26S18 36 18 52z" fill="#b9855a" /><path d="M31 33l5 9M44 32l5 9" stroke="#f3dcc2" strokeWidth="3" strokeLinecap="round" /></svg>
              </div>
              <div className="mini-row"><span>Медовик</span><b>1 800 ₽</b></div>
              <div className="mini-row"><span>Вишнёвый пирог</span><b>950 ₽</b></div>
            </div>
          </div>
        </div>
      </div>

      <div className="studio-foot">
        <span><i className={stage === 2 ? 'live' : ''} />{stage === 0 ? 'Черновик идеи' : stage === 1 ? 'ИИ пишет код' : 'Сайт открывается по ссылке'}</span>
        <button type="button" onClick={() => { setRun((r) => r + 1); setStage(0); setAuto(true) }}><Icon name="replay" size={15} />Повторить</button>
      </div>
    </div>
  )
}
