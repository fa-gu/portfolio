import { sections } from '../../data/sections'
import type { SectionId } from '../../types'
import { Icon } from '../ui/Icon'

type Props = {
  onOpen: (section: SectionId) => void
}

export function SectionList({ onOpen }: Props) {
  return (
    <nav aria-label="Secciones del portfolio" className="flex flex-col gap-3">
      {sections.map((section) => (
        <button
          aria-label={`Abrir sección ${section.title}`}
          className="enter-card group flex w-full cursor-pointer items-center gap-4 rounded-card border border-line bg-surface/60 px-4 py-3.5 text-left transition-colors duration-300 ease-out hover:border-accent/40 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-colors motion-reduce:duration-200"
          key={section.id}
          onClick={() => onOpen(section.id)}
          type="button"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent/15 text-accent">
            <Icon name={section.icon} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-bold tracking-[-0.02em]">{section.title}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">
              {section.description}
            </span>
          </span>
          <Icon
            className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
            name="chevron-right"
          />
        </button>
      ))}
    </nav>
  )
}
