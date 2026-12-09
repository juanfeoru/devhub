import FavoritesEmptyState from '../components/favorites/FavoritesEmptyState.tsx'
import ResourceCard from '../components/shared/ResourceCard.tsx'
import { useResources } from '../context/ResourcesContext.tsx'

function getFavoritesLabel(count: number) {
  return count === 1
    ? 'recurso marcado como favorito'
    : 'recursos marcados como favoritos'
}

export default function FavoritesPage() {
  const { state } = useResources()
  const resources = state.resources

  const favoriteResources = resources.filter((resource) => resource.isFavorite)

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
          Favoritos
        </h1>
        <p className="mt-3 text-text-secondary">
          Tus recursos marcados como favoritos, siempre a mano.
        </p>
      </header>

      {favoriteResources.length === 0 ? (
        <FavoritesEmptyState />
      ) : (
        <>
          <p
            aria-live="polite"
            aria-atomic="true"
            className="mt-6 font-mono text-xs text-text-secondary"
          >
            {favoriteResources.length}{' '}
            {getFavoritesLabel(favoriteResources.length)}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {favoriteResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
