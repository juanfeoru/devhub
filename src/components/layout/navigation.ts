import type { LucideIcon } from 'lucide-react'
import {
  Atom,
  Folder,
  GraduationCap,
  Home,
  Library,
  Palette,
  Shapes,
  Sparkles,
  Star,
  Wind,
  Wrench,
} from 'lucide-react'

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

export const libraryItems: NavigationItem[] = [
  { label: 'Cursos', to: '/categories/cursos', icon: GraduationCap },
  { label: 'React Components', to: '/categories/react-components', icon: Atom },
  { label: 'Tailwind UI', to: '/categories/tailwind-ui', icon: Wind },
  { label: 'Colores', to: '/categories/colores', icon: Palette },
  { label: 'Icons & SVG', to: '/categories/icons-svg', icon: Shapes },
  { label: 'Herramientas', to: '/categories/herramientas', icon: Wrench },
  { label: 'Inspiración', to: '/categories/inspiracion', icon: Sparkles },
]

const collectionItems: NavigationItem[] = [
  { label: 'Mis colecciones', to: '/collections', icon: Folder },
]

export const navigationSections: NavigationSection[] = [
  { id: 'workspace', label: 'Espacio de trabajo', items: workspaceItems },
  { id: 'library', label: 'Biblioteca', items: libraryItems },
  { id: 'collections', label: 'Colecciones', items: collectionItems },
]
