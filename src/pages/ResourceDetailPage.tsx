import { useState } from 'react'
import { ArrowLeft, ExternalLink, Pencil, Star, Trash2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ResourcePreview from '../components/shared/ResourcePreview.tsx'
import ConfirmDialog from '../components/shared/ConfirmDialog.tsx'
import { findResourceById } from '../data/resources.ts'
import { formatSavedDate } from '../utils/formatSavedDate.ts'
import { useResources } from '../context/ResourcesContext.tsx'
import { useCollections } from '../context/CollectionsContext.tsx'
import ResourceFormModal from '../components/resources/ResourceFormModal.tsx'
import type { Collection } from '../data/collections.ts'

function ResourceNotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
        Recurso no encontrado
      </h1>
      <p className="mt-3 text-text-secondary">
        El recurso que buscas no existe o fue eliminado.
      </p>
      <Link
        to="/resources"
        className="mt-6 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Volver a todos los recursos
      </Link>
    </div>
  )
}

function MetaRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-text-primary">{children}</dd>
    </div>
  )
}

export default function ResourceDetailPage() {
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const { state, dispatch } = useResources()
  const { state: collectionsState, dispatch: collectionsDispatch } =
    useCollections()
  const navigate = useNavigate()
  const { id } = useParams()
  const resource = id ? findResourceById(state.resources, id) : undefined

  function handleDelete() {
    if (!resource) return

    dispatch({
      type: 'resource/delete',
      payload: { id: resource.id },
    })

    setIsDeleteOpen(false)
    navigate('/resources')
  }

  function handleToggleCollection(collection: Collection, isChecked: boolean) {
    if (!resource) return

    collectionsDispatch({
      type: isChecked ? 'collection/addResource' : 'collection/removeResource',
      payload: { id: collection.id, resourceId: resource.id },
    })
  }

  if (!resource) {
    return <ResourceNotFound />
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <Link
        to="/resources"
        className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Todos los recursos
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="min-w-0">
          <ResourcePreview
            categoryTo={resource.categoryTo}
            name={resource.name}
            className="rounded-lg border border-border p-6"
          />

          <header className="mt-6">
            <Link
              to={resource.categoryTo}
              className="font-mono text-[11px] uppercase tracking-wider text-primary transition-colors duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {resource.categoryLabel}
            </Link>
            <h1 className="mt-2 text-2xl font-semibold text-text-primary md:text-3xl">
              {resource.name}
            </h1>
            <p className="mt-3 leading-relaxed text-text-secondary">
              {resource.description}
            </p>
          </header>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Etiquetas">
            {resource.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-text-secondary"
              >
                {tag}
              </li>
            ))}
          </ul>

          <section aria-labelledby="notas-heading" className="mt-8">
            <h2
              id="notas-heading"
              className="text-base font-semibold text-text-primary"
            >
              Notas personales
            </h2>
            {resource.notes ? (
              <p className="mt-2 leading-relaxed text-text-secondary">
                {resource.notes}
              </p>
            ) : (
              <p className="mt-2 text-sm text-text-secondary">
                Todavía no has escrito notas para este recurso.
              </p>
            )}
          </section>
        </article>

        <aside aria-label="Información del recurso" className="min-w-0">
          <div className="rounded-lg border border-border bg-surface p-5">
            <a
              href={resource.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Abrir recurso
              <span className="sr-only">
                {resource.name} en una pestaña nueva
              </span>
            </a>

            <button
              type="button"
              onClick={() => setIsEditOpen(true)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Pencil size={16} aria-hidden="true" />
              Editar recurso
            </button>

            <button
              type="button"
              onClick={() => setIsDeleteOpen(true)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-error transition-colors duration-150 hover:border-error/40 hover:bg-error/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
            >
              <Trash2 size={16} aria-hidden="true" />
              Eliminar recurso
            </button>

            <dl className="mt-5 flex flex-col gap-4">
              <MetaRow label="URL">
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="break-all font-mono text-xs text-primary transition-colors duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {resource.url}
                  <span className="sr-only">
                    (enlace externo, se abre en una pestaña nueva)
                  </span>
                </a>
              </MetaRow>

              <MetaRow label="Guardado el">
                <time dateTime={resource.savedAt}>
                  {formatSavedDate(resource.savedAt)}
                </time>
              </MetaRow>

              <MetaRow label="Estado">
                <button
                  type="button"
                  aria-pressed={resource.isFavorite}
                  onClick={() =>
                    dispatch({
                      type: 'resource/toggleFavorite',
                      payload: { id: resource.id },
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-sm text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Star
                    size={14}
                    aria-hidden="true"
                    className={
                      resource.isFavorite
                        ? 'fill-current text-primary'
                        : 'text-text-secondary'
                    }
                  />
                  {resource.isFavorite ? 'Favorito' : 'Sin marcar'}
                </button>
              </MetaRow>
            </dl>
          </div>

          <section
            aria-labelledby="colecciones-heading"
            className="mt-4 rounded-lg border border-border bg-surface p-5"
          >
            <h2
              id="colecciones-heading"
              className="text-base font-semibold text-text-primary"
            >
              Añadir a colección
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Marca las colecciones donde quieres guardar este recurso.
            </p>

            {collectionsState.collections.length === 0 ? (
              <p className="mt-3 text-sm text-text-secondary">
                Todavía no tienes colecciones.
              </p>
            ) : (
              <ul className="mt-3 flex flex-col gap-2">
                {collectionsState.collections.map((collection) => {
                  const isChecked = collection.resourceIds.includes(resource.id)

                  return (
                    <li key={collection.id}>
                      <label
                        htmlFor={`coleccion-${collection.id}`}
                        className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-2.5 gap-y-0.5 rounded-md border border-border px-3 py-2.5 transition-colors duration-150 hover:border-primary/40 has-[:checked]:border-primary/60 has-[:checked]:bg-primary/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary"
                      >
                        <input
                          id={`coleccion-${collection.id}`}
                          type="checkbox"
                          checked={isChecked}
                          onChange={(event) =>
                            handleToggleCollection(
                              collection,
                              event.target.checked,
                            )
                          }
                          className="row-span-2 mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        />
                        <span className="text-sm font-medium text-text-primary">
                          {collection.name}
                        </span>
                        {collection.description && (
                          <span className="text-xs leading-relaxed text-text-secondary">
                            {collection.description}
                          </span>
                        )}
                      </label>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>

      {isEditOpen && (
        <ResourceFormModal
          mode="edit"
          resource={resource}
          onClose={() => setIsEditOpen(false)}
        />
      )}

      <ConfirmDialog
        isOpen={isDeleteOpen}
        title="Eliminar recurso"
        description={`¿Seguro que quieres eliminar "${resource.name}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        onConfirm={handleDelete}
        onCancel={() => setIsDeleteOpen(false)}
      />
    </div>
  )
}
