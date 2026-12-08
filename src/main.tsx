import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles/index.css'
import { ResourcesProvider } from './context/ResourcesProvider.tsx'
import { CollectionsProvider } from './context/CollectionsProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResourcesProvider>
      <CollectionsProvider>
        <App />
      </CollectionsProvider>
    </ResourcesProvider>
  </StrictMode>,
)
