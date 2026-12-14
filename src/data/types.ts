import type { FieldId } from './project'
export type Field = {
  label: string
  kind: 'text' | 'area' | 'choice' | 'multi' | 'url'
  placeholder?: string
  options?: string[]
  /** для choice и multi: разрешить вписать своё */
  custom?: boolean
  max?: number
}
export type Practice = {
  /** main — главное задание урока, optional — по желанию. Урок можно завершить в обоих случаях. */
  level: 'main' | 'optional'
  goal: string
  /** поля проекта, которые заполняются именно здесь */
  ask?: FieldId[]
  /** поля из прошлых заданий: спрашиваем, только если их нет */
  needs?: FieldId[]
  /** без этих полей из ask и needs текст всё равно собирается, строка с ними пропускается */
  skippable?: FieldId[]
  /** строки запроса; {name} заменяется на поле проекта */
  template?: string[]
  outputTitle?: string
  steps: { text: string; links?: [string, string][] }[]
  result: string
  checklist: { id: string; label: string }[]
  /** что записать после выполнения */
  notes?: FieldId[]
}
export type Quiz = { question: string; verdicts?: [string, string]; options: { text: string; correct: boolean; why: string }[] }
export type Card = {
  title: string
  /** абзацы; { h } — подзаголовок внутри объяснения */
  text: (string | { h: string })[]
  list?: string[]
  steps?: string[]
  compare?: { bad: string; good: string; why?: string }
  example?: string | string[]
  note?: string
  key?: string
  code?: string
  codeLabel?: string
  simple?: string
  terms?: [string, string][]
  practice?: Practice
  quiz?: Quiz
}
export type Outcome = { learned: string[]; did: string; result: string; next: string }
export type Lesson = { id: number; title: string; summary: string; minutes: number; cards: Card[]; outcome?: Outcome }
export type PromptCategory = 'site' | 'ui' | 'claude' | 'chatgpt' | 'bugs' | 'clients' | 'auto'
export type Prompt = { id: string; cat: PromptCategory; title: string; about: string; text: string; free: boolean }
export type Skill = {
  id: string; name: string; group: 'design' | 'quality' | 'process'; author: string; license: string
  url: string; about: string; when: string; install: string; installNote?: string; ask: string; free: boolean
}
export type Module = { title: string; result: string; lessons: string[] }
