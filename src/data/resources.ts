export type Resource = {
  id: string
  name: string
  description: string
  categoryLabel: string
  categoryTo: string
  tags: string[]
  url: string
  savedAt: string
  isFavorite: boolean
  notes: string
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
    url: 'https://react.dev/learn',
    savedAt: '2026-03-12',
    isFavorite: true,
    notes:
      'Retomar el bloque de hooks personalizados. La sección de comparación de efectos queda para el fin de semana.',
  },
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    description:
      'Componentes accesibles y personalizables que copias en tu proyecto.',
    categoryLabel: 'React Components',
    categoryTo: '/categories/react-components',
    tags: ['Componentes', 'UI'],
    url: 'https://ui.shadcn.com',
    savedAt: '2026-03-10',
    isFavorite: true,
    notes:
      'Interesante el patrón de copiar el componente al proyecto en lugar de instalar un paquete. Probarlo con el modal.',
  },
  {
    id: 'bloques-landing-tailwind',
    name: 'Bloques de landing con Tailwind',
    description:
      'Secciones listas para maquetar páginas de marketing rápidamente.',
    categoryLabel: 'Tailwind UI',
    categoryTo: '/categories/tailwind-ui',
    tags: ['Tailwind', 'Layout'],
    url: 'https://tailwindcss.com/plus/ui-blocks',
    savedAt: '2026-03-08',
    isFavorite: false,
    notes:
      'Usar la sección de precios como referencia para el próximo proyecto.',
  },
  {
    id: 'paleta-sunset',
    name: 'Paleta Sunset',
    description: 'Seis colores cálidos y vibrantes para interfaces oscuras.',
    categoryLabel: 'Colores',
    categoryTo: '/categories/colores',
    tags: ['Colores', 'Paleta'],
    url: 'https://coolors.co/palette/f44336-ff9800-ffc107-4caf50-2196f3-3f51b5',
    savedAt: '2026-03-05',
    isFavorite: false,
    notes: 'Los tonos cálidos contrastan bien con el fondo de la app.',
  },
  {
    id: 'lucide-icons',
    name: 'Lucide Icons',
    description: 'Colección de iconos open source con un estilo consistente.',
    categoryLabel: 'Icons & SVG',
    categoryTo: '/categories/icons-svg',
    tags: ['Iconos', 'SVG'],
    url: 'https://lucide.dev',
    savedAt: '2026-03-02',
    isFavorite: true,
    notes:
      'Buscar los iconos por nombre antes de instalar nada: ya está en el proyecto.',
  },
  {
    id: 'vite',
    name: 'Vite',
    description: 'Build tool ultrarrápido para desarrollar proyectos de React.',
    categoryLabel: 'Herramientas',
    categoryTo: '/categories/herramientas',
    tags: ['Herramientas', 'Build'],
    url: 'https://vite.dev',
    savedAt: '2026-02-27',
    isFavorite: false,
    notes: '',
  },
]

export function findResourceById(
  resources: Resource[],
  id: string,
): Resource | undefined {
  return resources.find((resource) => resource.id === id)
}

export function findResourcesByCategory(
  resources: Resource[],
  categoryTo: string,
): Resource[] {
  return resources.filter((resource) => resource.categoryTo === categoryTo)
}

export function findResourcesByIds(
  resources: Resource[],
  ids: string[],
): Resource[] {
  return ids
    .map((id) => resources.find((resource) => resource.id === id))
    .filter((resource): resource is Resource => resource !== undefined)
}
