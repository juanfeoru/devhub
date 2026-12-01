import { useReducer, type ReactNode } from 'react'
import { resourcesReducer } from './resourcesReducer'
import { demoResources } from '../data/resources'
import { ResourcesContext } from './ResourcesContext'

export function ResourcesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(resourcesReducer, {
    resources: demoResources,
  })

  return (
    <ResourcesContext.Provider value={{ state, dispatch }}>
      {children}
    </ResourcesContext.Provider>
  )
}
