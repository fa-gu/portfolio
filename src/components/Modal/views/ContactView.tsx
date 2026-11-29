import { useEffect, useRef, useState } from 'react'
import { contact } from '../../../data/contact'
import type { ContactItem } from '../../../types'
import { ExternalLink } from '../../ui/ExternalLink'
import { Icon } from '../../ui/Icon'

const FEEDBACK_DURATION = 1600

export function ContactView() {
  const [copiedKind, setCopiedKind] = useState<ContactItem['kind'] | null>(null)
  const feedbackTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
    },
    [],
  )

  const handleCopy = async (item: ContactItem) => {
    if (!navigator.clipboard?.writeText) return
    try {
      await navigator.clipboard.writeText(item.value)
      setCopiedKind(item.kind)
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current)
      feedbackTimer.current = window.setTimeout(() => {
        setCopiedKind(null)
        feedbackTimer.current = null
      }, FEEDBACK_DURATION)
    } catch {
      setCopiedKind(null)
    }
  }

  const isExternal = (item: ContactItem) => item.kind === 'linkedin' || item.kind === 'github'

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-[-0.02em]" id="modal-title">
        Contacto
      </h2>
      <p className="mt-2 text-sm font-semibold text-muted">Preferentemente por correo electrónico.</p>

      <ul className="mt-8 border-t border-line">
        {contact.map((item) => (
          <li
            className="flex flex-col gap-3 border-b border-line py-5 sm:flex-row sm:items-center sm:justify-between"
            key={item.kind}
          >
            <span className="flex min-w-0 items-center gap-2 text-sm text-muted">
              <Icon className="size-4 shrink-0" name={item.icon} />
              {item.label}
            </span>
            <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
              {isExternal(item) ? (
                <span className="min-w-0 break-all">
                  <ExternalLink href={item.href}>{item.value}</ExternalLink>
                </span>
              ) : (
                <a
                  className="inline-flex rounded text-sm text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  href={item.href}
                >
                  {item.value}
                </a>
              )}
              <button
                aria-label={`Copiar ${item.label}`}
                className="relative flex size-7 shrink-0 cursor-pointer items-center justify-center rounded text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onClick={() => void handleCopy(item)}
                title="Copiar"
                type="button"
              >
                <Icon className="size-4" name={copiedKind === item.kind ? 'check' : 'copy'} />
                <span
                  aria-live="polite"
                  className="pointer-events-none absolute -top-5 right-0 whitespace-nowrap text-xs text-accent"
                >
                  {copiedKind === item.kind ? 'Copiado' : ''}
                </span>
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
