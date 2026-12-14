import { useState } from 'react'
import type { Practice } from '../data/types'
import { fields, type FieldId } from '../data/project'
import { useStore } from '../app/store'
import { checkKey, compose, practiceDone, validUrl, valueOf } from '../lib/practice'
import { tg } from '../lib/telegram'
import { CopyButton } from './kit'
import { Icon } from './icons'

export function PracticeBlock({ lesson, practice }: { lesson: number; practice: Practice }) {
  const { p, setWork, tap } = useStore()
  const done = practiceDone(p.work, lesson, practice)
  const own = practice.ask ?? []
  const past = practice.needs ?? []
  // что спросить дополнительно, решаем при открытии карточки, чтобы поле не исчезало под пальцами
  const [absent] = useState(() => past.filter((id) => !valueOf(p.work, id)))
  const known = past.filter((id) => !absent.includes(id))
  const [edit, setEdit] = useState(false)
  const inputs: FieldId[] = [...(edit ? known : []), ...absent, ...own]
  const out = practice.template ? compose(practice, p.work) : null

  return (
    <section id="practice" className={`practice ${done ? 'done' : ''}`} aria-label="Практика">
      <header>
        <span className="practice-tag"><Icon name={done ? 'check' : 'target'} size={15} />{done ? 'Задание выполнено' : practice.level === 'main' ? 'Главное задание урока' : 'Задание по желанию'}</span>
        <p>{practice.goal}</p>
        <p className="hint">{practice.level === 'main' ? 'Его результат пригодится дальше. Урок можно закончить и вернуться к заданию позже.' : 'Можно пропустить: дальше курс идёт без него.'}</p>
      </header>

      {(inputs.length > 0 || known.length > 0) && (
        <div className="practice-step">
          {absent.length > 0 && <p className="hint">Здесь понадобятся сведения, которых ещё нет. Используйте выдуманные данные, без настоящих имён и телефонов.</p>}
          {inputs.map((id) => <Input key={id} id={id} />)}
          {known.length > 0 && (
            <p className="filled">
              <span><Icon name="check" size={14} />Данные из прошлых заданий уже подставлены.</span>
              <button type="button" className="textbtn" aria-expanded={edit} onClick={() => { tap(); setEdit((v) => !v) }}>{edit ? 'Скрыть' : 'Изменить'}</button>
            </p>
          )}
        </div>
      )}

      {out && (
        <div className="practice-step">
          <h3>{practice.outputTitle ?? 'Ваш запрос'}</h3>
          {out.missing.length
            ? <p className="expect" role="status">Появится, когда заполните: {out.missing.map((id) => `«${fields[id].label.toLowerCase()}»`).join(', ')}.</p>
            : <div className="slip"><div className="slip-head"><span>Готов к копированию</span><CopyButton text={out.text} id={`l${lesson}-practice`} /></div><pre>{out.text}</pre></div>}
        </div>
      )}

      <div className="practice-step">
        <h3>Что сделать</h3>
        <ol className="numbered">
          {practice.steps.map((s) => (
            <li key={s.text}>{s.text}
              {s.links && <span className="links">{s.links.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noreferrer" onClick={(e) => { if (tg) { e.preventDefault(); tg.openLink(url) } }}>{label}<Icon name="link" size={13} /></a>)}</span>}
            </li>
          ))}
        </ol>
        <p className="expect"><b>Что должно получиться.</b> {practice.result}</p>
      </div>

      <div className="practice-step">
        <h3>Проверьте себя</h3>
        <ul className="checks">
          {practice.checklist.map((c) => {
            const key = checkKey(lesson, c.id), on = p.work[key] === '1'
            return (
              <li key={c.id}><button type="button" role="checkbox" aria-checked={on} onClick={() => { tap(); setWork(key, on ? '' : '1') }}>
                <i><Icon name="check" size={13} /></i><span>{c.label}</span>
              </button></li>
            )
          })}
        </ul>
        {practice.notes?.map((id) => <Input key={id} id={id} />)}
      </div>
    </section>
  )
}

function Input({ id: key }: { id: FieldId }) {
  const { p, setWork, tap } = useStore()
  const f = fields[key] as import('../data/types').Field
  const value = p.work[key] ?? ''
  const id = `f-${key}`
  const picked = value.split('\n').filter(Boolean)
  const [own, setOwn] = useState(() => f.kind === 'choice' && !!value && !f.options!.includes(value))
  const [extra, setExtra] = useState('')

  if (f.kind === 'choice') {
    return (
      <fieldset className="field">
        <legend>{f.label}</legend>
        <div className="options">
          {f.options!.map((o) => <button type="button" key={o} className="chip" aria-pressed={!own && value === o} onClick={() => { tap(); setOwn(false); setWork(key, o) }}>{o}</button>)}
          {f.custom && <button type="button" className="chip" aria-pressed={own} onClick={() => { tap(); setOwn(true); setWork(key, '') }}>Своё</button>}
        </div>
        {own && <input id={id} aria-label={`${f.label}: свой вариант`} value={value} maxLength={80} placeholder={f.placeholder} onChange={(e) => setWork(key, e.target.value)} />}
      </fieldset>
    )
  }

  if (f.kind === 'multi') {
    const all = [...f.options!, ...picked.filter((v) => !f.options!.includes(v))]
    const order = (list: string[]) => [...all, ...list.filter((v) => !all.includes(v))].filter((v) => list.includes(v)).join('\n')
    const toggle = (o: string) => { tap(); setWork(key, order(picked.includes(o) ? picked.filter((v) => v !== o) : [...picked, o])) }
    const add = () => { const v = extra.trim(); if (v) { setWork(key, order([...picked.filter((x) => x !== v), v])); setExtra('') } }
    return (
      <fieldset className="field">
        <legend>{f.label}</legend>
        <div className="options">
          {all.map((o) => <button type="button" key={o} className="chip" aria-pressed={picked.includes(o)} onClick={() => toggle(o)}>{o}</button>)}
        </div>
        {f.custom && <div className="adder"><input id={id} aria-label="Свой блок" value={extra} maxLength={60} placeholder={f.placeholder} onChange={(e) => setExtra(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') add() }} /><button type="button" className="chip" disabled={!extra.trim()} onClick={add}>Добавить</button></div>}
      </fieldset>
    )
  }

  const bad = f.kind === 'url' && value.trim() !== '' && !validUrl(/^https?:\/\//i.test(value.trim()) ? value.trim() : `https://${value.trim()}`)
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}</label>
      {f.kind === 'area'
        ? <textarea id={id} rows={f.max && f.max > 600 ? 7 : 3} maxLength={f.max ?? 500} value={value} placeholder={f.placeholder} onChange={(e) => setWork(key, e.target.value)} />
        : <input id={id} type={f.kind === 'url' ? 'url' : 'text'} inputMode={f.kind === 'url' ? 'url' : undefined} maxLength={160} value={value} placeholder={f.placeholder} aria-invalid={bad} onChange={(e) => setWork(key, e.target.value)} />}
      {bad && <p className="field-error" role="alert">Это не похоже на адрес сайта. Скопируйте его из адресной строки целиком.</p>}
    </div>
  )
}
