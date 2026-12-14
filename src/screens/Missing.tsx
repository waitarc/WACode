import { go } from '../lib/router'
import { Button } from '../ui/kit'
export function Missing() {
  return <div className="finish"><h1>Такой страницы нет</h1><p className="muted">Возможно, ссылка устарела.</p><Button wide icon="arrow" onClick={() => go('home')}>На главную</Button></div>
}
