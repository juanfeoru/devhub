import { useEffect, useReducer, useState, type ReactNode } from 'react'
import { resourcesReducer } from './resourcesReducer'
import { ResourcesContext } from './ResourcesContext'
import { loadResources, saveResources } from '../utils/resourceStorage'

export function ResourcesProvider({ children }: { children: ReactNode }) {
  const [initialLoad] = useState(() => loadResources())

  const [state, dispatch] = useReducer(resourcesReducer, {
    resources: initialLoad.resources,
  })

  useEffect(() => {
    saveResources(state.resources)
  }, [state.resources])

  return (
    <ResourcesContext.Provider
      value={{ state, dispatch, storageError: initialLoad.storageError }}
    >
      {children}
    </ResourcesContext.Provider>
  )
}
