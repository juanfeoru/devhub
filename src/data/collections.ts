export type Collection = {
  id: string
  name: string
  description: string
  resourceIds: string[]
}

/* Cada colección referencia 4 recursos para rellenar la preview 2×2. */
export const collections: Collection[] = [
  {
    id: 'mi-stack-frontend',
    name: 'Mi stack frontend',
    description: 'Herramientas y componentes que uso en el día a día.',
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
    resourceIds: [
      'curso-react-profesional',
      'shadcn-ui',
      'vite',
      'lucide-icons',
    ],
  },
]
