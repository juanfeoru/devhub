import ResourcePreview from '../components/shared/ResourcePreview.tsx'
import { useResources } from '../context/ResourcesContext.tsx'
import { collections } from '../data/collections.ts'
import { findResourcesByIds, type Resource } from '../data/resources.ts'

type CollectionPreviewProps = {
  resources: Resource[]
}

function CollectionPreview({ resources }: CollectionPreviewProps) {
  return (
    <div className="aspect-16/10 overflow-hidden rounded-t-lg border-b border-border bg-border">
      <div className="grid h-full grid-cols-2 gap-px">
        {resources.map((resource) => (
          <ResourcePreview
            key={resource.id}
            categoryTo={resource.categoryTo}
            name={resource.name}
            className="h-full"
          />
        ))}
      </div>
    </div>
  )
}

export default function CollectionsPage() {
  const { state } = useResources()

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
          Colecciones
        </h1>
        <p className="mt-3 text-text-secondary">
          Tus grupos de recursos organizados por tema, tecnología o proyecto.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {collections.map((collection) => {
          const collectionResources = findResourcesByIds(
            state.resources,
            collection.resourceIds,
          )

          return (
            <article
              key={collection.id}
              className="overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-primary/40"
            >
              <CollectionPreview resources={collectionResources} />
              <div className="flex flex-col gap-2 p-4">
                <h2 className="text-base font-medium text-text-primary">
                  {collection.name}
                </h2>
                <p className="text-sm leading-relaxed text-text-secondary line-clamp-2">
                  {collection.description}
                </p>
                <p className="font-mono text-[11px] text-text-secondary">
                  {collectionResources.length}{' '}
                  {collectionResources.length === 1 ? 'recurso' : 'recursos'}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
