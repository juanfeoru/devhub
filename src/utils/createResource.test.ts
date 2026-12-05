import { describe, expect, it } from 'vitest'
import { createResourceFromForm } from './createResource'
import { categories } from '../data/categories'
import type { ResourceFormValues } from '../types/resourceForm'

describe('createResourceFromForm', () => {
  it('genera un recurso correctamente a partir del formulario', () => {
    // Arrange

    const firstCategory = categories[0]

    if (!firstCategory) {
      throw new Error('No hay categorías disponibles para la prueba')
    }

    const values: ResourceFormValues = {
      name: 'React Documentation',
      url: 'https://react.dev',
      description: 'Documentación oficial de React',
      category: firstCategory.to,
      tags: ['React', 'Hooks'],
      notes: 'Estudiar los hooks',
    }

    // Act
    const result = createResourceFromForm(values)

    // Assert
    expect(result.name).toBe('React Documentation')
    expect(result.url).toBe('https://react.dev')
    expect(result.description).toBe('Documentación oficial de React')
    expect(result.categoryTo).toBe(firstCategory.to)
    expect(result.categoryLabel).toBe(firstCategory.label)
    expect(result.tags).toEqual(['React', 'Hooks'])
    expect(result.notes).toBe('Estudiar los hooks')
    expect(result.isFavorite).toBe(false)
  })

  it('genera un identificador y una fecha', () => {
    const firstCategory = categories[0]

    if (!firstCategory) {
      throw new Error('No hay categorías disponibles para la prueba')
    }

    const values: ResourceFormValues = {
      name: 'React Documentation',
      url: 'https://react.dev',
      category: firstCategory.to,
    }

    const result = createResourceFromForm(values)

    expect(result.id).toBeTruthy()
    expect(result.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    )

    expect(result.savedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})
