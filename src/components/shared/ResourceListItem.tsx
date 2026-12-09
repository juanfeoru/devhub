import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Resource } from '../../data/resources.ts'
import { formatSavedDate } from '../../utils/formatSavedDate.ts'
import ResourcePreview from './ResourcePreview.tsx'
import { useResources } from '../../context/ResourcesContext.tsx'

type ResourceListItemProps = {
  resource: Resource
}

export default function ResourceListItem({ resource }: ResourceListItemProps) {
  const { dispatch } = useResources()

  return (
    <article className="group relative rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-primary/40">
      <Link
        to={`/resources/${resource.id}`}
        className="flex items-center gap-4 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ResourcePreview
          categoryTo={resource.categoryTo}
          name={resource.name}
          className="w-36 rounded-md border border-border p-2"
        />

        <div className="min-w-0 flex-1 pr-10">
          <span className="block truncate font-mono text-[11px] uppercase tracking-wider text-primary">
            {resource.categoryLabel}
          </span>

          <h3 className="mt-1.5 truncate text-sm font-medium text-text-primary transition-colors duration-150 group-hover:text-primary">
            {resource.name}
          </h3>

          <p className="mt-1 truncate text-sm text-text-secondary">
            {resource.description}
          </p>

          <p className="mt-2 font-mono text-[11px] text-text-secondary">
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
        className="absolute right-4 top-4 z-10 rounded-full bg-background/70 p-2 text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
