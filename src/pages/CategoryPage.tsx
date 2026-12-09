import { useParams } from 'react-router-dom'
import CategoryEmptyState from '../components/category/CategoryEmptyState.tsx'
import ResourceCard from '../components/shared/ResourceCard.tsx'
import NotFoundState from '../components/shared/NotFoundState.tsx'
import { categories } from '../data/categories.ts'
import { findResourcesByCategory } from '../data/resources.ts'
import { useResources } from '../context/ResourcesContext.tsx'

export default function CategoryPage() {
  const { state } = useResources()
  const { slug } = useParams()
  const category = slug
    ? categories.find((item) => item.to === `/categories/${slug}`)
    : undefined

  if (!category) {
    return (
      <NotFoundState
        title="Categoría no encontrada"
        description="La categoría que buscas no existe o fue eliminada."
        to="/"
        linkLabel="Volver al inicio"
      />
    )
  }

  const resources = findResourcesByCategory(state.resources, category.to)
  const Icon = category.icon

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <header className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
        >
          <Icon size={22} />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
            {category.label}
          </h1>
          <p className="mt-2 text-text-secondary">{category.description}</p>
        </div>
      </header>

      {resources.length === 0 ? (
        <CategoryEmptyState label={category.label} />
      ) : (
        <>
          <p className="mt-6 font-mono text-xs text-text-secondary">
            Mostrando {resources.length} recursos
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
