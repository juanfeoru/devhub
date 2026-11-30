import { useParams } from 'react-router-dom'
import PlaceholderPage from '../components/shared/PlaceholderPage.tsx'

export default function ResourceDetailPage() {
  const { id } = useParams()

  return (
    <PlaceholderPage
      title="Detalle de recurso"
      description={`Pantalla de detalle. El identificador de la ruta es: ${id ?? 'desconocido'}. Los datos serán estáticos.`}
    />
  )
}
