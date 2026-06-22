'use client'

import { useCallback } from 'react'
import { useAppContext } from '@/context/AppContext'
import { HookResult } from '@/lib/types'
import { saveFavorites } from '@/lib/storage'

export function useFavorites() {
  const { state, dispatch } = useAppContext()

  const addFavorite = useCallback(
    (hook: HookResult) => {
      dispatch({ type: 'ADD_FAVORITE', payload: hook })
      const updated = [...state.favorites, hook]
      saveFavorites(updated)
    },
    [state.favorites, dispatch]
  )

  const removeFavorite = useCallback(
    (id: string) => {
      dispatch({ type: 'REMOVE_FAVORITE', payload: id })
      const updated = state.favorites.filter((f) => f.id !== id)
      saveFavorites(updated)
    },
    [state.favorites, dispatch]
  )

  const isFavorite = useCallback(
    (id: string) => state.favorites.some((f) => f.id === id),
    [state.favorites]
  )

  return { favorites: state.favorites, addFavorite, removeFavorite, isFavorite }
}
