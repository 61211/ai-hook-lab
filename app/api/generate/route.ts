import { NextRequest, NextResponse } from 'next/server'
import { generateHooks } from '@/lib/deepseek'
import { Platform, ContentType } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, platform, contentType } = body

    if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
      return NextResponse.json({ error: '请输入主题' }, { status: 400 })
    }

    if (topic.length > 200) {
      return NextResponse.json({ error: '主题最长 200 字' }, { status: 400 })
    }

    const validPlatforms: Platform[] = ['xiaohongshu', 'douyin', 'bilibili', 'youtube', 'x']
    const validContentTypes: ContentType[] = ['video', 'image_text', 'product_ad', 'tutorial', 'opinion']

    if (!validPlatforms.includes(platform)) {
      return NextResponse.json({ error: '无效的平台选择' }, { status: 400 })
    }

    if (!validContentTypes.includes(contentType)) {
      return NextResponse.json({ error: '无效的内容类型' }, { status: 400 })
    }

    const result = await generateHooks(topic.trim(), platform, contentType)
    return NextResponse.json(result)
  } catch (error: unknown) {
    if (error instanceof Error) {
      if (error.message === 'API_KEY_NOT_CONFIGURED') {
        return NextResponse.json({ error: 'API Key 未配置，请在 .env.local 中设置 DEEPSEEK_API_KEY' }, { status: 401 })
      }
      if (error.message?.includes('401') || error.message?.includes('Unauthorized')) {
        return NextResponse.json({ error: 'API Key 无效，请检查 .env.local 配置' }, { status: 401 })
      }
      if (error.message === 'API_RESPONSE_PARSE_ERROR') {
        return NextResponse.json({ error: 'AI 返回格式异常，请重试' }, { status: 502 })
      }
      if (error.message?.includes('429')) {
        return NextResponse.json({ error: 'API 额度已用完，请稍后再试' }, { status: 429 })
      }
      if (error.message?.includes('timeout') || error.message?.includes('Timeout')) {
        return NextResponse.json({ error: '请求超时，请检查网络后重试' }, { status: 504 })
      }
      console.error('Generate error:', error.message)
      return NextResponse.json({ error: '生成异常，请重试' }, { status: 500 })
    }
    console.error('Generate error:', error)
    return NextResponse.json({ error: '生成异常，请重试' }, { status: 500 })
  }
}
