import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import CategoryEmptyState from '../components/category/CategoryEmptyState.tsx'
import ResourceCard from '../components/shared/ResourceCard.tsx'
import { categories } from '../data/categories.ts'
import { findResourcesByCategory } from '../data/resources.ts'
import { useResources } from '../context/ResourcesContext.tsx'

function CategoryNotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
        Categoría no encontrada
      </h1>
      <p className="mt-3 text-text-secondary">
        La categoría que buscas no existe o fue eliminada.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Volver al inicio
      </Link>
    </div>
  )
}

export default function CategoryPage() {
  const { state } = useResources()
  const { slug } = useParams()
  const category = slug
    ? categories.find((item) => item.to === `/categories/${slug}`)
    : undefined

  if (!category) {
    return <CategoryNotFound />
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
