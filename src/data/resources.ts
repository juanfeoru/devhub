export type Resource = {
  id: string
  name: string
  description: string
  categoryLabel: string
  categoryTo: string
  tags: string[]
  savedAt: string
  isFavorite: boolean
}

export const demoResources: Resource[] = [
  {
    id: 'curso-react-profesional',
    name: 'Curso profesional de React',
    description:
      'Hooks, patrones y buenas prácticas para aplicaciones modernas.',
    categoryLabel: 'Cursos',
    categoryTo: '/categories/cursos',
    tags: ['React', 'Curso'],
    savedAt: '2026-03-12',
    isFavorite: true,
  },
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    description:
      'Componentes accesibles y personalizables que copias en tu proyecto.',
    categoryLabel: 'React Components',
    categoryTo: '/categories/react-components',
    tags: ['Componentes', 'UI'],
    savedAt: '2026-03-10',
    isFavorite: true,
  },
  {
    id: 'bloques-landing-tailwind',
    name: 'Bloques de landing con Tailwind',
    description:
      'Secciones listas para maquetar páginas de marketing rápidamente.',
    categoryLabel: 'Tailwind UI',
    categoryTo: '/categories/tailwind-ui',
    tags: ['Tailwind', 'Layout'],
    savedAt: '2026-03-08',
    isFavorite: false,
  },
  {
    id: 'paleta-sunset',
    name: 'Paleta Sunset',
    description: 'Seis colores cálidos y vibrantes para interfaces oscuras.',
    categoryLabel: 'Colores',
    categoryTo: '/categories/colores',
    tags: ['Colores', 'Paleta'],
    savedAt: '2026-03-05',
    isFavorite: false,
  },
  {
    id: 'lucide-icons',
    name: 'Lucide Icons',
    description: 'Colección de iconos open source con un estilo consistente.',
    categoryLabel: 'Icons & SVG',
    categoryTo: '/categories/icons-svg',
    tags: ['Iconos', 'SVG'],
    savedAt: '2026-03-02',
    isFavorite: true,
  },
  {
    id: 'vite',
    name: 'Vite',
    description: 'Build tool ultrarrápido para desarrollar proyectos de React.',
    categoryLabel: 'Herramientas',
    categoryTo: '/categories/herramientas',
    tags: ['Herramientas', 'Build'],
    savedAt: '2026-02-27',
    isFavorite: false,
  },
]

export function findResourcesByIds(ids: string[]): Resource[] {
  return ids
    .map((id) => demoResources.find((resource) => resource.id === id))
    .filter((resource): resource is Resource => resource !== undefined)
}
