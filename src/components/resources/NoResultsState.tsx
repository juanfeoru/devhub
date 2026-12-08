import { SearchX } from 'lucide-react'

type NoResultsStateProps = {
  onClearFilters: () => void
}

export default function NoResultsState({
  onClearFilters,
}: NoResultsStateProps) {
  return (
    <div className="mt-8 rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center">
      <span
        aria-hidden="true"
        className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary"
      >
        <SearchX size={24} />
      </span>
      <h2 className="mt-5 text-lg font-semibold text-text-primary">
        No se encontraron recursos
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
        Prueba con otra búsqueda o ajusta los filtros para encontrar lo que
        buscas.
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Limpiar filtros
      </button>
    </div>
  )
}
