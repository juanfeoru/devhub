import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { X } from 'lucide-react'
import ModalField from '../resources/ModalField.tsx'
import { useCollections } from '../../context/CollectionsContext.tsx'
import type { Collection } from '../../data/collections.ts'

type CollectionFormModalProps =
  | { mode: 'add'; onClose: () => void }
  | { mode: 'edit'; collection: Collection; onClose: () => void }

type CollectionFormErrors = {
  name?: string
}

const controlClassName =
  'w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary transition-colors duration-150 placeholder:text-text-secondary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

const focusableSelector =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'

export default function CollectionFormModal(props: CollectionFormModalProps) {
  const { onClose } = props
  const isEditMode = props.mode === 'edit'

  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const [name, setName] = useState(() =>
    isEditMode ? props.collection.name : '',
  )
  const [description, setDescription] = useState(() =>
    isEditMode ? props.collection.description : '',
  )
  const [errors, setErrors] = useState<CollectionFormErrors>({})

  const { dispatch } = useCollections()

  const title = isEditMode ? 'Editar colección' : 'Nueva colección'
  const submitLabel = isEditMode ? 'Guardar cambios' : 'Crear colección'

  const descriptionText = isEditMode
    ? 'Modifica el nombre y la descripción de la colección.'
    : 'Crea un grupo para agrupar recursos por tema, tecnología o proyecto.'

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = name.trim()

    if (trimmedName === '') {
      setErrors({ name: 'El nombre es obligatorio.' })
      return
    }

    if (isEditMode) {
      dispatch({
        type: 'collection/update',
        payload: {
          id: props.collection.id,
          name: trimmedName,
          description: description.trim(),
        },
      })
    } else {
      dispatch({
        type: 'collection/add',
        payload: {
          id: crypto.randomUUID(),
          name: trimmedName,
          description: description.trim(),
          resourceIds: [],
        },
      })
    }

    onClose()
  }

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow

    closeButtonRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector),
      )

      const first = focusableElements[0]
      const last = focusableElements[focusableElements.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-black/60"
        onClick={onClose}
      />
      <div className="relative flex min-h-full items-center justify-center p-4 sm:p-6">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialogo-formulario-coleccion"
          className="w-full max-w-lg rounded-lg border border-border bg-surface shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
            <div className="min-w-0">
              <h2
                id="dialogo-formulario-coleccion"
                className="text-lg font-semibold text-text-primary"
              >
                {title}
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                {descriptionText}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-md p-1.5 text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <X size={18} aria-hidden="true" />
              <span className="sr-only">Cerrar el formulario</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="px-6 py-5">
            <div className="flex flex-col gap-4">
              <ModalField
                id="coleccion-nombre"
                label="Nombre"
                error={errors.name}
              >
                <input
                  id="coleccion-nombre"
                  type="text"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value)
                    setErrors({})
                  }}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={
                    errors.name ? 'coleccion-nombre-error' : undefined
                  }
                  placeholder="Recursos para aprender React"
                  className={controlClassName}
                />
              </ModalField>

              <ModalField
                id="coleccion-descripcion"
                label="Descripción"
                hint="Ayuda a recordar qué reúne esta colección."
                optional
              >
                <textarea
                  id="coleccion-descripcion"
                  rows={3}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Cursos, documentación y herramientas de React."
                  className={`${controlClassName} resize-y`}
                />
              </ModalField>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {submitLabel}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
