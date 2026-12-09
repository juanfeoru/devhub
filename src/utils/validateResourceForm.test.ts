import { describe, it, expect } from 'vitest'
import { validateResourceForm } from './validateResourceForm'
import type { ResourceFormValues } from '../types/resourceForm'

describe('validateResourceForm', () => {
  it('devuelve un objeto vacío cuando los datos son válidos', () => {
    // Arrange: preparar los datos
    const values: ResourceFormValues = {
      name: 'React Documentation',
      url: 'https://react.dev',
      category: 'courses',
    }

    // Act: ejecutar la función
    const result = validateResourceForm(values)

    // Assert: comprobar el resultado
    expect(result).toEqual({})
  })

  it('devuelve un error en el nombre cuando está vacío', () => {
    // Arrange: preparar los datos
    const values: ResourceFormValues = {
      name: '',
      url: 'https://react.dev',
      category: 'courses',
    }

    // Act: ejecutar la función
    const result = validateResourceForm(values)

    // Assert: comprobar el resultado
    expect(result.name).toBe('Ingresa un nombre para el recurso')
  })

  it('devuelve un error en la categoría cuando está vacía', () => {
    // Arrange: preparar los datos
    const values: ResourceFormValues = {
      name: 'React Documentation',
      url: 'https://react.dev',
      category: '',
    }

    // Act: ejecutar la función
    const result = validateResourceForm(values)

    // Assert: comprobar el resultado
    expect(result.category).toBe('Agrega una categoría para el recurso')
  })

  it('devuelve un error en la URL cuando está vacía', () => {
    // Arrange: preparar los datos
    const values: ResourceFormValues = {
      name: 'React Documentation',
      url: '',
      category: 'courses',
    }

    // Act: ejecutar la función
    const result = validateResourceForm(values)

    // Assert: comprobar el resultado
    expect(result.url).toBe('Ingresa una URL')
  })

  it('devuelve un error en la URL cuando no tiene protocolo', () => {
    // Arrange: preparar los datos
    const values: ResourceFormValues = {
      name: 'React Documentation',
      url: 'react.dev',
      category: 'courses',
    }

    // Act: ejecutar la función
    const result = validateResourceForm(values)

    // Assert: comprobar el resultado
    expect(result.url).toBe('Ingresa una URL válida')
  })

  it('devuelve un error en la URL cuando usa otro protocolo que no sea HTTP o HTTPS', () => {
    // Arrange: preparar los datos
    const values: ResourceFormValues = {
      name: 'React Documentation',
      url: 'ftp://react.dev',
      category: 'courses',
    }

    // Act: ejecutar la función
    const result = validateResourceForm(values)

    // Assert: comprobar el resultado
    expect(result.url).toBe('La URL debe utilizar HTTP o HTTPS')
  })

  it('devuelve errores cuando los tres campos están vacíos', () => {
    // Arrange: preparar los datos
    const values: ResourceFormValues = {
      name: '',
      url: '',
      category: '',
    }

    // Act: ejecutar la función
    const result = validateResourceForm(values)

    // Assert: comprobar todos los errores
    expect(result).toEqual({
      name: 'Ingresa un nombre para el recurso',
      url: 'Ingresa una URL',
      category: 'Agrega una categoría para el recurso',
    })
  })
})
