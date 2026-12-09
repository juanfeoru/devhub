import type { ResourceFormValues } from '../types/resourceForm'

export type ResourceFormErrors = {
  name?: string
  url?: string
  category?: string
}

export function validateResourceForm(
  values: ResourceFormValues,
): ResourceFormErrors {
  const errors: ResourceFormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Ingresa un nombre para el recurso'
  }

  if (!values.category) {
    errors.category = 'Agrega una categoría para el recurso'
  }

  if (!values.url.trim()) {
    errors.url = 'Ingresa una URL'
  } else {
    try {
      const url = new URL(values.url.trim())

      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.url = 'La URL debe utilizar HTTP o HTTPS'
      }
    } catch {
      errors.url = 'Ingresa una URL válida'
    }
  }

  return errors
}
