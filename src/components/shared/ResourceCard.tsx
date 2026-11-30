import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Resource } from '../../data/resources.ts'
import ResourcePreview from './ResourcePreview.tsx'

type ResourceCardProps = {
  resource: Resource
}

function formatSavedDate(isoDate: string) {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(isoDate))
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <article className="group h-full rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-primary/40">
      <Link
        to={`/resources/${resource.id}`}
        className="flex h-full flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ResourcePreview
          categoryTo={resource.categoryTo}
          name={resource.name}
        />

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
              {resource.categoryLabel}
            </span>
            {resource.isFavorite && (
              <span className="shrink-0">
                <Star size={14} className="fill-current text-primary" />
                <span className="sr-only">Marcado como favorito</span>
              </span>
            )}
          </div>

          <h3 className="text-sm font-medium text-text-primary transition-colors duration-150 group-hover:text-primary">
            {resource.name}
          </h3>

          <p className="text-sm leading-relaxed text-text-secondary line-clamp-2">
            {resource.description}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            {resource.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="font-mono text-[11px] text-text-secondary">
            Guardado el {formatSavedDate(resource.savedAt)}
          </p>
        </div>
      </Link>
    </article>
  )
}
