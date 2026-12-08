import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ResourceCard from '../components/shared/ResourceCard.tsx'
import { findResourcesByIds } from '../data/resources.ts'
import { useResources } from '../context/ResourcesContext.tsx'
import { useCollections } from '../context/CollectionsContext.tsx'

function CollectionNotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
        Colección no encontrada
      </h1>
      <p className="mt-3 text-text-secondary">
        La colección que buscas no existe o fue eliminada.
      </p>
      <Link
        to="/collections"
        className="mt-6 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a todas las colecciones
      </Link>
    </div>
  )
}

export default function CollectionDetailPage() {
  const { id } = useParams()
  const { state } = useResources()
  const { state: collectionsState } = useCollections()

  const collection = id
    ? collectionsState.collections.find((item) => item.id === id)
    : undefined

  if (!collection) {
    return <CollectionNotFound />
  }

  const collectionResources = findResourcesByIds(
    state.resources,
    collection.resourceIds,
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <Link
        to="/collections"
        className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Todas las colecciones
      </Link>

      <header className="mt-6 max-w-2xl">
        <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
          {collection.name}
        </h1>
        {collection.description && (
          <p className="mt-3 text-text-secondary">{collection.description}</p>
        )}
        <p className="mt-4 font-mono text-xs text-text-secondary">
          {collectionResources.length}{' '}
          {collectionResources.length === 1 ? 'recurso' : 'recursos'}
        </p>
      </header>

      {collectionResources.length === 0 ? (
        <div className="mt-8 rounded-lg border border-border bg-surface px-6 py-10 text-center">
          <p className="text-sm text-text-secondary">
            Esta colección todavía no tiene recursos.
          </p>
          <Link
            to="/resources"
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Explorar recursos
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {collectionResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  )
}
