import type { LucideIcon } from 'lucide-react'
import { LayoutGrid, Library, Star } from 'lucide-react'
import { categories } from '../../data/categories.ts'
import { useResources } from '../../context/ResourcesContext.tsx'

type Stat = {
  id: string
  label: string
  value: number
  icon: LucideIcon
}

export default function StatsGrid() {
  const { state } = useResources()
  const resources = state.resources

  const totalResources = resources.length
  const totalFavorites = resources.filter(
    (resource) => resource.isFavorite,
  ).length

  const stats: Stat[] = [
    {
      id: 'recursos',
      label: 'Total de recursos',
      value: totalResources,
      icon: Library,
    },
    { id: 'favoritos', label: 'Favoritos', value: totalFavorites, icon: Star },
    {
      id: 'categorias',
      label: 'Categorías',
      value: categories.length,
      icon: LayoutGrid,
    },
  ]

  return (
    <section aria-label="Estadísticas" className="mt-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="flex items-center gap-4 rounded-lg border border-border bg-surface p-4"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
            >
              <stat.icon size={18} />
            </span>
            <div>
              <p className="text-2xl font-semibold text-text-primary">
                {stat.value}
              </p>
              <p className="text-sm text-text-secondary">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
