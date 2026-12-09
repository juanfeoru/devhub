import { collections, type Collection } from '../data/collections'

const STORAGE_KEY = 'devhub:collections'

export function loadCollections(): Collection[] {
  try {
    const storedCollections = localStorage.getItem(STORAGE_KEY)

    if (storedCollections === null) return collections

    const parsedCollections: unknown = JSON.parse(storedCollections)

    if (!Array.isArray(parsedCollections)) return collections

    return parsedCollections as Collection[]
  } catch {
    return collections
  }
}

export function saveCollections(collectionsToSave: Collection[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collectionsToSave))
  } catch (error) {
    console.error('Error al guardar las colecciones:', error)
  }
}
