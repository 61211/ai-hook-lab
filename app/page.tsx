'use client'

import { useEffect, useState } from 'react'
import { useAppContext } from '@/context/AppContext'
import { useCheckKey } from '@/hooks/useCheckKey'
import { loadFavorites, saveFavorites, loadHistory, saveHistory } from '@/lib/storage'
import { Header } from '@/components/layout/Header'
import { InputPanel } from '@/components/generator/InputPanel'
import { SkeletonGrid } from '@/components/skeleton/SkeletonGrid'
import { ResultGrid } from '@/components/results/ResultGrid'
import { HistoryDrawer } from '@/components/drawer/HistoryDrawer'
import { FavoritesDrawer } from '@/components/drawer/FavoritesDrawer'

export default function Home() {
  const { state, dispatch } = useAppContext()
  const [hydrated, setHydrated] = useState(false)

  useCheckKey()

  // Restore favorites + history from localStorage on mount
  useEffect(() => {
    const favorites = loadFavorites()
    const history = loadHistory()
    dispatch({
      type: 'RESTORE_FROM_STORAGE',
      payload: { favorites, history },
    })
    setHydrated(true)
  }, [dispatch])

  // Persist favorites to localStorage on every favorites change
  useEffect(() => {
    if (hydrated) {
      saveFavorites(state.favorites)
    }
  }, [state.favorites, hydrated])

  // Persist history to localStorage on every history change
  useEffect(() => {
    if (hydrated) {
      saveHistory(state.history)
    }
  }, [state.history, hydrated])

  return (
    <>
      <Header />
      <div className="mx-auto max-w-3xl">
        <InputPanel />
      </div>
      <SkeletonGrid />
      <ResultGrid />
      <HistoryDrawer />
      <FavoritesDrawer />
    </>
  )
}
