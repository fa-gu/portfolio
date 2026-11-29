import { experience } from '../../../data/experience'
import { Icon } from '../../ui/Icon'
import { Tag } from '../../ui/Tag'

type Props = {
  onSelect: (id: string) => void
}

export function ExperienceView({ onSelect }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-[-0.02em]" id="modal-title">
        Experiencia
      </h2>

      <ul className="mt-8 border-y border-line">
        {experience.map((entry) => (
          <li className="border-b border-line last:border-b-0" key={entry.id}>
            <button
              className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => onSelect(entry.id)}
              type="button"
            >
              <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-surface p-2 sm:size-16">
                <img
                  alt={`Logo de ${entry.name}`}
                  className="h-full w-full object-contain"
                  src={entry.thumbnail}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{entry.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{entry.summary}</span>
                <span className="mt-3 flex flex-wrap gap-2">
                  {entry.stack.map((technology) => (
                    <Tag key={technology}>{technology}</Tag>
                  ))}
                </span>
              </span>
              <Icon
                className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                name="chevron-right"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
