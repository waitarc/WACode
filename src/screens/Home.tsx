import { useStore } from '../app/store'
import { lessons } from '../data/lessons'
import { course } from '../data/course'
import { news } from '../data/news'
import { prompts } from '../data/prompts'
import { skills } from '../data/skills'
import { go } from '../lib/router'
import { plural } from '../lib/plural'
import { Studio } from '../ui/Studio'
import { HScroll } from '../ui/HScroll'
import { Button, CopyButton, Meter, Ring, SecHead } from '../ui/kit'
import { Icon, Logo, type IconName } from '../ui/icons'

const outcomes: [IconName, string, string][] = [
  ['layers', 'Понимать инструменты', 'Чем чат отличается от агента и когда что брать.'],
  ['pen', 'Ставить задачу', 'Так, чтобы не переделывать по десять раз.'],
  ['globe', 'Выпускать в интернет', 'Рабочая ссылка, которую можно отправить человеку.'],
  ['send', 'Говорить с клиентом', 'Где искать, что писать, как договориться.'],
]

export function Home() {
  const { p, doneCount, resumeId, readCards, totalCards, isPaid } = useStore()
  const resume = lessons.find((l) => l.id === resumeId)
  const card = resume ? Math.min(p.pos[resume.id] ?? 0, resume.cards.length - 1) : 0
  const started = readCards > 0 || p.last !== null
  const pct = Math.round((readCards / totalCards) * 100)
  const minutes = lessons.reduce((n, l) => n + l.minutes, 0)
  const topics = course.reduce((n, m) => n + m.lessons.length, 0)

  return (
    <>
      <header className="appbar">
        <span className="brand"><Logo />Сборка</span>
        <button type="button" className="pill" onClick={() => go('profile')}>{isPaid ? 'Полный доступ · демо' : `${doneCount} из 7 уроков`}</button>
      </header>

      {!started ? (
        <section className="hero">
          <h1>Идея сегодня. <span>Сайт в сети.</span></h1>
          <p className="lead">Вы объясняете задачу обычными словами, нейросеть пишет код. Мы учим вести этот разговор и довести сайт до клиента.</p>
          <Studio />
          <Button wide icon="arrow" onClick={() => go('lesson-1')}>Начать бесплатный марафон</Button>
          <dl className="stats">
            <div><dt>уроков</dt><dd>7</dd></div>
            <div><dt>{plural(minutes, 'минута', 'минуты', 'минут')} с практикой</dt><dd>{minutes}</dd></div>
            <div><dt>опыта в коде</dt><dd>0</dd></div>
          </dl>
        </section>
      ) : (
        <section className="hero">
          <h1>{resume ? <>Продолжим. <span>Урок {resume.id} из 7.</span></> : <>Марафон пройден. <span>Пора к клиенту.</span></>}</h1>
          <div className="continue">
            <div className="continue-top">
              <Ring pct={pct} size={60}><b>{pct}%</b></Ring>
              <div>
                <span className="muted">{resume ? `Урок ${resume.id}, карточка ${card + 1} из ${resume.cards.length}` : 'Все 7 уроков'}</span>
                <h2>{resume ? resume.title : 'Отправьте первое сообщение'}</h2>
              </div>
            </div>
            {resume && <p className="continue-next"><span>Дальше:</span> {resume.cards[card].title}</p>}
            <Button wide icon="arrow" onClick={() => go(`lesson-${resume ? resume.id : 7}`)}>{resume ? 'Продолжить урок' : 'Открыть урок 7'}</Button>
          </div>
        </section>
      )}

      <section>
        <SecHead title="Маршрут марафона" action="Все уроки" onAction={() => go('marathon')} />
        <Meter value={doneCount} max={7} label="Пройдено уроков" />
        <HScroll className="rail" label="Уроки марафона" focus=".stop.now" stepper>
          {lessons.map((l) => {
            const done = p.done.includes(l.id)
            return (
              <button type="button" key={l.id} className={`stop press ${done ? 'done' : l.id === resumeId ? 'now' : ''}`} onClick={() => go(`lesson-${l.id}`)}>
                <span className="stop-n">{l.id}</span>
                <span className="stop-state">{done ? <><Icon name="check" size={14} />Пройден</> : l.id === resumeId ? 'Сейчас' : `${l.minutes} мин`}</span>
                <strong>{l.title}</strong>
              </button>
            )
          })}
        </HScroll>
      </section>

      <section>
        <SecHead title="Направления" action="Каталог" onAction={() => go('catalog')} />
        <div className="bento">
          <button type="button" className="cell press wide" onClick={() => go('marathon')}>
            <span className="cell-ic"><Icon name="book" /></span>
            <span><strong>Бесплатный марафон</strong><small>7 уроков от идеи до первого сообщения клиенту</small></span>
            <Icon name="arrow" size={18} />
          </button>
          <button type="button" className="cell press cover wide" onClick={() => go('course')}>
            <span className="cover-blocks" aria-hidden="true">{course.map((m) => <i key={m.title} />)}</span>
            <span><strong>Полный курс</strong><small>{course.length} {plural(course.length, 'модуль', 'модуля', 'модулей')}, {topics} {plural(topics, 'тема', 'темы', 'тем')}: приложения, боты, заказы</small></span>
            <Icon name="arrow" size={18} />
          </button>
          <button type="button" className="cell press tall" onClick={() => go('prompts')}>
            <span className="cell-ic"><Icon name="terminal" /></span>
            <span><strong>Промпты</strong><small>{prompts.filter((x) => x.free).length} бесплатных из {prompts.length}</small></span>
          </button>
          <button type="button" className="cell press tall" onClick={() => go('skills')}>
            <span className="cell-ic"><Icon name="spark" /></span>
            <span><strong>Skills</strong><small>{skills.filter((x) => x.free).length} разбора открыто из {skills.length}</small></span>
          </button>
        </div>
      </section>

      {!started && (
        <section>
          <SecHead title="Чему научитесь" />
          <ul className="group">
            {outcomes.map(([icon, t, d]) => <li key={t} className="item static"><span className="item-ic"><Icon name={icon} size={18} /></span><span className="item-main"><strong>{t}</strong><small>{d}</small></span></li>)}
          </ul>
        </section>
      )}

      <section>
        <SecHead title="Можно взять сейчас" action="Все промпты" onAction={() => go('prompts')} />
        <ul className="group">
          {prompts.filter((x) => x.free).slice(0, 3).map((x) => (
            <li key={x.id} className="item static"><span className="item-main"><strong>{x.title}</strong><small>{x.about}</small></span><CopyButton text={x.text} id={x.id} compact /></li>
          ))}
        </ul>
      </section>

      <section>
        <SecHead title="Обновления" />
        <ol className="timeline">{news.map((n) => <li key={n.title}><time>{n.date}</time><div><b>{n.title}</b><span>{n.text}</span></div></li>)}</ol>
      </section>
    </>
  )
}
