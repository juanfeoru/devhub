import { createContext, useContext } from 'react'
import type { ResourcesAction, ResourcesState } from './resourcesReducer'

type ResourcesContextValue = {
  state: ResourcesState
  dispatch: React.Dispatch<ResourcesAction>
  storageError: boolean
}

export const ResourcesContext = createContext<ResourcesContextValue | null>(
  null,
)

export function useResources() {
  const context = useContext(ResourcesContext)

  if (context === null) {
    throw new Error('useResources debe utilizarse dentro de ResourcesProvider')
  }

  return context
}
