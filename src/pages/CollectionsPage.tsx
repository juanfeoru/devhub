import { useRef, useState } from 'react'
import { Folders, Pencil, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import CollectionFormModal from '../components/collections/CollectionFormModal.tsx'
import ConfirmDialog from '../components/shared/ConfirmDialog.tsx'
import EmptyState from '../components/shared/EmptyState.tsx'
import ResourcePreview from '../components/shared/ResourcePreview.tsx'
import { useCollections } from '../context/CollectionsContext.tsx'
import { useResources } from '../context/ResourcesContext.tsx'
import { type Collection } from '../data/collections.ts'
import { findResourcesByIds, type Resource } from '../data/resources.ts'

type CollectionPreviewProps = {
  resources: Resource[]
}

type CollectionFormState =
  { mode: 'add' } | { mode: 'edit'; collection: Collection }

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
  const [form, setForm] = useState<CollectionFormState | null>(null)
  const [collectionToDelete, setCollectionToDelete] =
    useState<Collection | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const { state: resourcesState } = useResources()
  const { state: collectionsState, dispatch: collectionsDispatch } =
    useCollections()

  function handleDelete() {
    if (!collectionToDelete) return

    collectionsDispatch({
      type: 'collection/delete',
      payload: { id: collectionToDelete.id },
    })

    setCollectionToDelete(null)
    headingRef.current?.focus()
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-2xl font-semibold text-text-primary outline-none md:text-3xl"
          >
            Colecciones
          </h1>
          <p className="mt-3 text-text-secondary">
            Tus grupos de recursos organizados por tema, tecnología o proyecto.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setForm({ mode: 'add' })}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:w-auto"
        >
          <Plus size={16} aria-hidden="true" />
          Nueva colección
        </button>
      </header>

      {collectionsState.collections.length === 0 ? (
        <EmptyState
          icon={Folders}
          title="Aún no tienes colecciones"
          description="Crea tu primera colección para agrupar los recursos por tema, tecnología o proyecto."
          action={{
            label: 'Crear colección',
            onClick: () => setForm({ mode: 'add' }),
          }}
        />
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {collectionsState.collections.map((collection) => {
            const collectionResources = findResourcesByIds(
              resourcesState.resources,
              collection.resourceIds,
            )

            return (
              <article
                key={collection.id}
                className="group relative overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-150 hover:border-primary/40"
              >
                <Link
                  to={`/collections/${collection.id}`}
                  className="flex h-full flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <CollectionPreview resources={collectionResources} />
                  <div className="flex flex-col gap-2 p-4">
                    <h2 className="text-base font-medium text-text-primary transition-colors duration-150 group-hover:text-primary">
                      {collection.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-text-secondary line-clamp-2">
                      {collection.description}
                    </p>
                    <p className="font-mono text-[11px] text-text-secondary">
                      {collectionResources.length}{' '}
                      {collectionResources.length === 1
                        ? 'recurso'
                        : 'recursos'}
                    </p>
                  </div>
                </Link>
                <div className="absolute right-3 top-3 z-10 flex gap-1.5">
                  <button
                    type="button"
                    aria-label={`Editar ${collection.name}`}
                    onClick={() => setForm({ mode: 'edit', collection })}
                    className="rounded-full bg-background/70 p-2 text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Pencil size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Eliminar ${collection.name}`}
                    onClick={() => setCollectionToDelete(collection)}
                    className="rounded-full bg-background/70 p-2 text-text-secondary transition-colors duration-150 hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {form !== null && (
        <CollectionFormModal {...form} onClose={() => setForm(null)} />
      )}

      <ConfirmDialog
        isOpen={collectionToDelete !== null}
        title="Eliminar colección"
        description={
          collectionToDelete
            ? `¿Seguro que quieres eliminar "${collectionToDelete.name}"? Esta acción no se puede deshacer.`
            : ''
        }
        confirmLabel="Eliminar"
        onConfirm={handleDelete}
        onCancel={() => setCollectionToDelete(null)}
      />
    </div>
  )
}
