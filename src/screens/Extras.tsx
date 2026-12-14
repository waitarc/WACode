import { checklist, glossary, questions, tools } from '../data/extras'
import { tg } from '../lib/telegram'
import { CopyButton, Head, SecHead } from '../ui/kit'
import { Icon } from '../ui/icons'

export function Extras() {
  return (
    <>
      <Head to="catalog" title="Дополнительные материалы" lead="Короткий справочник по марафону. Всё бесплатно." />
      <section>
        <SecHead title="Заготовки" />
        {[['Чек-лист сайта', checklist], ['Вопросы клиенту', questions]].map(([t, text]) => (
          <div className="slip" key={t}><div className="slip-head"><span>{t}</span><CopyButton text={text} /></div><pre>{text}</pre></div>
        ))}
      </section>
      <section>
        <SecHead title="Сервисы" />
        {tools.map((g) => (
          <div key={g.group}>
            <h3>{g.group}</h3>
            <ul className="group">
              {g.items.map(([name, about, url]) => (
                <li key={name}><a className="item" href={url} target="_blank" rel="noreferrer" onClick={(e) => { if (tg) { e.preventDefault(); tg.openLink(url) } }}><span className="item-main"><strong>{name}</strong><small>{about}</small></span><Icon name="link" size={16} /></a></li>
              ))}
            </ul>
          </div>
        ))}
        <p className="muted">Доступность и тарифы зависят от страны и меняются. Подробнее в уроке 2.</p>
      </section>
      <section>
        <SecHead title="Словарь" />
        <div className="group">{glossary.map(([t, d]) => <details key={t}><summary>{t}<Icon name="chevron" size={15} /></summary><p>{d}</p></details>)}</div>
      </section>
    </>
  )
}
