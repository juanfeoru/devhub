import type { Resource } from '../data/resources'

export function searchResources(
  resources: Resource[],
  query: string,
): Resource[] {
  const normalizedQuery = query.trim().toLowerCase()

  if (normalizedQuery === '') return resources

  return resources.filter((resource) => {
    return (
      resource.name.toLowerCase().includes(normalizedQuery) ||
      resource.description.toLowerCase().includes(normalizedQuery) ||
      resource.tags.some((tag) =>
        tag.toLowerCase().includes(normalizedQuery),
      ) ||
      resource.url.toLowerCase().includes(normalizedQuery) ||
      resource.notes.toLowerCase().includes(normalizedQuery)
    )
  })
}
