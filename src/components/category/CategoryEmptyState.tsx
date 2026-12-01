import { FolderOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

type CategoryEmptyStateProps = {
  label: string
}

export default function CategoryEmptyState({ label }: CategoryEmptyStateProps) {
  return (
    <div className="mt-8 rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center">
      <span
        aria-hidden="true"
        className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary"
      >
        <FolderOpen size={24} />
      </span>
      <h2 className="mt-5 text-lg font-semibold text-text-primary">
        Sin recursos en “{label}”
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
        Todavía no hay recursos de demostración en esta categoría. Aparecerán
        aquí en cuanto guardes el primero.
      </p>
      <Link
        to="/resources"
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Explorar recursos
      </Link>
    </div>
  )
}
