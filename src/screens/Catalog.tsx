import { useStore } from '../app/store'
import { lessons } from '../data/lessons'
import { course } from '../data/course'
import { promptCategories, prompts } from '../data/prompts'
import { skills } from '../data/skills'
import { go } from '../lib/router'
import { plural } from '../lib/plural'
import { Button, Head, Lock, Meter, Row, SecHead } from '../ui/kit'
import { Icon } from '../ui/icons'
import { HScroll } from '../ui/HScroll'

export function Catalog() {
  const { p, doneCount, resumeId, isPaid } = useStore()
  const next = lessons.find((l) => l.id === resumeId)
  const topics = course.reduce((n, m) => n + m.lessons.length, 0)
  return (
    <>
      <Head title="Каталог" lead="Сначала марафон, потом полный курс. Библиотеку открывайте по ходу дела." />

      <section className="entry">
        <div className="entry-top"><span className="tag open">Начните здесь</span><span className="muted">{doneCount} из 7</span></div>
        <h2>Бесплатный марафон</h2>
        <p>От первого знакомства с вайбкодингом до опубликованного сайта и письма клиенту.</p>
        <Meter value={doneCount} max={7} label="Пройдено уроков" />
        {next && (
          <button type="button" className="nextup press" onClick={() => go(`lesson-${next.id}`)}>
            <span className="num">{next.id}</span>
            <span><small>{p.last ? 'Продолжить' : doneCount ? 'Следующий урок' : 'Первый урок'}, {next.minutes} мин</small><strong>{next.title}</strong></span>
            <Icon name="arrow" size={18} />
          </button>
        )}
        <Button wide kind="ghost" onClick={() => go('marathon')}>Все 7 уроков</Button>
      </section>

      <section>
        <SecHead title="После марафона" />
        <button type="button" className="product press" onClick={() => go('course')}>
          <span className="product-top">{isPaid ? <span className="tag">Демо-доступ</span> : <Lock label="По доступу" />}</span>
          <span className="cover-blocks big" aria-hidden="true">{course.map((m) => <i key={m.title} />)}</span>
          <strong>Полный курс</strong>
          <span className="product-lead">От сайта-визитки к приложениям, ботам и регулярным заказам.</span>
          <span className="product-foot"><span>{course.length} {plural(course.length, 'модуль', 'модуля', 'модулей')} · {topics} {plural(topics, 'тема', 'темы', 'тем')}</span><span>Программа<Icon name="arrow" size={16} /></span></span>
        </button>
      </section>

      <section>
        <SecHead title="Библиотека" />
        <div className="group">
          <Row title="Промпты" sub={`Готовые тексты задач, ${prompts.length} шт.`} lead={<Icon name="terminal" size={18} />} onClick={() => { sessionPick.cat = 'all'; go('prompts') }} />
          <HScroll className="chips" label="Категории промптов">{promptCategories.map((c) => <button type="button" key={c.id} className="chip" onClick={() => { sessionPick.cat = c.id; go('prompts') }}>{c.label}</button>)}</HScroll>
          <Row title="Skills" sub={`Инструкции для ИИ-агентов, ${skills.length} шт.`} lead={<Icon name="spark" size={18} />} onClick={() => go('skills')} />
          <Row title="Дополнительные материалы" sub="Чек-лист, вопросы клиенту, словарь, сервисы" lead={<Icon name="layers" size={18} />} onClick={() => go('extras')} />
        </div>
      </section>
    </>
  )
}
/** Категория, выбранная в каталоге, передаётся на экран промптов. */
export const sessionPick: { cat: string } = { cat: 'all' }
