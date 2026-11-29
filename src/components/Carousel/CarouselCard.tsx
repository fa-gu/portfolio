import type { SectionMeta } from '../../types'
import { Icon } from '../ui/Icon'

type Props = {
  section: SectionMeta
  onOpen: () => void
}

export function CarouselCard({ section, onOpen }: Props) {
  return (
    <button
      aria-label={`Abrir sección ${section.title}`}
      className="enter-card group relative flex h-[clamp(380px,44vh,430px)] shrink-0 basis-[72%] cursor-pointer flex-col overflow-hidden rounded-card border border-line bg-surface text-left transition-[scale,border-color] duration-300 ease-out hover:z-10 hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:hover:scale-[1.04] motion-reduce:transition-colors motion-reduce:duration-200 sm:basis-[calc((100%_-_var(--spacing-carousel))/2)] lg:basis-[calc((100%_-_2*var(--spacing-carousel))/3)]"
      data-slide
      onClick={onOpen}
      type="button"
    >
      <div className="h-[52%] p-3">
        <div className="h-full w-full overflow-hidden rounded-md bg-canvas">
          <img
            alt=""
            className="h-full w-full object-cover saturate-[0.9]"
            draggable={false}
            src={section.image}
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-5 pb-5">
        <span className="flex size-9 items-center justify-center rounded-md bg-accent/15 text-accent">
          <Icon name={section.icon} />
        </span>
        <div>
          <h2 className="text-xl font-bold tracking-[-0.02em]">{section.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{section.description}</p>
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 text-xs text-muted transition-colors group-hover:text-accent">
          Abrir sección
          <Icon className="size-3.5" name="chevron-right" />
        </span>
      </div>
    </button>
  )
}
