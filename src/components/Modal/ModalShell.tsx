import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { sections } from '../../data/sections'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { SectionId } from '../../types'
import { Icon } from '../ui/Icon'

type Props = {
  section: SectionId
  detailName: string | null
  backLabel: string
  children: ReactNode
  onBack: () => void
  onClose: () => void
  onSwitchSection: (section: SectionId) => void
}

const CLOSE_DURATION = 190

export function ModalShell({
  section,
  detailName,
  backLabel,
  children,
  onBack,
  onClose,
  onSwitchSection,
}: Props) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const previousSectionRef = useRef(section)
  const reducedMotion = usePrefersReducedMotion()
  const [closing, setClosing] = useState(false)

  const requestClose = useCallback(() => {
    if (closeTimerRef.current !== null) return
    if (reducedMotion) {
      onClose()
      return
    }
    setClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      onClose()
    }, CLOSE_DURATION)
  }, [onClose, reducedMotion])

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current)
    },
    [],
  )

  useFocusTrap(dialogRef, requestClose, true)

  const previousIndex = sections.findIndex((item) => item.id === previousSectionRef.current)
  const currentIndex = sections.findIndex((item) => item.id === section)
  const direction = currentIndex < previousIndex ? 'backward' : 'forward'

  useEffect(() => {
    previousSectionRef.current = section
  }, [section])

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0
    const target = dialogRef.current?.querySelector<HTMLElement>('[data-autofocus]')
    if (target) target.focus()
    else if (!document.activeElement || document.activeElement === document.body) {
      dialogRef.current?.focus()
    }
  }, [section, detailName])

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) requestClose()
  }

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex bg-black/75 sm:items-center sm:justify-center sm:p-6 ${
        closing ? 'animate-modal-overlay-out' : 'animate-modal-overlay-in'
      } motion-reduce:animate-none`}
      onClick={handleOverlayClick}
    >
      <div
        aria-labelledby="modal-title"
        aria-modal="true"
        className={`flex h-dvh w-full flex-col overflow-hidden bg-canvas sm:h-auto sm:max-h-[min(88vh,820px)] sm:max-w-[960px] sm:rounded-xl sm:border sm:border-line ${
          closing ? 'animate-modal-out' : 'animate-modal-in'
        } motion-reduce:animate-none`}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        <header className="flex shrink-0 items-center gap-3 border-b border-line px-5 py-4 sm:px-7">
          <div className="min-w-0 flex-1">
            {detailName ? (
              <div className="flex items-center gap-2 text-sm">
                <button
                  className="inline-flex cursor-pointer items-center gap-1 rounded text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  data-autofocus
                  onClick={onBack}
                  type="button"
                >
                  <Icon className="size-4" name="chevron-left" />
                  {backLabel}
                </button>
                <span aria-hidden="true" className="text-line">
                  /
                </span>
                <span className="truncate text-ink">{detailName}</span>
              </div>
            ) : (
              <span className="text-sm font-medium text-ink">
                {sections.find((item) => item.id === section)?.title}
              </span>
            )}
          </div>

          <nav aria-label="Secciones" className="flex items-center gap-1">
            {sections.map((item) => (
              <button
                aria-current={item.id === section}
                aria-label={item.title}
                className={`flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  item.id === section
                    ? 'bg-accent/15 text-accent'
                    : 'text-muted hover:bg-surface hover:text-ink'
                }`}
                key={item.id}
                onClick={() => onSwitchSection(item.id)}
                type="button"
              >
                <Icon className="size-4" name={item.icon} />
              </button>
            ))}
          </nav>

          <button
            aria-label="Cerrar"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={requestClose}
            type="button"
          >
            <Icon className="size-4" name="close" />
          </button>
        </header>

        <div
          className="flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 py-6 sm:px-7"
          ref={bodyRef}
        >
          <div
            className={`${
              direction === 'forward'
                ? 'animate-content-in-forward'
                : 'animate-content-in-backward'
            } motion-reduce:animate-none`}
            key={`${section}-${detailName ?? 'list'}`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
