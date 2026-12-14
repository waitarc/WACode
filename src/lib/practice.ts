import type { Lesson, Practice } from '../data/types'
import { fields, type FieldId } from '../data/project'

export const checkKey = (lesson: number, id: string) => `check.l${lesson}.${id}`

export const practiceDone = (work: Record<string, string>, lesson: number, p: Practice) =>
  p.checklist.every((c) => work[checkKey(lesson, c.id)] === '1')

/** Задание урока, если оно есть. */
export const lessonPractice = (lesson: Lesson) => {
  const card = lesson.cards.findIndex((c) => c.practice)
  return card < 0 ? null : { card, practice: lesson.cards[card].practice! }
}

export const validUrl = (v: string) => /^https?:\/\/[^\s/]+\.[^\s/]{2,}(\/\S*)?$/i.test(v)

/** Значение поля, пригодное для подстановки, или пустая строка. */
export function valueOf(work: Record<string, string>, id: FieldId) {
  const v = (work[id] ?? '').trim()
  if (!v) return ''
  if (fields[id].kind === 'url') {
    const full = /^https?:\/\//i.test(v) ? v : `https://${v}`
    return validUrl(full) ? full : ''
  }
  return fields[id].kind === 'multi' ? v.split('\n').filter(Boolean).join(', ') : v
}

const HOLE = /\{(\w+)\}/g

/**
 * Собирает текст из ответов. Пока нет обязательного поля, возвращает список недостающих,
 * а строки с незаполненными необязательными полями пропускает: пустых подстановок не бывает.
 */
export function compose(p: Practice, work: Record<string, string>): { text: string; missing: FieldId[] } {
  const skippable = new Set<string>(p.skippable ?? [])
  const missing = new Set<FieldId>()
  const lines = (p.template ?? []).flatMap((line) => {
    const ids = [...line.matchAll(HOLE)].map((m) => m[1] as FieldId)
    const empty = ids.filter((id) => !valueOf(work, id))
    empty.filter((id) => !skippable.has(id)).forEach((id) => missing.add(id))
    return empty.length ? [] : [line.replace(HOLE, (_, id) => valueOf(work, id as FieldId))]
  })
  return { text: lines.join('\n'), missing: [...missing] }
}
