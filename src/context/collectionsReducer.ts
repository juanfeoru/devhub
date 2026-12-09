import type { Collection } from '../data/collections'

export type CollectionsState = { collections: Collection[] }

export type CollectionsAction =
  | { type: 'collection/add'; payload: Collection }
  | {
      type: 'collection/update'
      payload: { id: string } & Partial<Omit<Collection, 'id'>>
    }
  | { type: 'collection/delete'; payload: Pick<Collection, 'id'> }
  | {
      type: 'collection/addResource'
      payload: { id: string; resourceId: string }
    }
  | {
      type: 'collection/removeResource'
      payload: { id: string; resourceId: string }
    }

export function collectionsReducer(
  state: CollectionsState,
  action: CollectionsAction,
): CollectionsState {
  switch (action.type) {
    case 'collection/add':
      return { ...state, collections: [...state.collections, action.payload] }

    case 'collection/update': {
      const { id, ...changes } = action.payload

      return {
        ...state,
        collections: state.collections.map((collection) => {
          if (collection.id !== id) return collection

          return {
            ...collection,
            ...changes,
          }
        }),
      }
    }

    case 'collection/delete':
      return {
        ...state,
        collections: state.collections.filter(
          (collection) => collection.id !== action.payload.id,
        ),
      }

    case 'collection/addResource':
      return {
        ...state,
        collections: state.collections.map((collection) => {
          if (collection.id !== action.payload.id) {
            return collection
          }

          if (collection.resourceIds.includes(action.payload.resourceId)) {
            return collection
          }

          return {
            ...collection,
            resourceIds: [...collection.resourceIds, action.payload.resourceId],
          }
        }),
      }

    case 'collection/removeResource':
      return {
        ...state,
        collections: state.collections.map((collection) => {
          if (collection.id !== action.payload.id) {
            return collection
          }

          return {
            ...collection,
            resourceIds: collection.resourceIds.filter(
              (resourceId) => resourceId !== action.payload.resourceId,
            ),
          }
        }),
      }

    default:
      return state
  }
}
