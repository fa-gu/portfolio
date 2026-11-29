import { useRef } from 'react'
import type { PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent } from 'react'
import { sections } from '../../data/sections'
import { useCarousel } from '../../hooks/useCarousel'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { SectionId } from '../../types'
import { Icon } from '../ui/Icon'
import { CarouselCard } from './CarouselCard'

type Props = {
  onOpen: (section: SectionId) => void
}

type DragState = {
  startX: number
  startScroll: number
  active: boolean
  moved: boolean
}

export function Carousel({ onOpen }: Props) {
  const reducedMotion = usePrefersReducedMotion()
  const { viewportRef, index, maxIndex, goTo, snapToCurrent } = useCarousel(
    sections.length,
    reducedMotion,
  )
  const dragRef = useRef<DragState | null>(null)
  const suppressClickRef = useRef(false)

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: maxIndex,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    goTo(moves[event.key])
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const viewport = viewportRef.current
    if (!viewport) return
    dragRef.current = {
      startX: event.clientX,
      startScroll: viewport.scrollLeft,
      active: true,
      moved: false,
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const viewport = viewportRef.current
    if (!drag?.active || !viewport) return
    const delta = event.clientX - drag.startX
    if (!drag.moved && Math.abs(delta) < 5) return
    if (!drag.moved) {
      drag.moved = true
      viewport.style.scrollSnapType = 'none'
      viewport.setPointerCapture(event.pointerId)
    }
    viewport.scrollLeft = drag.startScroll - delta
  }

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const viewport = viewportRef.current
    if (!drag || !viewport) return
    drag.active = false
    viewport.style.scrollSnapType = ''
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId)
    if (drag.moved) {
      snapToCurrent()
      suppressClickRef.current = true
      window.requestAnimationFrame(() => {
        suppressClickRef.current = false
      })
    }
    dragRef.current = null
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4 py-8">
      <section
        aria-label="Secciones del portfolio"
        aria-roledescription="carrusel"
        className="flow-root w-full max-w-[1200px]"
      >
        <div
          className="no-scrollbar -m-3 flex touch-pan-y gap-carousel overflow-x-auto overscroll-x-contain rounded-card p-3 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerCancel={handlePointerEnd}
          onPointerUp={handlePointerEnd}
          ref={viewportRef}
          tabIndex={0}
        >
          {sections.map((section) => (
            <CarouselCard
              key={section.id}
              onOpen={() => {
                if (!suppressClickRef.current) onOpen(section.id)
              }}
              section={section}
            />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-5">
          <button
            aria-label="Sección anterior"
            className="hidden size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-30 sm:inline-flex"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
            type="button"
          >
            <Icon name="arrow-left" />
          </button>

          <div
            aria-hidden="true"
            className="hidden h-0.5 w-56 overflow-hidden rounded-full bg-line sm:block"
          >
            <div
              className="h-full bg-accent transition-[width] duration-300 ease-out"
              style={{ width: `${maxIndex === 0 ? 0 : (index / maxIndex) * 100}%` }}
            />
          </div>

          <div className="flex gap-2 sm:hidden">
            {sections.map((section, position) => (
              <button
                aria-current={index === position}
                aria-label={`Ir a ${section.title}`}
                className={`size-2 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  index === position ? 'bg-accent' : 'bg-line'
                }`}
                key={section.id}
                onClick={() => goTo(position)}
                type="button"
              />
            ))}
          </div>

          <button
            aria-label="Sección siguiente"
            className="hidden size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/50 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-30 sm:inline-flex"
            disabled={index === maxIndex}
            onClick={() => goTo(index + 1)}
            type="button"
          >
            <Icon name="arrow-right" />
          </button>
        </div>
      </section>
    </main>
  )
}
