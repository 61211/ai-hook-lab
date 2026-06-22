'use client'

import { useState } from 'react'
import { useAppContext } from '@/context/AppContext'
import { useFavorites } from '@/hooks/useFavorites'
import { useToast } from '@/components/ui/Toast'
import { Drawer } from '@/components/ui/Drawer'
import { Tag } from '@/components/ui/Tag'
import { ScoreBadge } from '@/components/ui/ScoreBadge'

export function FavoritesDrawer() {
  const { state, dispatch } = useAppContext()
  const { favorites, removeFavorite } = useFavorites()
  const { showToast } = useToast()

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast('已复制到剪贴板', 'success')
    } catch {
      showToast('复制失败', 'error')
    }
  }

  return (
    <Drawer
      open={state.activeDrawer === 'favorites'}
      onClose={() => dispatch({ type: 'SET_ACTIVE_DRAWER', payload: null })}
      title="我的收藏"
    >
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#F2EFE9] flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-[#B0AAA2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <p className="text-sm text-[#8E8A82] mb-1">还没有收藏的 Hook</p>
          <p className="text-xs text-[#B0AAA2]">点击卡片上的 ☆ 收藏喜欢的文案</p>
        </div>
      ) : (
        <div className="space-y-3">
          {favorites.map((hook) => (
            <div
              key={hook.id}
              className="p-4 rounded-xl bg-white border border-[#EBE7E0]"
            >
              <div className="flex items-center justify-between mb-2">
                <Tag label={hook.styleLabel} />
                <ScoreBadge score={hook.clickbaitScore} />
              </div>
              <p className="text-sm leading-relaxed text-[#1A1A1A] font-medium mb-2">
                {hook.text}
              </p>
              <p className="text-xs text-[#8E8A82] italic mb-3">
                💡 {hook.reason}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(hook.text)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-[#8E8A82] hover:bg-[#EBE7E0] hover:text-[#1A1A1A] transition-all"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  复制
                </button>
                <button
                  onClick={() => {
                    removeFavorite(hook.id)
                    showToast('已取消收藏', 'info')
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-[#E17055] hover:bg-[#E17055]/10 transition-all"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  取消收藏
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  )
}
