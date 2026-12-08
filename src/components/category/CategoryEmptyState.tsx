import { FolderOpen } from 'lucide-react'
import EmptyState from '../shared/EmptyState.tsx'

type CategoryEmptyStateProps = {
  label: string
}

export default function CategoryEmptyState({ label }: CategoryEmptyStateProps) {
  return (
    <EmptyState
      icon={FolderOpen}
      title={`Sin recursos en “${label}”`}
      description="Todavía no hay recursos de demostración en esta categoría. Aparecerán aquí en cuanto guardes el primero."
      action={{ label: 'Explorar recursos', to: '/resources' }}
    />
  )
}
