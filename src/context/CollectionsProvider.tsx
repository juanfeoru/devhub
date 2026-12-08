import { useEffect, useReducer, type ReactNode } from 'react'
import { collectionsReducer } from './collectionsReducer'
import { loadCollections, saveCollections } from '../utils/collectionStorage'
import { CollectionsContext } from './CollectionsContext'

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    collectionsReducer,
    undefined,
    initializeCollections,
  )

  useEffect(() => {
    saveCollections(state.collections)
  }, [state.collections])

  return (
    <CollectionsContext.Provider value={{ state, dispatch }}>
      {children}
    </CollectionsContext.Provider>
  )
}

function initializeCollections() {
  return { collections: loadCollections() }
}
