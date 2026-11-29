import { profile } from '../../../data/profile'
import { PENDING_LABEL } from '../../../types'
import { Icon } from '../../ui/Icon'
import { Tag } from '../../ui/Tag'

const cvUrl = import.meta.env.VITE_CV_URL?.trim() || undefined

export function AboutView() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-[-0.02em]" id="modal-title">
          {profile.name}
        </h2>
        <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-muted">
          <Icon className="mt-0.5 size-4 shrink-0" name="code-2" />
          <span>{profile.headline}</span>
        </p>
        <p className="mt-1 flex items-center gap-2 text-xs text-muted">
          <Icon className="size-3.5 shrink-0" name="map-pin" />
          <span>{profile.location}</span>
        </p>
      </div>

      <div className="flex flex-col gap-5 border-b border-line pb-8 sm:flex-row">
        {profile.photo ? (
          <div className="size-24 shrink-0 overflow-hidden rounded-full border border-accent/50 bg-surface">
            <img
              alt="Fotografía personal"
              className="size-full object-cover object-[center_35%]"
              src={profile.photo}
            />
          </div>
        ) : (
          <div className="flex size-24 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-surface px-2 text-center text-[11px] text-muted">
            {PENDING_LABEL}
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-xs uppercase tracking-[0.12em] text-muted">PERFIL</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink">{profile.about ?? PENDING_LABEL}</p>
        </div>
      </div>

      <section>
        <h3 className="text-xs uppercase tracking-[0.12em] text-muted">
          TECNOLOGÍAS COMPLEMENTARIAS
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {profile.stack.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </div>
      </section>

      {cvUrl && (
        <div className="border-t border-line pt-6">
          <a
            className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            href={cvUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon className="size-4" name="download" />
            Descargar CV
          </a>
        </div>
      )}
    </div>
  )
}
