import type { Skill } from './types'
const a = (n: string) => `https://github.com/anthropics/skills/tree/main/skills/${n}`
const s = (n: string) => `https://github.com/obra/superpowers/tree/main/skills/${n}`
const add = (repo: string, n: string) => `npx skills add ${repo} --skill ${n}`
export const skillsCheckedAt = '12 декабря 2026'
export const skillGroups = { design: 'Дизайн и интерфейс', quality: 'Проверка и ошибки', process: 'Порядок работы' } as const
export const skills: Skill[] = [
  { id: 'frontend-design', name: 'frontend-design', group: 'design', author: 'Anthropic', license: 'Apache 2.0', free: true, url: a('frontend-design'),
    about: 'Заставляет агента выбрать визуальное направление, а не выдать типовой шаблон.', when: 'Перед созданием или переделкой страницы.',
    install: add('anthropics/skills', 'frontend-design'), ask: 'Используй frontend-design. Сделай первый экран сайта пекарни «Тёплый угол»: светлый, спокойный, с крупным фото. Сначала опиши направление.' },
  { id: 'web-design-guidelines', name: 'web-design-guidelines', group: 'design', author: 'Vercel', license: 'MIT', free: true, url: 'https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines',
    about: 'Проверяет интерфейс по списку правил: доступность, формы, скорость, удобство.', when: 'Когда страница готова и нужна ревизия.',
    install: add('vercel-labs/agent-skills', 'web-design-guidelines'), ask: 'Review my UI: проверь index.html и перечисли нарушения по важности.' },
  { id: 'systematic-debugging', name: 'systematic-debugging', group: 'quality', author: 'Jesse Vincent (obra), Superpowers', license: 'MIT', free: true, url: s('systematic-debugging'),
    about: 'Сначала причина, потом исправление. Останавливает правки наугад.', when: 'Любая ошибка или странное поведение.',
    install: add('obra/superpowers', 'systematic-debugging'), ask: 'Кнопка записи не срабатывает на телефоне. Разберись по systematic-debugging и не правь, пока не найдёшь причину.' },
  { id: 'skill-creator', name: 'skill-creator', group: 'process', author: 'Anthropic', license: 'Apache 2.0', free: true, url: a('skill-creator'),
    about: 'Помогает упаковать ваш повторяющийся порядок действий в собственный Skill.', when: 'Вы третий раз объясняете агенту одно и то же.',
    install: add('anthropics/skills', 'skill-creator'), ask: 'Сделай из моего чек-листа перед публикацией Skill.' },
  { id: 'brainstorming', name: 'brainstorming', group: 'process', author: 'Jesse Vincent (obra), Superpowers', license: 'MIT', free: false, url: s('brainstorming'),
    about: 'Уточняет замысел вопросами и согласует решение до первой строки кода.', when: 'Идея есть, а что именно строить, неясно.',
    install: add('obra/superpowers', 'brainstorming'), ask: 'Хочу сделать запись для мастера маникюра. Давай сначала обсудим.' },
  { id: 'writing-plans', name: 'writing-plans', group: 'process', author: 'Jesse Vincent (obra), Superpowers', license: 'MIT', free: false, url: s('writing-plans'),
    about: 'Превращает требования в пошаговый план с проверками.', when: 'Задача больше, чем на один заход.',
    install: add('obra/superpowers', 'writing-plans'), ask: 'Составь план добавления формы заявки на наш сайт.' },
  { id: 'webapp-testing', name: 'webapp-testing', group: 'quality', author: 'Anthropic', license: 'Apache 2.0', free: false, url: a('webapp-testing'),
    about: 'Агент открывает сайт в браузере через Playwright, нажимает и делает снимки.', when: 'Нужно доказать, что сайт работает.',
    install: add('anthropics/skills', 'webapp-testing'), installNote: 'Нужны Python и Playwright.', ask: 'Проверь все кнопки и ссылки на локальной версии сайта и покажи снимки с телефона.' },
  { id: 'verification', name: 'verification-before-completion', group: 'quality', author: 'Jesse Vincent (obra), Superpowers', license: 'MIT', free: false, url: s('verification-before-completion'),
    about: 'Запрещает агенту говорить «готово» без запущенной проверки.', when: 'Перед сдачей клиенту.',
    install: add('obra/superpowers', 'verification-before-completion'), ask: 'Прежде чем сказать, что всё готово, проверь и покажи результат.' },
  { id: 'react', name: 'vercel-react-best-practices', group: 'quality', author: 'Vercel', license: 'MIT', free: false, url: 'https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices',
    about: 'Правила производительности для проектов на React и Next.js.', when: 'Проект вырос из простого HTML.',
    install: add('vercel-labs/agent-skills', 'vercel-react-best-practices'), ask: 'Проверь компоненты каталога на лишние перерисовки.' },
  { id: 'theme-factory', name: 'theme-factory', group: 'design', author: 'Anthropic', license: 'Apache 2.0', free: false, url: a('theme-factory'),
    about: 'Готовые наборы цветов и шрифтов для страниц, презентаций и документов.', when: 'Нужно быстро согласовать стиль с клиентом.',
    install: add('anthropics/skills', 'theme-factory'), ask: 'Покажи доступные темы и примени выбранную к странице.' },
]
