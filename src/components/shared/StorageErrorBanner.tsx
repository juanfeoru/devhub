import { TriangleAlert } from 'lucide-react'

export default function StorageErrorBanner() {
  return (
    <div
      role="alert"
      className="border-b border-warning/40 bg-warning/10 px-4 py-3 sm:px-6"
    >
      <div className="flex items-start gap-2.5">
        <TriangleAlert
          size={16}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-warning"
        />
        <p className="text-sm leading-relaxed text-text-primary">
          <strong className="font-medium">
            No se pudieron cargar tus datos guardados.
          </strong>{' '}
          Estás viendo los recursos de demostración y los cambios no se
          guardarán.
        </p>
      </div>
    </div>
  )
}
