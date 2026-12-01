import { describe, expect, it } from 'vitest'
import { resourcesReducer, type ResourcesAction } from './resourcesReducer'

const recurso1 = {
  id: '1',
  name: 'Curso de React',
  description: 'Aprende React desde cero',
  categoryLabel: 'React',
  categoryTo: 'react',
  tags: ['React', 'JavaScript'],
  url: 'https://react.dev',
  savedAt: '2026-11-30',
  isFavorite: false,
  notes: '',
}

const recurso2 = {
  ...recurso1,
  id: '2',
  name: 'Curso de TypeScript',
}

describe('resourcesReducer', () => {
  it('añade un recurso al final de la lista', () => {
    const estadoInicial = { resources: [] }

    const resultado = resourcesReducer(estadoInicial, {
      type: 'resource/add',
      payload: recurso1,
    })

    expect(resultado.resources).toEqual([recurso1])
  })

  it('elimina un recurso de la lista', () => {
    const estadoInicial = {
      resources: [recurso1, recurso2],
    }

    const resultado = resourcesReducer(estadoInicial, {
      type: 'resource/delete',
      payload: { id: '1' },
    })

    expect(resultado.resources).toEqual([recurso2])
  })

  it('actualiza un recurso de la lista', () => {
    const estadoInicial = {
      resources: [recurso1],
    }

    const resultado = resourcesReducer(estadoInicial, {
      type: 'resource/update',
      payload: {
        id: '1',
        name: 'Curso avanzado de React',
      },
    })

    expect(resultado.resources[0]?.name).toBe('Curso avanzado de React')
  })

  it('marca un recurso como favorito', () => {
    const estadoInicial = {
      resources: [recurso1],
    }

    const resultado = resourcesReducer(estadoInicial, {
      type: 'resource/toggleFavorite',
      payload: { id: '1' },
    })

    expect(resultado.resources[0]?.isFavorite).toBe(true)
  })

  it('devuelve el estado original cuando recibe una acción desconocida', () => {
    const estadoInicial = {
      resources: [],
    }

    const accionDesconocida = {
      type: 'resource/unknown',
    } as unknown as ResourcesAction

    const resultado = resourcesReducer(estadoInicial, accionDesconocida)

    expect(resultado).toBe(estadoInicial)
  })
})
