import { demoResources, type Resource } from '../data/resources'

const STORAGE_KEY = 'devhub:resources'

export function loadResources(): Resource[] {
  try {
    const storedResources = localStorage.getItem(STORAGE_KEY)

    if (storedResources === null) return demoResources

    const parsedResources: unknown = JSON.parse(storedResources)

    if (!Array.isArray(parsedResources)) return demoResources

    return parsedResources as Resource[]
  } catch {
    return demoResources
  }
}

export function saveResources(resources: Resource[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resources))
  } catch (error) {
    console.error('Error al guardar los recursos:', error)
  }
}
