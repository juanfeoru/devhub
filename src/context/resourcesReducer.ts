import type { Resource } from '../data/resources'

export type ResourcesState = { resources: Resource[] }

export type ResourcesAction =
  | { type: 'resource/add'; payload: Resource }
  | {
      type: 'resource/update'
      payload: { id: string } & Partial<Omit<Resource, 'id'>>
    }
  | { type: 'resource/delete'; payload: Pick<Resource, 'id'> }
  | { type: 'resource/toggleFavorite'; payload: Pick<Resource, 'id'> }

export function resourcesReducer(
  state: ResourcesState,
  action: ResourcesAction,
): ResourcesState {
  switch (action.type) {
    case 'resource/add':
      return { ...state, resources: [...state.resources, action.payload] }

    case 'resource/update': {
      const { id, ...changes } = action.payload

      return {
        ...state,
        resources: state.resources.map((resource) => {
          if (resource.id !== id) return resource

          return {
            ...resource,
            ...changes,
          }
        }),
      }
    }

    case 'resource/delete':
      return {
        ...state,
        resources: state.resources.filter(
          (resource) => resource.id !== action.payload.id,
        ),
      }

    case 'resource/toggleFavorite':
      return {
        ...state,
        resources: state.resources.map((resource) => {
          if (resource.id === action.payload.id) {
            return {
              ...resource,
              isFavorite: !resource.isFavorite,
            }
          }

          return resource
        }),
      }

    default:
      return state
  }
}
