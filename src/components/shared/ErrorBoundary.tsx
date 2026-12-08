import { Component, type ErrorInfo, type ReactNode } from 'react'
import { RefreshCw, TriangleAlert } from 'lucide-react'
import { Link } from 'react-router-dom'

type ErrorBoundaryProps = {
  resetKey: string
  children: ReactNode
}

type ErrorBoundaryState = {
  error: Error | null
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error al renderizar la interfaz:', error, errorInfo)
  }

  componentDidUpdate(previousProps: ErrorBoundaryProps) {
    const changedRoute = previousProps.resetKey !== this.props.resetKey

    if (changedRoute && this.state.error !== null) {
      this.setState({ error: null })
    }
  }

  render() {
    const { error } = this.state

    if (error === null) {
      return this.props.children
    }

    return (
      <div
        role="alert"
        className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10"
      >
        <span
          aria-hidden="true"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-error/10 text-error"
        >
          <TriangleAlert size={20} />
        </span>

        <h1 className="mt-4 text-2xl font-semibold text-text-primary md:text-3xl">
          Algo salió mal al mostrar esta página
        </h1>
        <p className="mt-3 max-w-2xl text-text-secondary">
          La interfaz encontró un error inesperado. Puedes recargar para
          intentarlo de nuevo; si persiste, vuelve al inicio.
        </p>

        <p className="mt-4 max-w-2xl break-words rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-text-secondary">
          {error.message}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <RefreshCw size={16} aria-hidden="true" />
            Recargar la página
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }
}
