import { categories } from '../data/categories'
import type { Resource } from '../data/resources'
import type { ResourceFormValues } from '../types/resourceForm'

export function createResourceFromForm(values: ResourceFormValues): Resource {
  const category = categories.find((item) => item.to === values.category)

  const categoryLabel = category?.label ?? values.category

  const resource: Resource = {
    id: crypto.randomUUID(),
    name: values.name.trim(),
    description: values.description ?? '',
    categoryLabel,
    categoryTo: values.category,
    tags: values.tags ?? [],
    url: values.url.trim(),
    savedAt: new Date().toISOString().slice(0, 10),
    isFavorite: false,
    notes: values.notes ?? '',
  }

  return resource
}
