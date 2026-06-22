'use client'

import { createContext, useContext, useReducer, ReactNode } from 'react'
import { AppState, AppAction, Platform, ContentType } from '@/lib/types'

const initialState: AppState = {
  topic: '',
  platform: 'xiaohongshu' as Platform,
  contentType: 'video' as ContentType,
  results: null,
  isGenerating: false,
  error: null,
  favorites: [],
  history: [],
  activeDrawer: null,
  hasApiKey: null,
}

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_TOPIC':
      return { ...state, topic: action.payload, error: null }

    case 'SET_PLATFORM':
      return { ...state, platform: action.payload }

    case 'SET_CONTENT_TYPE':
      return { ...state, contentType: action.payload }

    case 'START_GENERATE':
      return { ...state, isGenerating: true, error: null, results: null }

    case 'SET_RESULTS':
      return { ...state, results: action.payload, isGenerating: false, error: null }

    case 'SET_ERROR':
      return { ...state, error: action.payload, isGenerating: false }

    case 'SET_FAVORITES':
      return { ...state, favorites: action.payload }

    case 'ADD_FAVORITE': {
      const exists = state.favorites.some((f) => f.id === action.payload.id)
      if (exists) return state
      return { ...state, favorites: [...state.favorites, action.payload] }
    }

    case 'REMOVE_FAVORITE':
      return {
        ...state,
        favorites: state.favorites.filter((f) => f.id !== action.payload),
      }

    case 'SET_HISTORY':
      return { ...state, history: action.payload }

    case 'ADD_HISTORY': {
      const updated = [action.payload, ...state.history].slice(0, 50)
      return { ...state, history: updated }
    }

    case 'CLEAR_HISTORY':
      return { ...state, history: [] }

    case 'SET_ACTIVE_DRAWER':
      return { ...state, activeDrawer: action.payload }

    case 'SET_HAS_API_KEY':
      return { ...state, hasApiKey: action.payload }

    case 'RESTORE_FROM_STORAGE':
      return {
        ...state,
        favorites: action.payload.favorites,
        history: action.payload.history,
      }

    default:
      return state
  }
}

interface AppContextValue {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return ctx
}
