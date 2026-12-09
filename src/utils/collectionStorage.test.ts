import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { collections } from '../data/collections'
import { loadCollections, saveCollections } from './collectionStorage'

const coleccionesGuardadas = [
  {
    id: 'coleccion-personalizada',
    name: 'Colección personalizada',
    description: 'Guardada en el navegador.',
    resourceIds: ['uno', 'dos', 'tres'],
  },
]

afterEach(() => {
  vi.restoreAllMocks()
})

describe('collectionStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('loadCollections', () => {
    it('debe devolver las colecciones de demostración cuando no hay datos guardados', () => {
      const result = loadCollections()

      expect(result).toEqual(collections)
    })

    it('debe devolver las colecciones guardadas en localStorage', () => {
      localStorage.setItem(
        'devhub:collections',
        JSON.stringify(coleccionesGuardadas),
      )

      const result = loadCollections()

      expect(result).toEqual(coleccionesGuardadas)
    })

    it('debe devolver un array vacío cuando lo que hay guardado está vacío', () => {
      localStorage.setItem('devhub:collections', JSON.stringify([]))

      const result = loadCollections()

      expect(result).toEqual([])
    })

    it('debe devolver las colecciones de demostración cuando el JSON está corrupto', () => {
      localStorage.setItem('devhub:collections', 'esto-no-es-json')

      const result = loadCollections()

      expect(result).toEqual(collections)
    })

    it('debe devolver las colecciones de demostración cuando el JSON no contiene un array', () => {
      localStorage.setItem(
        'devhub:collections',
        JSON.stringify({ name: 'Colección incorrecta' }),
      )

      const result = loadCollections()

      expect(result).toEqual(collections)
    })
  })

  describe('saveCollections', () => {
    it('debe guardar las colecciones en localStorage', () => {
      saveCollections(coleccionesGuardadas)

      const storedCollections = localStorage.getItem('devhub:collections')

      expect(storedCollections).not.toBeNull()
      expect(JSON.parse(storedCollections!)).toEqual(coleccionesGuardadas)
    })

    it('no debe lanzar un error cuando falla el almacenamiento', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Error de almacenamiento')
      })

      expect(() => saveCollections(coleccionesGuardadas)).not.toThrow()
    })
  })
})
