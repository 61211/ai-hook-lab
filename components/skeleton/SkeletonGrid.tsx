'use client'

import { useAppContext } from '@/context/AppContext'
import { Skeleton } from '@/components/ui/Skeleton'

export function SkeletonGrid() {
  const { state } = useAppContext()

  if (!state.isGenerating) return null

  return (
    <div className="mt-8">
      <div className="flex items-center gap-3 mb-5">
        <div className="h-6 w-24 bg-[#EBE7E0] rounded-lg" />
        <div className="h-5 w-16 bg-[#EBE7E0] rounded-full" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#EBE7E0] p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <Skeleton className="h-16 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4 rounded" />
            <div className="flex items-center gap-2 pt-2">
              <Skeleton className="h-8 w-16 rounded-lg" />
              <Skeleton className="h-8 w-16 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
