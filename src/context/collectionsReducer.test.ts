import { describe, expect, it } from 'vitest'
import {
  collectionsReducer,
  type CollectionsAction,
} from './collectionsReducer'

const coleccion1 = {
  id: 'mi-stack-frontend',
  name: 'Mi stack frontend',
  description: 'Herramientas y componentes que uso en el día a día.',
  resourceIds: ['shadcn-ui', 'vite'],
}

const coleccion2 = {
  ...coleccion1,
  id: 'aprender-react',
  name: 'Recursos para aprender React',
  resourceIds: ['curso-react-profesional'],
}

describe('collectionsReducer', () => {
  it('añade una colección al final de la lista', () => {
    const estadoInicial = { collections: [] }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/add',
      payload: coleccion1,
    })

    expect(resultado.collections).toEqual([coleccion1])
  })

  it('actualiza una colección de la lista', () => {
    const estadoInicial = {
      collections: [coleccion1, coleccion2],
    }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/update',
      payload: {
        id: 'mi-stack-frontend',
        name: 'Mi stack actualizado',
      },
    })

    expect(resultado.collections[0]?.name).toBe('Mi stack actualizado')
    expect(resultado.collections[1]?.name).toBe('Recursos para aprender React')
  })

  it('no toca las propiedades que no se incluyen en el payload de update', () => {
    const estadoInicial = {
      collections: [coleccion1],
    }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/update',
      payload: {
        id: 'mi-stack-frontend',
        description: 'Nueva descripción',
      },
    })

    expect(resultado.collections[0]?.description).toBe('Nueva descripción')
    expect(resultado.collections[0]?.resourceIds).toEqual(
      coleccion1.resourceIds,
    )
  })

  it('elimina una colección de la lista', () => {
    const estadoInicial = {
      collections: [coleccion1, coleccion2],
    }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/delete',
      payload: { id: 'mi-stack-frontend' },
    })

    expect(resultado.collections).toEqual([coleccion2])
  })

  it('añade un recurso a una colección', () => {
    const estadoInicial = {
      collections: [coleccion1],
    }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/addResource',
      payload: { id: 'mi-stack-frontend', resourceId: 'lucide-icons' },
    })

    expect(resultado.collections[0]?.resourceIds).toEqual([
      'shadcn-ui',
      'vite',
      'lucide-icons',
    ])
  })

  it('no duplica un recurso que ya está en la colección', () => {
    const estadoInicial = {
      collections: [coleccion1],
    }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/addResource',
      payload: { id: 'mi-stack-frontend', resourceId: 'shadcn-ui' },
    })

    expect(resultado.collections[0]?.resourceIds).toEqual(['shadcn-ui', 'vite'])
  })

  it('elimina un recurso de una colección', () => {
    const estadoInicial = {
      collections: [coleccion1],
    }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/removeResource',
      payload: { id: 'mi-stack-frontend', resourceId: 'vite' },
    })

    expect(resultado.collections[0]?.resourceIds).toEqual(['shadcn-ui'])
  })

  it('no modifica otras colecciones al cambiar los recursos de una', () => {
    const estadoInicial = {
      collections: [coleccion1, coleccion2],
    }

    const resultado = collectionsReducer(estadoInicial, {
      type: 'collection/removeResource',
      payload: { id: 'mi-stack-frontend', resourceId: 'vite' },
    })

    expect(resultado.collections[1]).toEqual(coleccion2)
  })

  it('devuelve el estado original cuando recibe una acción desconocida', () => {
    const estadoInicial = {
      collections: [coleccion1],
    }

    const accionDesconocida = {
      type: 'collection/unknown',
    } as unknown as CollectionsAction

    const resultado = collectionsReducer(estadoInicial, accionDesconocida)

    expect(resultado).toBe(estadoInicial)
  })
})
