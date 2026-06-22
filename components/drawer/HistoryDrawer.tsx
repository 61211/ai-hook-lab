'use client'

import { useState } from 'react'
import { useAppContext } from '@/context/AppContext'
import { useHistory } from '@/hooks/useHistory'
import { useToast } from '@/components/ui/Toast'
import { Drawer } from '@/components/ui/Drawer'
import { PLATFORM_LABELS, CONTENT_TYPE_LABELS } from '@/lib/types'

export function HistoryDrawer() {
  const { state, dispatch } = useAppContext()
  const { history, loadHistoryEntry, clearHistory } = useHistory()
  const { showToast } = useToast()
  const [confirmClear, setConfirmClear] = useState(false)

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    clearHistory()
    setConfirmClear(false)
    showToast('历史记录已清空', 'info')
  }

  return (
    <Drawer
      open={state.activeDrawer === 'history'}
      onClose={() => {
        dispatch({ type: 'SET_ACTIVE_DRAWER', payload: null })
        setConfirmClear(false)
      }}
      title="历史记录"
    >
      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#F2EFE9] flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-[#B0AAA2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <p className="text-sm text-[#8E8A82] mb-1">暂无生成记录</p>
          <p className="text-xs text-[#B0AAA2]">去生成第一条 Hook 吧</p>
        </div>
      ) : (
        <>
          {/* Clear button */}
          <div className="flex justify-end mb-3">
            <button
              onClick={handleClear}
              className="text-xs text-[#8E8A82] hover:text-[#E17055] transition-colors"
            >
              {confirmClear ? '确认清空？' : '清空全部'}
            </button>
          </div>

          {/* History list */}
          <div className="space-y-3">
            {history.map((entry) => (
              <button
                key={entry.id}
                onClick={() => loadHistoryEntry(entry)}
                className="w-full text-left p-4 rounded-xl bg-white border border-[#EBE7E0] hover:border-[#E17055] hover:shadow-sm transition-all duration-200"
              >
                <p className="text-sm font-medium text-[#1A1A1A] mb-1.5 truncate">
                  {entry.topic}
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F2EFE9] text-[#8E8A82]">
                    {PLATFORM_LABELS[entry.platform]}
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F2EFE9] text-[#8E8A82]">
                    {CONTENT_TYPE_LABELS[entry.contentType]}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-[#B0AAA2]">
                    {new Date(entry.createdAt).toLocaleDateString('zh-CN', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  <span className="text-[10px] text-[#8E8A82]">
                    {entry.hooks.length} 条 Hook
                  </span>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </Drawer>
  )
}
