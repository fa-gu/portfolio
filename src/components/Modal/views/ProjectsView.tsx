import { projects } from '../../../data/projects'
import { Icon } from '../../ui/Icon'

type Props = {
  onSelect: (id: string) => void
}

export function ProjectsView({ onSelect }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-[-0.02em]" id="modal-title">
        Proyectos
      </h2>
      <p className="mt-2 text-sm font-semibold text-muted">
        Aplicaciones y automatizaciones creadas para experimentar con tecnologías y distintos stacks.
      </p>

      <ul className="mt-8 border-y border-line">
        {projects.map((project) => (
          <li className="border-b border-line last:border-b-0" key={project.id}>
            <button
              className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => onSelect(project.id)}
              type="button"
            >
              <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-surface sm:size-16">
                <img
                  alt={`Captura de ${project.name}`}
                  className="h-full w-full object-cover"
                  src={project.thumbnail}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{project.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  {project.summary}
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
