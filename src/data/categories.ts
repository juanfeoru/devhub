import type { LucideIcon } from 'lucide-react'
import {
  Atom,
  GraduationCap,
  Palette,
  Shapes,
  Sparkles,
  Wind,
  Wrench,
} from 'lucide-react'

export type Category = {
  label: string
  to: string
  icon: LucideIcon
  resourceCount: number
}

export const categories: Category[] = [
  {
    label: 'Cursos',
    to: '/categories/cursos',
    icon: GraduationCap,
    resourceCount: 22,
  },
  {
    label: 'React Components',
    to: '/categories/react-components',
    icon: Atom,
    resourceCount: 31,
  },
  {
    label: 'Tailwind UI',
    to: '/categories/tailwind-ui',
    icon: Wind,
    resourceCount: 16,
  },
  {
    label: 'Colores',
    to: '/categories/colores',
    icon: Palette,
    resourceCount: 11,
  },
  {
    label: 'Icons & SVG',
    to: '/categories/icons-svg',
    icon: Shapes,
    resourceCount: 28,
  },
  {
    label: 'Herramientas',
    to: '/categories/herramientas',
    icon: Wrench,
    resourceCount: 12,
  },
  {
    label: 'Inspiración',
    to: '/categories/inspiracion',
    icon: Sparkles,
    resourceCount: 8,
  },
]

export const totalResourceCount = categories.reduce(
  (total, category) => total + category.resourceCount,
  0,
)
