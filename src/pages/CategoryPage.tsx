import { useParams } from 'react-router-dom'
import { libraryItems } from '../components/layout/navigation.ts'
import PlaceholderPage from '../components/shared/PlaceholderPage.tsx'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = libraryItems.find(
    (item) => item.to === `/categories/${slug}`,
  )
  const label = category?.label ?? 'Categoría'

  return (
    <PlaceholderPage
      title={label}
      description={`Pantalla de la categoría “${label}”. Su contenido y sus recursos se diseñarán en una fase posterior.`}
    />
  )
}
