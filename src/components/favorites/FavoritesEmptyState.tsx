import { Star } from 'lucide-react'
import EmptyState from '../shared/EmptyState.tsx'

export default function FavoritesEmptyState() {
  return (
    <EmptyState
      icon={Star}
      iconClassName="fill-current"
      title="Aún no tienes favoritos"
      description="Marca los recursos que más te gusten y aparecerán aquí para encontrarlos rápidamente."
      action={{ label: 'Explorar recursos', to: '/resources' }}
    />
  )
}
