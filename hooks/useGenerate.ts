'use client'

import { useAppContext } from '@/context/AppContext'
import { HookResult } from '@/lib/types'
import { generateId } from '@/lib/utils'

export function useGenerate() {
  const { state, dispatch } = useAppContext()

  const generate = async () => {
    const { topic, platform, contentType } = state
    if (!topic.trim() || topic.length > 200) return

    dispatch({ type: 'START_GENERATE' })

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic.trim(), platform, contentType }),
      })

      const data = await res.json()

      if (!res.ok) {
        dispatch({ type: 'SET_ERROR', payload: data.error || '生成失败' })
        return
      }

      const hooks: HookResult[] = data.hooks
      dispatch({ type: 'SET_RESULTS', payload: hooks })

      dispatch({
        type: 'ADD_HISTORY',
        payload: {
          id: generateId(),
          topic: topic.trim(),
          platform,
          contentType,
          hooks,
          createdAt: new Date().toISOString(),
        },
      })
    } catch {
      dispatch({ type: 'SET_ERROR', payload: '网络错误，请检查连接后重试' })
    }
  }

  return { generate, isGenerating: state.isGenerating, error: state.error }
}
