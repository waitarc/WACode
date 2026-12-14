import type { Field } from './types'

/**
 * Сквозной проект курса. Ученик не видит это как анкету: каждое поле спрашивается
 * один раз, в том задании, где впервые понадобилось, и дальше подставляется само.
 */
export const fields = {
  business: { label: 'Чем занимается ваше дело', kind: 'choice', options: ['Пекарня', 'Репетитор', 'Мастер по ремонту', 'Мастер маникюра'], custom: true, placeholder: 'Например: прокат велосипедов' },
  name: { label: 'Придумайте название', kind: 'text', placeholder: 'Например: Тёплый угол' },
  action: { label: 'Что должен сделать посетитель', kind: 'choice', options: ['Позвонить', 'Написать в мессенджер'] },
  audience: { label: 'Кто приходит и с какой задачей', kind: 'area', placeholder: 'Например: семьи из соседних домов, нужен торт к празднику' },
  offer: { label: 'Что предлагает и по какой цене (учебные данные)', kind: 'area', placeholder: 'Медовик — 1 800 ₽\nВишнёвый пирог — 950 ₽' },
  blocks: { label: 'Что будет на странице', kind: 'multi', options: ['Первый экран с кнопкой', 'Услуги и цены', 'Почему выбирают', 'Как заказать', 'Частые вопросы', 'Контакты'], custom: true, placeholder: 'Свой блок, например: Фотографии работ' },
  style: { label: 'Как должен выглядеть сайт', kind: 'area', placeholder: 'Например: светло и спокойно, тёплые цвета, крупный текст' },
  request: { label: 'Ваш запрос', kind: 'area', max: 1000, placeholder: 'Контекст: …\nЦель: …\nСодержимое: …\nВид: …\nОграничения: …' },
  url: { label: 'Ссылка на ваш сайт', kind: 'url', placeholder: 'https://….netlify.app' },
  who: { label: 'Как зовут того, кому пишете', kind: 'text', placeholder: 'Например: Анна' },
  seen: { label: 'Что вы заметили в его деле', kind: 'area', placeholder: 'Например: цены на букеты приходится спрашивать в сообщениях.' },
} satisfies Record<string, Field>

export type FieldId = keyof typeof fields
