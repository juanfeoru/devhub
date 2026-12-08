import { SearchX } from 'lucide-react'
import EmptyState from '../shared/EmptyState.tsx'

type NoResultsStateProps = {
  onClearFilters: () => void
}

export default function NoResultsState({
  onClearFilters,
}: NoResultsStateProps) {
  return (
    <EmptyState
      icon={SearchX}
      title="No se encontraron recursos"
      description="Prueba con otra búsqueda o ajusta los filtros para encontrar lo que buscas."
      action={{ label: 'Limpiar filtros', onClick: onClearFilters }}
    />
  )
}
