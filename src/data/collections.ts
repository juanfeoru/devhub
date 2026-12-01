export type Collection = {
  id: string
  name: string
  description: string
  resourceCount: number
  resourceIds: string[]
}

/* Cada colección referencia 4 recursos para rellenar la preview 2×2. */
export const collections: Collection[] = [
  {
    id: 'mi-stack-frontend',
    name: 'Mi stack frontend',
    description: 'Herramientas y componentes que uso en el día a día.',
    resourceCount: 12,
    resourceIds: [
      'shadcn-ui',
      'vite',
      'bloques-landing-tailwind',
      'lucide-icons',
    ],
  },
  {
    id: 'inspiracion-proyectos',
    name: 'Inspiración para proyectos',
    description: 'Referencias visuales para cuando necesito ideas.',
    resourceCount: 9,
    resourceIds: [
      'paleta-sunset',
      'bloques-landing-tailwind',
      'lucide-icons',
      'shadcn-ui',
    ],
  },
  {
    id: 'componentes-favoritos',
    name: 'Componentes favoritos',
    description: 'Los componentes que más me han funcionado.',
    resourceCount: 7,
    resourceIds: [
      'shadcn-ui',
      'lucide-icons',
      'bloques-landing-tailwind',
      'paleta-sunset',
    ],
  },
  {
    id: 'aprender-react',
    name: 'Recursos para aprender React',
    description: 'Todo lo que guardo para seguir aprendiendo.',
    resourceCount: 5,
    resourceIds: [
      'curso-react-profesional',
      'shadcn-ui',
      'vite',
      'lucide-icons',
    ],
  },
]
