import { useState } from 'react'
import { useStore } from '../app/store'
import { skillGroups, skills, skillsCheckedAt } from '../data/skills'
import type { Skill } from '../data/types'
import { Button, CopyButton, Head, Lock, Row, Sheet } from '../ui/kit'
import { Icon } from '../ui/icons'
import { go } from '../lib/router'
import { tg } from '../lib/telegram'

export function Skills() {
  const { isPaid } = useStore()
  const [sel, setSel] = useState<Skill | null>(null)
  const closed = sel && !sel.free && !isPaid
  return (
    <>
      <Head to="catalog" title="Skills" lead="Skill — это папка с инструкцией SKILL.md. Агент читает её, когда берётся за подходящую задачу." />
      <div className="explain">
        <p>Работают в Claude Code, Codex, Cursor и других агентах с поддержкой формата. Для установки командой нужен Node.js.</p>
        <p className="muted">Skill может содержать команды и скрипты. Перед установкой откройте репозиторий и прочитайте, что внутри. Сверено {skillsCheckedAt}.</p>
      </div>
      {(Object.keys(skillGroups) as (keyof typeof skillGroups)[]).map((g) => (
        <section key={g}>
          <div className="sec-head"><h2>{skillGroups[g]}</h2></div>
          <div className="group">
          {skills.filter((s) => s.group === g).map((s) => (
            <Row key={s.id} title={s.name} sub={s.about} onClick={() => setSel(s)} end={!s.free && !isPaid ? <Icon name="lock" size={16} /> : undefined} />
          ))}
          </div>
        </section>
      ))}
      {sel && (
        <Sheet title={sel.name} onClose={() => setSel(null)}>
          <p>{sel.about}</p>
          <dl className="facts"><dt>Когда нужен</dt><dd>{sel.when}</dd><dt>Автор</dt><dd>{sel.author}</dd><dt>Лицензия</dt><dd>{sel.license}</dd></dl>
          <a className="extlink" href={sel.url} target="_blank" rel="noreferrer" onClick={(e) => { if (tg) { e.preventDefault(); tg.openLink(sel.url) } }}>Исходник на GitHub <Icon name="link" size={15} /></a>
          {closed ? (
            <>
              <div className="notice"><Lock /> Сам Skill открытый и бесплатный у автора. В полный доступ входит наш разбор: установка, готовый запрос и пример применения.</div>
              <Button wide icon="arrow" onClick={() => go('course')}>О полном доступе</Button>
            </>
          ) : (
            <>
              <div className="slip"><div className="slip-head"><span>Установка</span><CopyButton text={sel.install} /></div><pre>{sel.install}</pre></div>
              {sel.installNote && <p className="muted">{sel.installNote}</p>}
              <div className="slip"><div className="slip-head"><span>Что написать агенту</span><CopyButton text={sel.ask} id={sel.id} /></div><pre>{sel.ask}</pre></div>
            </>
          )}
        </Sheet>
      )}
    </>
  )
}
