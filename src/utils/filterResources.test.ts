import { describe, expect, it } from 'vitest'
import { filterByCategory, filterByTag } from './filterResources'
import { makeResource, resourceIds } from './resourceFixtures'

const resources = [
  makeResource({
    id: 'react',
    categoryTo: 'cursos',
    tags: ['react', 'frontend'],
  }),
  makeResource({
    id: 'tailwind',
    categoryTo: 'componentes',
    tags: ['css', 'tailwind'],
  }),
  makeResource({
    id: 'paletas',
    categoryTo: 'herramientas',
    tags: ['diseño'],
  }),
]

describe('filterByCategory', () => {
  it('devuelve todos los recursos cuando la categoría es "todas"', () => {
    const result = filterByCategory(resources, 'todas')

    expect(result).toEqual(resources)
  })

  it('devuelve solo los recursos de la categoría indicada', () => {
    const result = filterByCategory(resources, 'cursos')

    expect(resourceIds(result)).toEqual(['react'])
  })

  it('no hace coincidencias parciales de categoría', () => {
    const result = filterByCategory(resources, 'curso')

    expect(result).toEqual([])
  })

  it('devuelve una lista vacía si ninguna categoría coincide', () => {
    const result = filterByCategory(resources, 'inexistente')

    expect(result).toEqual([])
  })
})

describe('filterByTag', () => {
  it('devuelve todos los recursos cuando la etiqueta es "todas"', () => {
    const result = filterByTag(resources, 'todas')

    expect(result).toEqual(resources)
  })

  it('devuelve los recursos que tengan la etiqueta entre sus varias etiquetas', () => {
    const result = filterByTag(resources, 'tailwind')

    expect(resourceIds(result)).toEqual(['tailwind'])
  })

  it('encuentra etiquetas con acentos', () => {
    const result = filterByTag(resources, 'diseño')

    expect(resourceIds(result)).toEqual(['paletas'])
  })

  it('no hace coincidencias parciales de etiqueta', () => {
    const result = filterByTag(resources, 'tail')

    expect(result).toEqual([])
  })

  it('devuelve una lista vacía si ninguna etiqueta coincide', () => {
    const result = filterByTag(resources, 'inexistente')

    expect(result).toEqual([])
  })
})
