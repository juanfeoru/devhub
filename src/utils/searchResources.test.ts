import { describe, expect, it } from 'vitest'
import { searchResources } from './searchResources'
import { makeResource, resourceIds } from './resourceFixtures'

const resources = [
  makeResource({
    id: 'react',
    name: 'Curso profesional de React',
    description: 'Aprende React desde cero',
    tags: ['react', 'frontend'],
    url: 'https://ejemplo.com/curso-react',
    notes: 'Incluye proyectos prácticos',
  }),
  makeResource({
    id: 'tailwind',
    name: 'Guía de Tailwind CSS',
    description: 'Utilidades de estilos',
    tags: ['css', 'estilos'],
    url: 'https://ejemplo.com/tailwind',
    notes: 'Referencia rápida',
  }),
  makeResource({
    id: 'paletas',
    name: 'Paletas de colores',
    description: 'Generador de paletas',
    tags: ['diseño'],
    url: 'https://ejemplo.com/figma',
    notes: 'Colección de combinaciones',
  }),
]

describe('searchResources', () => {
  it('devuelve todos los recursos cuando la consulta está vacía', () => {
    const result = searchResources(resources, '')

    expect(result).toEqual(resources)
  })

  it('devuelve todos los recursos cuando la consulta solo contiene espacios', () => {
    const result = searchResources(resources, '   ')

    expect(result).toEqual(resources)
  })

  it('encuentra recursos por nombre', () => {
    const result = searchResources(resources, 'profesional')

    expect(resourceIds(result)).toEqual(['react'])
  })

  it('encuentra recursos por descripción', () => {
    const result = searchResources(resources, 'desde cero')

    expect(resourceIds(result)).toEqual(['react'])
  })

  it('encuentra recursos por etiqueta', () => {
    const result = searchResources(resources, 'frontend')

    expect(resourceIds(result)).toEqual(['react'])
  })

  it('encuentra recursos por url', () => {
    const result = searchResources(resources, 'curso-react')

    expect(resourceIds(result)).toEqual(['react'])
  })

  it('encuentra recursos por notas', () => {
    const result = searchResources(resources, 'combinaciones')

    expect(resourceIds(result)).toEqual(['paletas'])
  })

  it('ignora las mayúsculas y las minúsculas', () => {
    const result = searchResources(resources, 'REACT')

    expect(resourceIds(result)).toEqual(['react'])
  })

  it('tiene en cuenta los espacios al principio y al final', () => {
    const result = searchResources(resources, '  react  ')

    expect(resourceIds(result)).toEqual(['react'])
  })

  it('devuelve todos los recursos que coinciden manteniendo el orden', () => {
    const result = searchResources(resources, 'de')

    expect(resourceIds(result)).toEqual(['react', 'tailwind', 'paletas'])
  })

  it('devuelve una lista vacía cuando no hay coincidencias', () => {
    const result = searchResources(resources, 'recurso-inexistente')

    expect(result).toEqual([])
  })
})
