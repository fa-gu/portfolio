import type { Project } from '../../../types'
import { ExternalLink } from '../../ui/ExternalLink'
import { Tag } from '../../ui/Tag'

export function ProjectDetailView({ project }: { project: Project }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.12em] text-muted">Proyecto propio</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em]" id="modal-title">
          {project.name}
        </h2>
        <p className="mt-2 text-sm text-muted">{project.summary}</p>
      </div>

      <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-line bg-surface">
        <img
          alt={`Captura de ${project.name}`}
          className="h-full w-full object-cover"
          src={project.screenshot}
        />
      </div>

      <section>
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Problema que resuelve</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink">{project.problem}</p>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Funcionalidades principales</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li className="flex items-start gap-2 text-sm text-ink" key={feature}>
              <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
              {feature}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Tecnologías</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Mi participación</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink">{project.participation}</p>
      </section>

      <section className="border-t border-line pt-6">
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Enlaces</h3>
        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          <ExternalLink href={project.liveUrl}>Ver aplicación</ExternalLink>
          <ExternalLink href={project.repoUrl}>Ver repositorio (frontend)</ExternalLink>
        </div>
      </section>
    </div>
  )
}
