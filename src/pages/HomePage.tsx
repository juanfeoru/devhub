import { useState } from 'react'
import { Plus } from 'lucide-react'
import CategoryGrid from '../components/dashboard/CategoryGrid.tsx'
import RecentResources from '../components/dashboard/RecentResources.tsx'
import StatsGrid from '../components/dashboard/StatsGrid.tsx'
import ResourceFormModal from '../components/resources/ResourceFormModal.tsx'
import SearchField from '../components/shared/SearchField.tsx'

export default function HomePage() {
  const [isAddResourceOpen, setIsAddResourceOpen] = useState(false)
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
          onClick={() => setIsAddResourceOpen(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:w-auto"
        >
          <Plus size={16} aria-hidden="true" />
          Añadir recurso
        </button>
      </header>

      <SearchField
        label="Buscar recursos"
        placeholder="Busca recursos, herramientas, componentes..."
        className="mt-8"
      />

      <StatsGrid />
      <CategoryGrid />
      <RecentResources />

      {isAddResourceOpen && (
        <ResourceFormModal
          mode="add"
          onClose={() => setIsAddResourceOpen(false)}
        />
      )}
    </div>
  )
}
