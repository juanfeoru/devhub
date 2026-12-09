import { Star } from 'lucide-react'
import { useResources } from '../../context/ResourcesContext.tsx'
import type { Resource } from '../../data/resources.ts'

type FavoriteButtonProps = {
  resource: Resource
  className: string
}

export default function FavoriteButton({
  resource,
  className,
}: FavoriteButtonProps) {
  const { dispatch } = useResources()

  return (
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
      className={`z-10 rounded-full bg-background/70 p-2 text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
    >
      <Star
        size={16}
        aria-hidden="true"
        className={resource.isFavorite ? 'fill-current text-primary' : ''}
      />
    </button>
  )
}
