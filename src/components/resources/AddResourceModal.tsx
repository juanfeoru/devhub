import { useEffect, useRef, useState } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { categories } from '../../data/categories.ts'
import ModalField from './ModalField.tsx'
import type { ResourceFormValues } from '../../types/resourceForm.ts'
import { validateResourceForm } from '../../utils/validateResourceForm.ts'
import { useResources } from '../../context/ResourcesContext.tsx'
import { createResourceFromForm } from '../../utils/createResource.ts'

type AddResourceModalProps = {
  isOpen: boolean
  onClose: () => void
}

const previewOptions = [
  { value: 'auto', label: 'Automático (según categoría)' },
  { value: 'curso', label: 'Curso' },
  { value: 'componente', label: 'Componente' },
  { value: 'bloque', label: 'Bloque de interfaz' },
  { value: 'paleta', label: 'Paleta de colores' },
  { value: 'iconos', label: 'Iconos' },
  { value: 'herramienta', label: 'Herramienta' },
  { value: 'inspiracion', label: 'Inspiración' },
]

const controlClassName =
  'w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary transition-colors duration-150 placeholder:text-text-secondary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

const focusableSelector =
  'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'

export default function AddResourceModal({
  isOpen,
  onClose,
}: AddResourceModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const initialValues: ResourceFormValues = {
    name: '',
    url: '',
    description: '',
    category: '',
    tags: [],
    preview: 'auto',
    image: undefined,
    notes: '',
  }

  const initialErrors = {}

  const [values, setValues] = useState<ResourceFormValues>(initialValues)
  const [errors, setErrors] =
    useState<Partial<Record<'name' | 'url' | 'category', string>>>(
      initialErrors,
    )

  const { dispatch } = useResources()

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const validationErrors = validateResourceForm(values)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const newResource = createResourceFromForm(values)

    dispatch({
      type: 'resource/add',
      payload: newResource,
    })

    handleClose()
  }

  function resetForm() {
    setValues(initialValues)
    setErrors({})
  }

  function handleClose() {
    resetForm()
    onClose()
  }

  useEffect(() => {
    if (!isOpen) return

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
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-black/60"
        onClick={handleClose}
      />
      <div className="relative flex min-h-full items-center justify-center p-4 sm:p-6">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialogo-anadir-recurso"
          className="w-full max-w-lg rounded-lg border border-border bg-surface shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
            <div className="min-w-0">
              <h2
                id="dialogo-anadir-recurso"
                className="text-lg font-semibold text-text-primary"
              >
                Añadir recurso
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                Completa los datos del recurso que quieres guardar en tu
                biblioteca.
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              className="shrink-0 rounded-md p-1.5 text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <X size={18} aria-hidden="true" />
              <span className="sr-only">Cerrar el formulario</span>
            </button>
          </div>

          <form onSubmit={(event) => handleSubmit(event)} className="px-6 py-5">
            <div className="flex flex-col gap-4">
              <ModalField
                id="recurso-nombre"
                label="Nombre"
                error={errors.name}
              >
                <input
                  id="recurso-nombre"
                  type="text"
                  value={values.name}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))

                    setErrors((prev) => {
                      const newErrors = { ...prev }
                      delete newErrors.name
                      return newErrors
                    })
                  }}
                  placeholder="Curso práctico de React"
                  className={controlClassName}
                />
              </ModalField>

              <ModalField id="recurso-url" label="URL" error={errors.url}>
                <input
                  id="recurso-url"
                  type="text"
                  value={values.url}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      url: e.target.value,
                    }))

                    setErrors((prev) => {
                      const newErrors = { ...prev }
                      delete newErrors.url
                      return newErrors
                    })
                  }}
                  placeholder="https://react.dev/learn"
                  className={controlClassName}
                />
              </ModalField>

              <ModalField id="recurso-descripcion" label="Descripción" optional>
                <textarea
                  id="recurso-descripcion"
                  rows={3}
                  value={values.description}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }}
                  placeholder="Breve resumen del recurso y qué aprenderás con él."
                  className={`${controlClassName} resize-y`}
                />
              </ModalField>

              <ModalField
                id="recurso-categoria"
                label="Categoría"
                error={errors.category}
              >
                <div className="relative">
                  <select
                    id="recurso-categoria"
                    value={values.category}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))

                      setErrors((prev) => {
                        const newErrors = { ...prev }
                        delete newErrors.category
                        return newErrors
                      })
                    }}
                    className={`${controlClassName} cursor-pointer appearance-none pr-9`}
                  >
                    <option value="" disabled>
                      Selecciona una categoría
                    </option>
                    {categories.map((category) => (
                      <option key={category.to} value={category.to}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
                  />
                </div>
              </ModalField>

              <ModalField
                id="recurso-etiquetas"
                label="Etiquetas"
                hint="Separa las etiquetas con comas."
                optional
              >
                <input
                  id="recurso-etiquetas"
                  type="text"
                  value={values.tags?.join(', ') ?? ''}
                  onChange={(e) => {
                    const tags = e.target.value
                      .split(',')
                      .map((tag) => tag.trim())
                      .filter((tag) => tag !== '')

                    setValues((prev) => ({
                      ...prev,
                      tags,
                    }))
                  }}
                  aria-describedby="recurso-etiquetas-hint"
                  placeholder="React, Curso, Hooks"
                  className={controlClassName}
                />
              </ModalField>

              <ModalField
                id="recurso-preview"
                label="Tipo de preview"
                hint="Si lo dejas automático, la vista previa se genera a partir de la categoría."
                optional
              >
                <div className="relative">
                  <select
                    id="recurso-preview"
                    value={values.preview}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        preview: e.target.value,
                      }))
                    }}
                    aria-describedby="recurso-preview-hint"
                    className={`${controlClassName} cursor-pointer appearance-none pr-9`}
                  >
                    {previewOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
                  />
                </div>
              </ModalField>

              <ModalField
                id="recurso-imagen"
                label="Imagen"
                hint="Vista previa ilustrativa del recurso."
                optional
              >
                <input
                  id="recurso-imagen"
                  type="file"
                  onChange={(e) => {
                    const image = e.target.files?.[0]

                    setValues((prev) => ({
                      ...prev,
                      image,
                    }))
                  }}
                  accept="image/*"
                  aria-describedby="recurso-imagen-hint"
                  className={`${controlClassName} cursor-pointer file:mr-3 file:cursor-pointer file:rounded file:border file:border-border file:bg-surface-hover file:px-2.5 file:py-1 file:text-xs file:font-medium file:text-text-primary`}
                />
              </ModalField>

              <ModalField id="recurso-notas" label="Notas personales" optional>
                <textarea
                  id="recurso-notas"
                  value={values.notes}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      notes: e.target.value,
                    }))
                  }}
                  rows={3}
                  placeholder="Ideas, pendientes, en qué parte quedaste..."
                  className={`${controlClassName} resize-y`}
                />
              </ModalField>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-surface-hover disabled:text-text-secondary"
              >
                Guardar recurso
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
