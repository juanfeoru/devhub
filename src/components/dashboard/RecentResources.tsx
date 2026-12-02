import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ResourceCard from '../shared/ResourceCard.tsx'
import { useResources } from '../../context/ResourcesContext.tsx'

export default function RecentResources() {
  const { state } = useResources()
  const resources = state.resources

  return (
    <section aria-labelledby="titulo-recientes" className="mt-10">
      <div className="flex items-center justify-between gap-4">
        <h2
          id="titulo-recientes"
          className="text-lg font-semibold text-text-primary"
        >
          Recursos recientes
        </h2>
        <Link
          to="/resources"
          className="inline-flex items-center gap-1.5 rounded text-sm text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Ver todos
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {resources.slice(0, 6).map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
    </section>
  )
}
