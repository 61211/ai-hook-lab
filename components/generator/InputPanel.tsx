'use client'

import { useAppContext } from '@/context/AppContext'
import { useGenerate } from '@/hooks/useGenerate'
import { Button } from '@/components/ui/Button'
import {
  PLATFORMS,
  PLATFORM_LABELS,
  CONTENT_TYPES,
  CONTENT_TYPE_LABELS,
  Platform,
  ContentType,
} from '@/lib/types'

export function InputPanel() {
  const { state, dispatch } = useAppContext()
  const { generate, isGenerating } = useGenerate()

  const canGenerate =
    state.topic.trim().length > 0 &&
    state.topic.length <= 200 &&
    state.hasApiKey !== false &&
    !isGenerating

  return (
    <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-2xl shadow-sm p-6 lg:p-8">
      {/* No API Key banner */}
      {state.hasApiKey === false && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium">
          ⚠️ 未配置 API Key。请在项目根目录的 <code className="bg-amber-100 px-1.5 py-0.5 rounded text-xs font-mono">.env.local</code> 中设置
          <code className="bg-amber-100 px-1.5 py-0.5 rounded text-xs font-mono ml-1">DEEPSEEK_API_KEY</code>
        </div>
      )}

      {/* Topic input */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          输入主题
        </label>
        <textarea
          value={state.topic}
          onChange={(e) =>
            dispatch({ type: 'SET_TOPIC', payload: e.target.value })
          }
          placeholder="例如：如何用 AI 提高工作效率、30岁转行学编程、极简主义生活方式…"
          maxLength={200}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-[#EBE7E0] bg-white/50 text-[#1A1A1A] placeholder:text-[#B0AAA2] text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#E17055]/30 focus:border-[#E17055] transition-all"
        />
        <div className="flex justify-between mt-1.5">
          {state.topic.length > 200 ? (
            <span className="text-xs text-red-500">主题最长 200 字</span>
          ) : (
            <span />
          )}
          <span className="text-xs text-[#B0AAA2]">
            {state.topic.length}/200
          </span>
        </div>
      </div>

      {/* Platform selector */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          选择平台
        </label>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p}
              onClick={() => dispatch({ type: 'SET_PLATFORM', payload: p as Platform })}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                state.platform === p
                  ? 'bg-[#E17055] text-white shadow-sm'
                  : 'bg-white/50 border border-[#EBE7E0] text-[#8E8A82] hover:border-[#E17055] hover:text-[#E17055]'
              }`}
            >
              {PLATFORM_LABELS[p]}
            </button>
          ))}
        </div>
      </div>

      {/* Content type selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
          内容类型
        </label>
        <div className="flex flex-wrap gap-2">
          {CONTENT_TYPES.map((ct) => (
            <button
              key={ct}
              onClick={() =>
                dispatch({ type: 'SET_CONTENT_TYPE', payload: ct as ContentType })
              }
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                state.contentType === ct
                  ? 'bg-[#E17055] text-white shadow-sm'
                  : 'bg-white/50 border border-[#EBE7E0] text-[#8E8A82] hover:border-[#E17055] hover:text-[#E17055]'
              }`}
            >
              {CONTENT_TYPE_LABELS[ct]}
            </button>
          ))}
        </div>
      </div>

      {/* Generate button */}
      <Button
        onClick={generate}
        disabled={!canGenerate}
        loading={isGenerating}
        size="lg"
        className="w-full"
      >
        {isGenerating ? '正在生成…' : '生成 10 个 Hook'}
      </Button>

      {/* Validation hint */}
      {!state.topic.trim() && (
        <p className="text-center text-xs text-[#B0AAA2] mt-3">
          输入一个主题再生成
        </p>
      )}
    </div>
  )
}
