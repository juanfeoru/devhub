import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { demoResources } from '../data/resources'
import { loadResources, saveResources } from './resourceStorage'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('resourceStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('loadResources', () => {
    it('debe devolver los recursos de demostración cuando no hay datos guardados', () => {
      const result = loadResources()

      expect(result.resources).toEqual(demoResources)
      expect(result.storageError).toBe(false)
    })

    it('debe devolver los recursos guardados en localStorage', () => {
      localStorage.setItem('devhub:resources', JSON.stringify(demoResources))

      const result = loadResources()

      expect(result.resources).toEqual(demoResources)
      expect(result.storageError).toBe(false)
    })

    it('debe devolver un array vacío cuando lo que hay guardado está vacío', () => {
      localStorage.setItem('devhub:resources', JSON.stringify([]))

      const result = loadResources()

      expect(result.resources).toEqual([])
      expect(result.storageError).toBe(false)
    })

    it('debe devolver los recursos de demostración y avisar cuando el JSON está corrupto', () => {
      localStorage.setItem('devhub:resources', 'esto-no-es-json')

      const result = loadResources()

      expect(result.resources).toEqual(demoResources)
      expect(result.storageError).toBe(true)
    })

    it('debe devolver los recursos de demostración y avisar cuando el JSON no contiene un array', () => {
      localStorage.setItem(
        'devhub:resources',
        JSON.stringify({ name: 'Recurso incorrecto' }),
      )

      const result = loadResources()

      expect(result.resources).toEqual(demoResources)
      expect(result.storageError).toBe(true)
    })

    it('debe devolver los recursos de demostración y avisar cuando localStorage no está disponible', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('Storage bloqueado')
      })

      const result = loadResources()

      expect(result.resources).toEqual(demoResources)
      expect(result.storageError).toBe(true)
    })
  })

  describe('saveResources', () => {
    it('debe guardar los recursos en localStorage', () => {
      saveResources(demoResources)

      const storedResources = localStorage.getItem('devhub:resources')

      expect(storedResources).not.toBeNull()
      expect(JSON.parse(storedResources!)).toEqual(demoResources)
    })

    it('no debe lanzar un error cuando falla el almacenamiento', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Error de almacenamiento')
      })

      expect(() => saveResources(demoResources)).not.toThrow()
    })
  })
})
