import type { Resource } from '../data/resources'

export function filterByCategory(
  resources: Resource[],
  categoryTo: string,
): Resource[] {
  if (categoryTo === 'todas') return resources

  return resources.filter((resource) => resource.categoryTo === categoryTo)
}

export function filterByTag(resources: Resource[], tag: string): Resource[] {
  if (tag === 'todas') return resources

  return resources.filter((resource) => resource.tags.some((t) => t === tag))
}
