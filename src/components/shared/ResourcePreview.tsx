import { Bell, Camera, Heart, Zap } from 'lucide-react'

type ResourcePreviewProps = {
  categoryTo: string
  name: string
  className?: string
}

function getCategoryPreview(categoryTo: string, name: string) {
  switch (categoryTo) {
    case '/categories/cursos':
      return (
        <div className="flex h-full w-full flex-col justify-between rounded-md bg-linear-to-br from-primary/25 via-primary/5 to-transparent p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
            Curso en línea
          </p>
          <div>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface-hover">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-text-secondary">
              62% completado
            </p>
          </div>
        </div>
      )

    case '/categories/react-components':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-3">
          <div className="flex items-center gap-2">
            <span className="h-7 w-24 shrink-0 rounded-md bg-primary" />
            <span className="h-7 flex-1 rounded-md border border-border bg-surface" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 shrink-0 rounded-sm border border-border" />
            <span className="h-2.5 w-28 rounded-full bg-surface-hover" />
          </div>
        </div>
      )

    case '/categories/tailwind-ui':
      return (
        <div className="flex h-full w-full flex-col gap-2 rounded-md border border-border bg-surface p-2">
          <div className="h-3 shrink-0 rounded-sm bg-surface-hover" />
          <div className="flex min-h-0 flex-1 gap-2">
            <div className="w-1/4 rounded-sm bg-surface-hover" />
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="rounded-sm bg-surface-hover" />
              <div className="rounded-sm bg-surface-hover" />
              <div className="rounded-sm bg-surface-hover" />
              <div className="rounded-sm bg-surface-hover" />
            </div>
          </div>
        </div>
      )

    case '/categories/colores':
      return (
        <div className="flex h-full w-full gap-1.5">
          {[
            '#FF6B6B',
            '#FFA45B',
            '#FFD166',
            '#06D6A0',
            '#4CC9F0',
            '#4361EE',
          ].map((color) => (
            <span
              key={color}
              className="h-full flex-1 rounded-md"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )

    case '/categories/icons-svg':
      return (
        <div className="grid h-full w-full grid-cols-4 place-items-center">
          <Heart size={18} className="text-text-secondary" />
          <Zap size={18} className="text-text-secondary" />
          <Bell size={18} className="text-text-secondary" />
          <Camera size={18} className="text-text-secondary" />
        </div>
      )

    case '/categories/herramientas':
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 font-mono text-lg font-semibold text-primary">
            {name.charAt(0).toUpperCase()}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
            Herramienta
          </span>
        </div>
      )

    default:
      return (
        <div className="flex h-full w-full items-center justify-center rounded-md border border-dashed border-border p-4">
          <span className="truncate font-mono text-xs text-text-secondary">
            {name}
          </span>
        </div>
      )
  }
}

export default function ResourcePreview({
  categoryTo,
  name,
  className = '',
}: ResourcePreviewProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex aspect-16/10 shrink-0 items-center justify-center overflow-hidden bg-background ${className}`}
    >
      {getCategoryPreview(categoryTo, name)}
    </div>
  )
}
