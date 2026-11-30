import { Route, Routes } from 'react-router-dom'
import CollectionsPage from '../pages/CollectionsPage.tsx'
import FavoritesPage from '../pages/FavoritesPage.tsx'
import HomePage from '../pages/HomePage.tsx'
import ResourceDetailPage from '../pages/ResourceDetailPage.tsx'
import ResourcesPage from '../pages/ResourcesPage.tsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/resources" element={<ResourcesPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/collections" element={<CollectionsPage />} />
      <Route path="/resources/:id" element={<ResourceDetailPage />} />
    </Routes>
  )
}
