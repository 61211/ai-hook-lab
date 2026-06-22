'use client'

import { useEffect } from 'react'
import { useAppContext } from '@/context/AppContext'

export function useCheckKey() {
  const { dispatch } = useAppContext()

  useEffect(() => {
    fetch('/api/check-key')
      .then((res) => res.json())
      .then((data: { hasKey: boolean }) => {
        dispatch({ type: 'SET_HAS_API_KEY', payload: data.hasKey })
      })
      .catch(() => {
        dispatch({ type: 'SET_HAS_API_KEY', payload: false })
      })
  }, [dispatch])
}
