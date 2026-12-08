import { createContext, useContext } from 'react'
import type { CollectionsAction, CollectionsState } from './collectionsReducer'

type CollectionsContextValue = {
  state: CollectionsState
  dispatch: React.Dispatch<CollectionsAction>
}

export const CollectionsContext = createContext<CollectionsContextValue | null>(
  null,
)

export function useCollections() {
  const context = useContext(CollectionsContext)

  if (context === null) {
    throw new Error(
      'useCollections debe utilizarse dentro de CollectionsProvider',
    )
  }

  return context
}
