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
  description: string
  icon: LucideIcon
  resourceCount: number
}

export const categories: Category[] = [
  {
    label: 'Cursos',
    to: '/categories/cursos',
    description: 'Cursos, guías y tutoriales para aprender a tu ritmo.',
    icon: GraduationCap,
    resourceCount: 22,
  },
  {
    label: 'React Components',
    to: '/categories/react-components',
    description:
      'Componentes y librerías listos para integrar en tus proyectos.',
    icon: Atom,
    resourceCount: 31,
  },
  {
    label: 'Tailwind UI',
    to: '/categories/tailwind-ui',
    description:
      'Bloques y plantillas de interfaz construidos con Tailwind CSS.',
    icon: Wind,
    resourceCount: 16,
  },
  {
    label: 'Colores',
    to: '/categories/colores',
    description: 'Paletas y referencias cromáticas para tus interfaces.',
    icon: Palette,
    resourceCount: 11,
  },
  {
    label: 'Icons & SVG',
    to: '/categories/icons-svg',
    description: 'Iconos y recursos vectoriales para dar vida a la interfaz.',
    icon: Shapes,
    resourceCount: 28,
  },
  {
    label: 'Herramientas',
    to: '/categories/herramientas',
    description:
      'Utilidades y servicios que facilitan el día a día del desarrollo.',
    icon: Wrench,
    resourceCount: 12,
  },
  {
    label: 'Inspiración',
    to: '/categories/inspiracion',
    description: 'Referencias de diseño y proyectos que despiertan ideas.',
    icon: Sparkles,
    resourceCount: 8,
  },
]

export const totalResourceCount = categories.reduce(
  (total, category) => total + category.resourceCount,
  0,
)
