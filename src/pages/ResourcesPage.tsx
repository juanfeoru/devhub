import { useState } from 'react'
import FilterChips from '../components/resources/FilterChips.tsx'
import ResourceToolbar, {
  type ViewMode,
} from '../components/resources/ResourceToolbar.tsx'
import ResourceCard from '../components/shared/ResourceCard.tsx'
import ResourceListItem from '../components/shared/ResourceListItem.tsx'
import { categories } from '../data/categories.ts'
import { useResources } from '../context/ResourcesContext.tsx'

export default function ResourcesPage() {
  const [view, setView] = useState<ViewMode>('grid')

  const { state } = useResources()
  const resources = state.resources

  const categoryChips = [
    { id: 'todas', label: 'Todas' },
    ...categories.map((category) => ({
      id: category.to,
      label: category.label,
    })),
  ]

  const uniqueTags = [
    ...new Set(resources.flatMap((resource) => resource.tags)),
  ]

  const tagChips = uniqueTags.map((tag) => ({ id: tag, label: tag }))

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <header className="max-w-2xl">
        <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
          Todos los recursos
        </h1>
        <p className="mt-3 text-text-secondary">
          Consulta de un vistazo todos los recursos guardados en tu biblioteca.
        </p>
      </header>

      <ResourceToolbar view={view} onViewChange={setView} />

      <FilterChips label="Categoría" chips={categoryChips} selectedId="todas" />
      <FilterChips label="Etiquetas" chips={tagChips} />

      <p className="mt-6 font-mono text-xs text-text-secondary">
        Mostrando {resources.length} de {resources.length} recursos
      </p>

      {view === 'grid' ? (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {resources.map((resource) => (
            <ResourceListItem key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  )
}
