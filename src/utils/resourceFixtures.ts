import type { Resource } from '../data/resources'

export function makeResource(overrides: Partial<Resource> = {}): Resource {
  return {
    id: 'recurso',
    name: 'Recurso de ejemplo',
    description: 'Descripción de ejemplo',
    categoryLabel: 'Cursos',
    categoryTo: 'cursos',
    tags: ['ejemplo'],
    url: 'https://ejemplo.com/recurso',
    savedAt: '2026-01-01',
    isFavorite: false,
    notes: 'Notas de ejemplo',
    ...overrides,
  }
}

export function resourceIds(resources: Resource[]): string[] {
  return resources.map((resource) => resource.id)
}
