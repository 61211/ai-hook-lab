'use client'

import { useAppContext } from '@/context/AppContext'
import { useHistory } from '@/hooks/useHistory'
import { useFavorites } from '@/hooks/useFavorites'

export function Header() {
  const { state, dispatch } = useAppContext()
  const { history } = useHistory()
  const { favorites } = useFavorites()

  return (
    <header className="flex items-center justify-between py-6 px-1">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#E17055] flex items-center justify-center text-white font-bold text-sm shadow-sm">
          H
        </div>
        <div>
          <h1 className="text-xl font-semibold text-[#1A1A1A] leading-tight">
            AI Hook Lab
          </h1>
          <p className="text-xs text-[#8E8A82]">爆款开头生成器</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() =>
            dispatch({
              type: 'SET_ACTIVE_DRAWER',
              payload: state.activeDrawer === 'history' ? null : 'history',
            })
          }
          className="relative px-3 py-2 text-sm text-[#8E8A82] hover:text-[#1A1A1A] hover:bg-[#EBE7E0]/50 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5 inline-block mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          历史
          {history.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#E17055] text-white text-[10px] flex items-center justify-center font-medium">
              {history.length > 99 ? '99+' : history.length}
            </span>
          )}
        </button>

        <button
          onClick={() =>
            dispatch({
              type: 'SET_ACTIVE_DRAWER',
              payload: state.activeDrawer === 'favorites' ? null : 'favorites',
            })
          }
          className="relative px-3 py-2 text-sm text-[#8E8A82] hover:text-[#1A1A1A] hover:bg-[#EBE7E0]/50 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5 inline-block mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          收藏
          {favorites.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#E17055] text-white text-[10px] flex items-center justify-center font-medium">
              {favorites.length > 99 ? '99+' : favorites.length}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
