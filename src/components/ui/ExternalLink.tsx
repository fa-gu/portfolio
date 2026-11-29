import type { ReactNode } from 'react'
import { Icon } from './Icon'

type Props = {
  href: string
  children: ReactNode
}

export function ExternalLink({ href, children }: Props) {
  return (
    <a
      className="inline-flex items-center gap-1.5 rounded text-sm text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
      <Icon className="size-3.5" name="arrow-up-right" />
    </a>
  )
}
