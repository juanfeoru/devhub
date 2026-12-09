import { demoResources, type Resource } from '../data/resources'

const STORAGE_KEY = 'devhub:resources'

export type LoadResourcesResult = {
  resources: Resource[]
  storageError: boolean
}

export function loadResources(): LoadResourcesResult {
  try {
    const storedResources = localStorage.getItem(STORAGE_KEY)

    if (storedResources === null) {
      return { resources: demoResources, storageError: false }
    }

    const parsedResources: unknown = JSON.parse(storedResources)

    if (!Array.isArray(parsedResources)) {
      return { resources: demoResources, storageError: true }
    }

    return { resources: parsedResources as Resource[], storageError: false }
  } catch {
    return { resources: demoResources, storageError: true }
  }
}

export function saveResources(resources: Resource[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resources))
  } catch (error) {
    console.error('Error al guardar los recursos:', error)
  }
}
