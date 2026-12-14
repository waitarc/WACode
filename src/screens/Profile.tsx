import { useState } from 'react'
import { useStore } from '../app/store'
import { lessons } from '../data/lessons'
import { go } from '../lib/router'
import { tg, tgUser, hasCloud } from '../lib/telegram'
import type { ThemePref } from '../lib/theme'
import { Button, Lock, Ring, Row, SecHead } from '../ui/kit'
import { Icon, type IconName } from '../ui/icons'
import { SUPPORT_USERNAME } from '../app/config'

const faq = [
  ['Нужно ли уметь программировать?', 'Нет. Все термины объясняются по ходу уроков.'],
  ['Нужны ли платные нейросети?', 'Для марафона хватает бесплатных тарифов, но лимиты у них небольшие и меняются.'],
  ['Куда сохраняется прогресс?', 'На это устройство, а внутри Telegram ещё и в облако Telegram.'],
  ['Как получить полный курс?', 'Оплата пока не подключена. Мы объявим о запуске в обновлениях на главной.'],
]
const themes: [ThemePref, string, IconName][] = [['system', 'Авто', 'auto'], ['light', 'Светлая', 'sun'], ['dark', 'Тёмная', 'moon']]

export function Profile() {
  const { p, doneCount, readCards, totalCards, isPaid, setSettings, setTheme, setDemoPaid, reset, tap } = useStore()
  const [confirm, setConfirm] = useState(false)
  const user = tgUser()
  const name = user ? [user.first_name, user.last_name].filter(Boolean).join(' ') : 'Гость'
  const pct = Math.round((readCards / totalCards) * 100)
  const awards: [IconName, string, string, boolean][] = [
    ['layers', 'Первый шаг', 'Пройти один урок', doneCount >= 1],
    ['pen', 'Постановщик', 'Пройти урок 3 о задачах', p.done.includes(3)],
    ['copy', 'Взял в дело', 'Скопировать промпт или Skill', p.copied.length > 0],
    ['globe', 'В эфире', 'Пройти урок 6 о публикации', p.done.includes(6)],
    ['trophy', 'Сборка готова', 'Пройти все 7 уроков', doneCount === 7],
  ]
  const earned = awards.filter((a) => a[3]).length
  const done = lessons.filter((l) => p.done.includes(l.id))

  return (
    <>
      <header className="id">
        <span className="avatar">{user?.photo_url ? <img src={user.photo_url} alt="" /> : user ? name.charAt(0) : <Icon name="profile" size={26} />}</span>
        <div><h1>{name}</h1><p className="muted">{user?.username ? `@${user.username}` : user ? 'Аккаунт Telegram' : 'Откройте в Telegram, чтобы увидеть свой аккаунт'}</p></div>
      </header>

      <section className="entry">
        <div className="continue-top">
          <Ring pct={pct} size={72}><b>{pct}%</b></Ring>
          <div><h2>Марафон</h2><span className="muted">{doneCount === 7 ? 'Пройден полностью' : doneCount ? 'В процессе' : 'Ещё не начат'}</span></div>
        </div>
        <dl className="stats">
          <div><dt>уроков пройдено</dt><dd>{doneCount}<i>/7</i></dd></div>
          <div><dt>карточек прочитано</dt><dd>{readCards}<i>/{totalCards}</i></dd></div>
          <div><dt>достижений</dt><dd>{earned}<i>/{awards.length}</i></dd></div>
        </dl>
      </section>

      <section>
        <SecHead title="Доступ" />
        <div className="group">
          <div className="item static">
            <span className="item-main"><strong>{isPaid ? 'Полный (демо)' : 'Бесплатный'}</strong><small>{isPaid ? 'Режим предпросмотра. Это не покупка.' : 'Открыты марафон и бесплатные материалы.'}</small></span>
            {isPaid ? <span className="tag">Без оплаты</span> : <Lock label="Курс закрыт" />}
          </div>
          {!isPaid && <Row title="Что даёт полный курс" onClick={() => go('course')} />}
        </div>
      </section>

      <section>
        <SecHead title="Пройденные уроки" />
        <div className="dots">
          {lessons.map((l) => <button type="button" key={l.id} className={`press ${p.done.includes(l.id) ? 'on' : ''}`} aria-label={`Урок ${l.id}: ${l.title}`} onClick={() => go(`lesson-${l.id}`)}>{p.done.includes(l.id) ? <Icon name="check" size={16} /> : l.id}</button>)}
        </div>
        {done.length === 0
          ? <p className="section-lead">Завершите урок, и он появится в этом списке.</p>
          : <div className="group">{done.map((l) => <Row key={l.id} title={l.title} sub={`Урок ${l.id}`} onClick={() => go(`lesson-${l.id}`)} />)}</div>}
      </section>

      <section>
        <SecHead title="Достижения" />
        <ul className="group">
          {awards.map(([icon, t, d, ok]) => (
            <li key={t} className={`item static award ${ok ? 'on' : ''}`}>
              <span className="medal"><Icon name={icon} size={20} /></span>
              <span className="item-main"><strong>{t}</strong><small>{d}</small></span>
              {ok ? <span className="tag open"><Icon name="check" size={12} />Есть</span> : <Icon name="lock" size={15} />}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SecHead title="История" />
        {p.history.length === 0
          ? <div className="group"><Row title="Пока пусто" sub="Откройте первый урок, и здесь появится запись" onClick={() => go('marathon')} /></div>
          : <ol className="timeline">{p.history.slice(0, 8).map((h) => <li key={h.t + h.type}><time>{new Date(h.t).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }).replace('.', '')}</time><div><b>{h.type === 'done' ? 'Завершён' : 'Начат'} урок {h.lesson}</b><span>{lessons.find((l) => l.id === h.lesson)?.title}</span></div></li>)}</ol>}
      </section>

      <section>
        <SecHead title="Настройки" />
        <div className="seg" role="radiogroup" aria-label="Тема оформления" style={{ '--i': themes.findIndex((t) => t[0] === p.settings.theme) } as React.CSSProperties}>
          <i aria-hidden="true" />
          {themes.map(([id, label, icon]) => (
            <button type="button" role="radio" key={id} aria-checked={p.settings.theme === id} onClick={() => { tap(); setTheme(id) }}><Icon name={icon} size={16} />{label}</button>
          ))}
        </div>
        <div className="group">
          <div className="item static"><span className="item-main"><strong>Крупный текст в уроках</strong></span><Switch on={p.settings.textSize === 'l'} set={(v) => setSettings({ textSize: v ? 'l' : 'm' })} label="Крупный текст" /></div>
          <div className="item static"><span className="item-main"><strong>Вибрация</strong><small>Только в приложении Telegram</small></span><Switch on={p.settings.haptics} set={(v) => setSettings({ haptics: v })} label="Вибрация" /></div>
          <div className="item static"><span className="item-main"><strong>Демо: платный доступ</strong><small>Для просмотра прототипа, не покупка</small></span><Switch on={p.demoPaid} set={setDemoPaid} label="Демо платного доступа" /></div>
          <div className="item static"><span className="item-main"><strong>Прогресс и ответы</strong><small>{hasCloud() ? 'Устройство и облако Telegram' : 'Только на этом устройстве'}</small></span>
            {!confirm ? <button type="button" className="textbtn danger" onClick={() => setConfirm(true)}>Сбросить</button>
              : <span className="confirm"><button type="button" className="textbtn danger" onClick={() => { reset(); setConfirm(false) }}>Да, стереть</button><button type="button" className="textbtn" onClick={() => setConfirm(false)}>Отмена</button></span>}
          </div>
        </div>
      </section>

      <section>
        <SecHead title="Поддержка" />
        <div className="group">{faq.map(([q, a]) => <details key={q}><summary>{q}<Icon name="chevron" size={15} /></summary><p>{a}</p></details>)}</div>
        {SUPPORT_USERNAME
          ? <Button wide kind="ghost" icon="arrow" onClick={() => { const u = `https://t.me/${SUPPORT_USERNAME}`; tg ? tg.openTelegramLink(u) : window.open(u, '_blank') }}>Написать в поддержку</Button>
          : <p className="muted">Контакт живой поддержки появится до запуска.</p>}
      </section>
    </>
  )
}
function Switch({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) {
  const { tap } = useStore()
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className="switch" onClick={() => { tap(); set(!on) }}><i /></button>
}
