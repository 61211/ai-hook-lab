import { createOpenAI } from '@ai-sdk/openai'
import { generateText } from 'ai'
import { z } from 'zod'
import { Platform, ContentType, HookResult } from './types'
import { buildSystemPrompt } from './prompts'

const deepseek = createOpenAI({
  baseURL: 'https://api.deepseek.com/v1',
  apiKey: process.env.DEEPSEEK_API_KEY,
})

const hookSchema = z.object({
  hooks: z.array(
    z.object({
      text: z.string(),
      styleLabel: z.string(),
      clickbaitScore: z.number().min(1).max(10),
      reason: z.string(),
    })
  ).length(10),
})

function extractJson(text: string): string {
  // Strip markdown code blocks
  let cleaned = text
    .replace(/^```json\s*/im, '')
    .replace(/^```\s*/im, '')
    .replace(/```\s*$/im, '')
    .trim()

  // Find outermost JSON boundaries (object or array)
  const firstCurly = cleaned.indexOf('{')
  const firstSquare = cleaned.indexOf('[')
  let start = -1
  let end = -1

  if (firstCurly !== -1 && (firstSquare === -1 || firstCurly < firstSquare)) {
    start = firstCurly
    end = cleaned.lastIndexOf('}') + 1
  } else if (firstSquare !== -1) {
    start = firstSquare
    end = cleaned.lastIndexOf(']') + 1
  }

  if (start !== -1 && end > start) {
    cleaned = cleaned.slice(start, end)
  }

  return cleaned
}

export async function generateHooks(
  topic: string,
  platform: Platform,
  contentType: ContentType
): Promise<{ hooks: HookResult[] }> {
  const apiKey = process.env.DEEPSEEK_API_KEY
  if (!apiKey) {
    throw new Error('API_KEY_NOT_CONFIGURED')
  }

  const systemPrompt = buildSystemPrompt(platform, contentType)

  const result = await generateText({
    model: deepseek.chat('deepseek-chat'),
    system: systemPrompt,
    prompt: `主题：${topic}`,
    temperature: 0.9,
  })

  const rawText = result.text
  console.log('[DeepSeek raw response]:', rawText.slice(0, 500))

  const jsonText = extractJson(rawText)
  console.log('[DeepSeek extracted JSON]:', jsonText.slice(0, 500))

  let parsed: unknown
  try {
    parsed = JSON.parse(jsonText)
  } catch (e) {
    console.error('[DeepSeek JSON parse error]:', e instanceof Error ? e.message : e)
    console.error('[DeepSeek full raw text]:', rawText)
    throw new Error('API_RESPONSE_PARSE_ERROR')
  }

  // Handle model returning a raw array instead of { hooks: [...] }
  if (Array.isArray(parsed)) {
    parsed = { hooks: parsed }
  }

  // Handle model using different field names
  if (parsed && typeof parsed === 'object' && 'hooks' in parsed) {
    const hooksArr = (parsed as Record<string, unknown>).hooks
    if (Array.isArray(hooksArr)) {
      (parsed as Record<string, unknown>).hooks = hooksArr.map((item: Record<string, unknown>) => ({
        text: item.text ?? item.hook ?? item.title ?? item.content ?? '',
        styleLabel: item.styleLabel ?? item.style ?? item.label ?? item.style_label ?? '',
        clickbaitScore: Number(item.clickbaitScore ?? item.click_score ?? item.score ?? item.clickbait_score ?? 5),
        reason: item.reason ?? item.description ?? item.desc ?? '',
      }))
    }
  }

  const validated = hookSchema.parse(parsed)

  const hooks: HookResult[] = validated.hooks.map((hook, index) => ({
    id: `hook-${Date.now()}-${index}`,
    text: hook.text,
    styleLabel: hook.styleLabel,
    clickbaitScore: hook.clickbaitScore,
    reason: hook.reason,
  }))

  return { hooks }
}
