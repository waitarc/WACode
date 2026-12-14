import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type PointerEvent } from 'react'
import { Icon } from './icons'

/**
 * Горизонтальная лента. Касание прокручивает её штатно, мышью можно тянуть,
 * крутить колесо или нажимать стрелки (они есть только там, где есть курсор).
 */
export function HScroll({ className = '', label, focus, stepper, children }: { className?: string; label: string; focus?: string; stepper?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef({ x: 0, from: 0, down: false, moved: false })
  const [edge, setEdge] = useState({ left: false, right: false })

  // показать текущий элемент при открытии экрана
  useLayoutEffect(() => {
    const el = ref.current!
    const target = focus ? el.querySelector<HTMLElement>(focus) : null
    if (target) el.scrollLeft += target.getBoundingClientRect().left - el.getBoundingClientRect().left - parseFloat(getComputedStyle(el).paddingLeft)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = ref.current!
    const update = () => {
      const left = el.scrollLeft > 4, right = el.scrollLeft < el.scrollWidth - el.clientWidth - 4
      setEdge((e) => (e.left === left && e.right === right ? e : { left, right }))
    }
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
      const max = el.scrollWidth - el.clientWidth
      // у края отдаём колесо странице, чтобы она не «застревала» на ленте
      if (e.deltaY < 0 ? el.scrollLeft <= 0 : el.scrollLeft >= max - 1) return
      e.preventDefault()
      el.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 24 : 1)
    }
    const size = new ResizeObserver(update)
    size.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    el.addEventListener('wheel', wheel, { passive: false })
    update()
    return () => { size.disconnect(); el.removeEventListener('scroll', update); el.removeEventListener('wheel', wheel) }
  }, [])

  const down = (e: PointerEvent) => {
    drag.current = { x: e.clientX, from: ref.current!.scrollLeft, down: e.pointerType === 'mouse' && e.button === 0, moved: false }
  }
  const move = (e: PointerEvent) => {
    const d = drag.current
    if (!d.down) return
    if (!(e.buttons & 1)) { d.down = false; return }
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 5) { d.moved = true; ref.current!.setPointerCapture(e.pointerId); ref.current!.classList.add('dragging') }
    if (d.moved) ref.current!.scrollLeft = d.from - dx
  }
  const up = () => { drag.current.down = false; ref.current!.classList.remove('dragging') }
  const step = (dir: number) => ref.current!.scrollBy({ left: dir * ref.current!.clientWidth * 0.75, behavior: 'smooth' })

  const arrow = (side: 'left' | 'right') => (
    <button type="button" className={`hs-arrow ${side === 'left' ? 'prev' : 'next'}`} tabIndex={-1} disabled={!edge[side]} aria-label={side === 'left' ? 'Прокрутить влево' : 'Прокрутить вправо'} onClick={() => step(side === 'left' ? -1 : 1)}>
      <Icon name={side === 'left' ? 'back' : 'arrow'} size={15} />
    </button>
  )

  return (
    <div className={`hs ${stepper ? 'stepper' : ''}`}>
      <div
        ref={ref} className={`hs-track ${className}`} role="group" aria-label={label}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false } }}
      >
        {children}
      </div>
      {/* у ленты с крупными карточками стрелки стоят под ней, чтобы не закрывать текст */}
      {stepper
        ? (edge.left || edge.right) && <div className="hs-nav">{arrow('left')}{arrow('right')}</div>
        : <>{edge.left && arrow('left')}{edge.right && arrow('right')}</>}
    </div>
  )
}
