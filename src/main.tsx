import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles/index.css'
import { ResourcesProvider } from './context/ResourcesProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResourcesProvider>
      <App />
    </ResourcesProvider>
  </StrictMode>,
)
