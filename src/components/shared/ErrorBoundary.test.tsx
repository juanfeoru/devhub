import { act, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ErrorBoundary from './ErrorBoundary'

function Bomb({
  message = 'Fallo al renderizar',
}: {
  message?: string
}): never {
  throw new Error(message)
}

let container: HTMLDivElement
let root: Root

function render(element: ReactNode) {
  act(() => {
    root.render(<MemoryRouter>{element}</MemoryRouter>)
  })
}

beforeEach(() => {
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)

  const reactGlobal = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  reactGlobal.IS_REACT_ACT_ENVIRONMENT = true

  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  act(() => {
    root.unmount()
  })
  container.remove()
  vi.restoreAllMocks()
})

describe('ErrorBoundary', () => {
  it('renderiza a sus hijos cuando no hay error', () => {
    render(
      <ErrorBoundary resetKey="/">
        <p>Contenido normal</p>
      </ErrorBoundary>,
    )

    expect(container.textContent).toContain('Contenido normal')
    expect(container.querySelector('[role="alert"]')).toBeNull()
  })

  it('muestra el estado de error cuando un hijo lanza una excepción', () => {
    render(
      <ErrorBoundary resetKey="/">
        <Bomb />
      </ErrorBoundary>,
    )

    const alert = container.querySelector('[role="alert"]')

    expect(alert).not.toBeNull()
    expect(alert?.textContent).toContain(
      'Algo salió mal al mostrar esta página',
    )
    expect(container.textContent).not.toContain('Contenido normal')
  })

  it('incluye el mensaje del error y una opción de recargar', () => {
    render(
      <ErrorBoundary resetKey="/">
        <Bomb message="Datos corruptos" />
      </ErrorBoundary>,
    )

    expect(container.textContent).toContain('Datos corruptos')

    const reloadButton = Array.from(container.querySelectorAll('button')).find(
      (button) => button.textContent?.includes('Recargar'),
    )

    expect(reloadButton).toBeDefined()
  })

  it('vuelve a renderizar los hijos al cambiar la ruta', () => {
    render(
      <ErrorBoundary resetKey="/ruta-rota">
        <Bomb />
      </ErrorBoundary>,
    )

    expect(container.querySelector('[role="alert"]')).not.toBeNull()

    render(
      <ErrorBoundary resetKey="/ruta-sana">
        <p>Contenido recuperado</p>
      </ErrorBoundary>,
    )

    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(container.textContent).toContain('Contenido recuperado')
  })
})
