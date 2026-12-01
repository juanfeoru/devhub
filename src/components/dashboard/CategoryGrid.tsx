import { Link } from 'react-router-dom'
import { categories } from '../../data/categories.ts'

export default function CategoryGrid() {
  return (
    <section aria-labelledby="titulo-categorias" className="mt-10">
      <h2
        id="titulo-categorias"
        className="text-lg font-semibold text-text-primary"
      >
        Categorías
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.to}
            to={category.to}
            className="group flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition-colors duration-150 hover:border-primary/40 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
            >
              <category.icon size={16} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-text-primary">
                {category.label}
              </span>
              <span className="block font-mono text-[11px] text-text-secondary">
                {category.resourceCount}{' '}
                {category.resourceCount === 1 ? 'recurso' : 'recursos'}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
