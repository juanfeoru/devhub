import { useEffect, useReducer, type ReactNode } from 'react'
import { resourcesReducer } from './resourcesReducer'
import { demoResources } from '../data/resources'
import { ResourcesContext } from './ResourcesContext'
import { loadResources, saveResources } from '../utils/resourceStorage'

export function ResourcesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    resourcesReducer,
    undefined,
    initializeResources,
  )

  useEffect(() => {
    saveResources(state.resources)
  }, [state.resources])

  return (
    <ResourcesContext.Provider value={{ state, dispatch }}>
      {children}
    </ResourcesContext.Provider>
  )
}

function initializeResources() {
  const resources = loadResources()

  if (resources.length === 0) {
    return { resources: demoResources }
  }

  return { resources }
}
