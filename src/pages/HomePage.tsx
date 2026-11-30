import { Plus, Search } from 'lucide-react'
import CategoryGrid from '../components/dashboard/CategoryGrid.tsx'
import RecentResources from '../components/dashboard/RecentResources.tsx'
import StatsGrid from '../components/dashboard/StatsGrid.tsx'

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
            Tu biblioteca de desarrollo.
          </h1>
          <p className="mt-3 text-text-secondary">
            Todo lo que necesitas para crear mejores cosas, en un solo lugar.
          </p>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:bg-surface-hover disabled:text-text-secondary md:w-auto"
        >
          <Plus size={16} aria-hidden="true" />
          Añadir recurso
        </button>
      </header>

      <div className="mt-8">
        <label htmlFor="buscador-inicio" className="sr-only">
          Buscar recursos
        </label>
        <div className="relative">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary"
          />
          <input
            id="buscador-inicio"
            type="search"
            placeholder="Busca recursos, herramientas, componentes..."
            className="w-full rounded-lg border border-border bg-surface py-3 pl-10 pr-4 text-sm text-text-primary transition-colors duration-150 placeholder:text-text-secondary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </div>
      </div>

      <StatsGrid />
      <CategoryGrid />
      <RecentResources />
    </div>
  )
}
