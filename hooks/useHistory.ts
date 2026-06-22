'use client'

import { useCallback } from 'react'
import { useAppContext } from '@/context/AppContext'
import { HistoryEntry } from '@/lib/types'
import { saveHistory } from '@/lib/storage'

export function useHistory() {
  const { state, dispatch } = useAppContext()

  const loadHistoryEntry = useCallback(
    (entry: HistoryEntry) => {
      dispatch({ type: 'SET_TOPIC', payload: entry.topic })
      dispatch({ type: 'SET_PLATFORM', payload: entry.platform })
      dispatch({ type: 'SET_CONTENT_TYPE', payload: entry.contentType })
      dispatch({ type: 'SET_ACTIVE_DRAWER', payload: null })
    },
    [dispatch]
  )

  const clearHistory = useCallback(() => {
    dispatch({ type: 'CLEAR_HISTORY' })
    saveHistory([])
  }, [dispatch])

  return { history: state.history, loadHistoryEntry, clearHistory }
}
