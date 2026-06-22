'use client'

import { useAppContext } from '@/context/AppContext'
import { HookCard } from './HookCard'

export function ResultGrid() {
  const { state } = useAppContext()

  if (!state.results || state.isGenerating) return null

  return (
    <div className="mt-8">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-lg font-semibold text-[#1A1A1A]">生成结果</h2>
        <span className="text-xs text-[#8E8A82] bg-[#F2EFE9] px-2.5 py-1 rounded-full">
          {state.results.length} 条 Hook
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {state.results.map((hook, i) => (
          <HookCard key={hook.id} hook={hook} index={i} />
        ))}
      </div>
    </div>
  )
}
