import type { LucideIcon } from 'lucide-react'
import { Folder, Home, Library, Star } from 'lucide-react'
import { categories } from '../../data/categories.ts'

export type NavigationItem = {
  label: string
  to: string
  icon: LucideIcon
}

export type NavigationSection = {
  id: string
  label: string
  items: NavigationItem[]
}

const workspaceItems: NavigationItem[] = [
  { label: 'Inicio', to: '/', icon: Home },
  { label: 'Todos los recursos', to: '/resources', icon: Library },
  { label: 'Favoritos', to: '/favorites', icon: Star },
]

const libraryItems: NavigationItem[] = categories.map(
  ({ label, to, icon }) => ({ label, to, icon }),
)

const collectionItems: NavigationItem[] = [
  { label: 'Mis colecciones', to: '/collections', icon: Folder },
]

export const navigationSections: NavigationSection[] = [
  { id: 'workspace', label: 'Espacio de trabajo', items: workspaceItems },
  { id: 'library', label: 'Biblioteca', items: libraryItems },
  { id: 'collections', label: 'Colecciones', items: collectionItems },
]
