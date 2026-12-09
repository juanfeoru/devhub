import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Resource } from '../../data/resources.ts'
import { formatSavedDate } from '../../utils/formatSavedDate.ts'
import ResourcePreview from './ResourcePreview.tsx'
import { useResources } from '../../context/ResourcesContext.tsx'

type ResourceCardProps = {
  resource: Resource
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const { dispatch } = useResources()

  return (
    <article className="group relative h-full rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-primary/40">
      <Link
        to={`/resources/${resource.id}`}
        className="flex h-full flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ResourcePreview
          categoryTo={resource.categoryTo}
          name={resource.name}
          className="rounded-t-lg border-b border-border p-4"
        />

        <div className="flex flex-1 flex-col gap-3 p-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
            {resource.categoryLabel}
          </span>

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

      <button
        type="button"
        aria-label="Marcar como favorito"
        aria-pressed={resource.isFavorite}
        onClick={() =>
          dispatch({
            type: 'resource/toggleFavorite',
            payload: { id: resource.id },
          })
        }
        className="absolute right-3 top-3 z-10 rounded-full bg-background/70 p-2 text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Star
          size={16}
          aria-hidden="true"
          className={resource.isFavorite ? 'fill-current text-primary' : ''}
        />
      </button>
    </article>
  )
}
