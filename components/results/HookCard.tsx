'use client'

import { useState } from 'react'
import { HookResult } from '@/lib/types'
import { Card } from '@/components/ui/Card'
import { Tag } from '@/components/ui/Tag'
import { ScoreBadge } from '@/components/ui/ScoreBadge'
import { useFavorites } from '@/hooks/useFavorites'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'

interface HookCardProps {
  hook: HookResult
  index: number
}

export function HookCard({ hook, index }: HookCardProps) {
  const [copied, setCopied] = useState(false)
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const { showToast } = useToast()
  const favorited = isFavorite(hook.id)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hook.text)
      setCopied(true)
      showToast('已复制到剪贴板', 'success')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('复制失败', 'error')
    }
  }

  const handleFavorite = () => {
    if (favorited) {
      removeFavorite(hook.id)
      showToast('已取消收藏', 'info')
    } else {
      addFavorite(hook)
      showToast('已收藏', 'success')
    }
  }

  return (
    <Card
      hover
      className="p-5 flex flex-col gap-3 animate-[fadeInUp_0.4s_ease-out_both]"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Top row: style tag + score */}
      <div className="flex items-center justify-between">
        <Tag label={hook.styleLabel} />
        <ScoreBadge score={hook.clickbaitScore} />
      </div>

      {/* Hook text */}
      <p className="text-[15px] leading-relaxed text-[#1A1A1A] font-medium">
        {hook.text}
      </p>

      {/* Reason */}
      <p className="text-xs text-[#8E8A82] italic leading-relaxed">
        💡 {hook.reason}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1 border-t border-[#EBE7E0]">
        <button
          onClick={handleCopy}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
            copied
              ? 'bg-[#2D8A6E]/10 text-[#2D8A6E]'
              : 'text-[#8E8A82] hover:bg-[#EBE7E0] hover:text-[#1A1A1A]'
          )}
        >
          {copied ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              已复制
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              复制
            </>
          )}
        </button>

        <button
          onClick={handleFavorite}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
            favorited
              ? 'bg-[#E17055]/10 text-[#E17055]'
              : 'text-[#8E8A82] hover:bg-[#EBE7E0] hover:text-[#1A1A1A]'
          )}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={favorited ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(favorited && 'animate-[bounce_0.3s_ease-out]')}
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          {favorited ? '已收藏' : '收藏'}
        </button>
      </div>
    </Card>
  )
}
