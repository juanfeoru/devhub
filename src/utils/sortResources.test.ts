import { describe, expect, it } from 'vitest'
import { sortResources } from './sortResources'
import { makeResource, resourceIds } from './resourceFixtures'

const resources = [
  makeResource({
    id: 'medio',
    name: 'Curso de React',
    savedAt: '2026-01-15',
  }),
  makeResource({
    id: 'nuevo',
    name: 'Zod tutorial',
    savedAt: '2026-03-01',
  }),
  makeResource({
    id: 'viejo',
    name: 'Aprende CSS',
    savedAt: '2025-11-20',
  }),
]

describe('sortResources', () => {
  it('ordena por fecha de forma descendente con "recentes"', () => {
    const result = sortResources(resources, 'recentes')

    expect(resourceIds(result)).toEqual(['nuevo', 'medio', 'viejo'])
  })

  it('ordena por fecha de forma ascendente con "antiguos"', () => {
    const result = sortResources(resources, 'antiguos')

    expect(resourceIds(result)).toEqual(['viejo', 'medio', 'nuevo'])
  })

  it('ordena de la A a la Z con "nombre-asc"', () => {
    const result = sortResources(resources, 'nombre-asc')

    expect(resourceIds(result)).toEqual(['viejo', 'medio', 'nuevo'])
  })

  it('ordena de la Z a la A con "nombre-desc"', () => {
    const result = sortResources(resources, 'nombre-desc')

    expect(resourceIds(result)).toEqual(['nuevo', 'medio', 'viejo'])
  })

  it('mantiene el orden original con una opción desconocida', () => {
    const result = sortResources(resources, 'importe')

    expect(resourceIds(result)).toEqual(['medio', 'nuevo', 'viejo'])
  })

  it('devuelve un array nuevo sin modificar el array original', () => {
    const original = [...resources]

    const result = sortResources(resources, 'nombre-asc')

    expect(result).not.toBe(resources)
    expect(resources).toEqual(original)
  })
})
