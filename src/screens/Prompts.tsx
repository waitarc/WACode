import { useState } from 'react'
import { useStore } from '../app/store'
import { promptCategories, prompts } from '../data/prompts'
import type { Prompt } from '../data/types'
import { CopyButton, Head, Lock, Paywall } from '../ui/kit'
import { Icon } from '../ui/icons'
import { HScroll } from '../ui/HScroll'
import { sessionPick } from './Catalog'

export function Prompts() {
  const { isPaid } = useStore()
  const [cat, setCat] = useState(sessionPick.cat)
  const [open, setOpen] = useState<string | null>(null)
  const [locked, setLocked] = useState<Prompt | null>(null)
  const list = prompts.filter((p) => cat === 'all' || p.cat === cat).sort((a, b) => Number(b.free) - Number(a.free))
  const pick = (c: string) => { sessionPick.cat = c; setCat(c); setOpen(null) }
  return (
    <>
      <Head to="catalog" title="Промпты" lead="Замените всё в [скобках] на свои данные. Чем конкретнее, тем лучше ответ." />
      <HScroll className="chips" label="Категории" focus=".chip.on">
        {[{ id: 'all', label: 'Все' }, ...promptCategories].map((c) => <button type="button" key={c.id} className={`chip ${cat === c.id ? 'on' : ''}`} aria-pressed={cat === c.id} onClick={() => pick(c.id)}>{c.label}</button>)}
      </HScroll>
      <ul className="prompts group">
        {list.map((p) => {
          const closed = !p.free && !isPaid
          const isOpen = open === p.id
          return (
            <li key={p.id} className={isOpen ? 'open' : ''}>
              <button type="button" className="prompt-head" aria-expanded={closed ? undefined : isOpen} onClick={() => closed ? setLocked(p) : setOpen(isOpen ? null : p.id)}>
                <span><strong>{p.title}</strong><small>{p.about}</small></span>
                {closed ? <Lock /> : <Icon name="chevron" size={16} />}
              </button>
              {isOpen && !closed && <div className="slip"><div className="slip-head"><span>{promptCategories.find((c) => c.id === p.cat)!.label}</span><CopyButton text={p.text} id={p.id} /></div><pre>{p.text}</pre></div>}
            </li>
          )
        })}
      </ul>
      {locked && <Paywall what={locked.title} about={locked.about} onClose={() => setLocked(null)} />}
    </>
  )
}
