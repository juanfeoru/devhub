import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.tsx'
import CollectionsPage from '../pages/CollectionsPage.tsx'
import FavoritesPage from '../pages/FavoritesPage.tsx'
import HomePage from '../pages/HomePage.tsx'
import CategoryPage from '../pages/CategoryPage.tsx'
import ResourceDetailPage from '../pages/ResourceDetailPage.tsx'
import ResourcesPage from '../pages/ResourcesPage.tsx'
import CollectionDetailPage from '../pages/CollectionDetailPage.tsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/collections/:id" element={<CollectionDetailPage />} />
        <Route path="/categories/:slug" element={<CategoryPage />} />
        <Route path="/resources/:id" element={<ResourceDetailPage />} />
      </Route>
    </Routes>
  )
}
