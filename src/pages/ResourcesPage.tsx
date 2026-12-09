import { useEffect, useMemo, useRef, useState } from 'react'
import FilterChips from '../components/resources/FilterChips.tsx'
import ResourceToolbar, {
  type ViewMode,
} from '../components/resources/ResourceToolbar.tsx'
import ResourceCard from '../components/shared/ResourceCard.tsx'
import ResourceListItem from '../components/shared/ResourceListItem.tsx'
import { categories } from '../data/categories.ts'
import { useResources } from '../context/ResourcesContext.tsx'
import { searchResources } from '../utils/searchResources.ts'
import { filterByCategory, filterByTag } from '../utils/filterResources.ts'
import { sortResources } from '../utils/sortResources.ts'
import NoResultsState from '../components/resources/NoResultsState.tsx'

export default function ResourcesPage() {
  const [view, setView] = useState<ViewMode>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('todas')
  const [selectedTag, setSelectedTag] = useState('todas')
  const [sortSelect, setSortSelect] = useState('recentes')
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  const { state } = useResources()
  const resources = state.resources
  const categoryFilteredResources = filterByCategory(
    resources,
    selectedCategory,
  )

  const tagFilteredResources = filterByTag(
    categoryFilteredResources,
    selectedTag,
  )

  const sortFilteredResources = sortResources(tagFilteredResources, sortSelect)

  const filteredResources = useMemo(
    () => searchResources(sortFilteredResources, searchQuery),
    [sortFilteredResources, searchQuery],
  )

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

  const tagChips = [
    { id: 'todas', label: 'Todas' },
    ...uniqueTags.map((tag) => ({ id: tag, label: tag })),
  ]

  function clearFilters() {
    setSearchQuery('')
    setSelectedCategory('todas')
    setSelectedTag('todas')
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <header className="max-w-2xl">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-semibold text-text-primary outline-none md:text-3xl"
        >
          Todos los recursos
        </h1>
        <p className="mt-3 text-text-secondary">
          Consulta de un vistazo todos los recursos guardados en tu biblioteca.
        </p>
      </header>

      <ResourceToolbar
        view={view}
        onViewChange={setView}
        value={searchQuery}
        onChange={setSearchQuery}
        sortValue={sortSelect}
        onSortChange={setSortSelect}
      />

      <FilterChips
        label="Categoría"
        chips={categoryChips}
        selectedId={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <FilterChips
        label="Etiquetas"
        chips={tagChips}
        selectedId={selectedTag}
        onSelect={setSelectedTag}
      />

      <p
        aria-live="polite"
        aria-atomic="true"
        className="mt-6 font-mono text-xs text-text-secondary"
      >
        Mostrando {filteredResources.length} de {resources.length} recursos
      </p>

      {filteredResources.length === 0 ? (
        <NoResultsState onClearFilters={clearFilters} />
      ) : view === 'grid' ? (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {filteredResources.map((resource) => (
            <ResourceListItem key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  )
}
