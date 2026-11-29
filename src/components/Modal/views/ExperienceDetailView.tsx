import type { ExperienceEntry } from '../../../types'
import { Tag } from '../../ui/Tag'

export function ExperienceDetailView({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.12em] text-muted">{entry.context}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em]" id="modal-title">
          {entry.role}
        </h2>
        <p className="mt-2 font-mono text-xs text-muted">
          {entry.period} · {entry.duration}
        </p>
        {entry.location && <p className="mt-1 text-xs text-muted">{entry.location}</p>}
      </div>

      {entry.intro.map((paragraph) => (
        <p className="text-sm leading-relaxed text-ink" key={paragraph}>
          {paragraph}
        </p>
      ))}

      <section>
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Responsabilidades</h3>
        <ul className="mt-3 grid gap-2">
          {entry.responsibilities.map((responsibility) => (
            <li className="flex items-start gap-2 text-sm leading-relaxed text-ink" key={responsibility}>
              <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
              {responsibility}
            </li>
          ))}
        </ul>
        {entry.closingNote && (
          <p className="mt-4 text-sm leading-relaxed text-ink">{entry.closingNote}</p>
        )}
      </section>

      {entry.technicalParticipation && (
        <section>
          <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Participación técnica</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink">{entry.technicalParticipation}</p>
        </section>
      )}

      <section className="border-t border-line pt-6">
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">Tecnologías</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {entry.stack.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </div>
      </section>
    </div>
  )
}
