import type { Resource } from '../data/resources'

export function sortResources(
  resources: Resource[],
  sortOption: string,
): Resource[] {
  return [...resources].sort((a, b) => {
    switch (sortOption) {
      case 'recentes':
        return new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()

      case 'antiguos':
        return new Date(a.savedAt).getTime() - new Date(b.savedAt).getTime()

      case 'nombre-asc':
        return a.name.localeCompare(b.name)

      case 'nombre-desc':
        return b.name.localeCompare(a.name)

      default:
        return 0
    }
  })
}
