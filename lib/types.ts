export type Platform = 'xiaohongshu' | 'douyin' | 'bilibili' | 'youtube' | 'x'

export type ContentType = 'video' | 'image_text' | 'product_ad' | 'tutorial' | 'opinion'

export type DrawerType = 'history' | 'favorites' | null

export interface HookResult {
  id: string
  text: string
  styleLabel: string
  clickbaitScore: number
  reason: string
}

export interface HistoryEntry {
  id: string
  topic: string
  platform: Platform
  contentType: ContentType
  hooks: HookResult[]
  createdAt: string
}

export interface AppState {
  topic: string
  platform: Platform
  contentType: ContentType
  results: HookResult[] | null
  isGenerating: boolean
  error: string | null
  favorites: HookResult[]
  history: HistoryEntry[]
  activeDrawer: DrawerType
  hasApiKey: boolean | null
}

export type AppAction =
  | { type: 'SET_TOPIC'; payload: string }
  | { type: 'SET_PLATFORM'; payload: Platform }
  | { type: 'SET_CONTENT_TYPE'; payload: ContentType }
  | { type: 'START_GENERATE' }
  | { type: 'SET_RESULTS'; payload: HookResult[] }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_FAVORITES'; payload: HookResult[] }
  | { type: 'ADD_FAVORITE'; payload: HookResult }
  | { type: 'REMOVE_FAVORITE'; payload: string }
  | { type: 'SET_HISTORY'; payload: HistoryEntry[] }
  | { type: 'ADD_HISTORY'; payload: HistoryEntry }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'SET_ACTIVE_DRAWER'; payload: DrawerType }
  | { type: 'SET_HAS_API_KEY'; payload: boolean | null }
  | { type: 'RESTORE_FROM_STORAGE'; payload: { favorites: HookResult[]; history: HistoryEntry[] } }

export const PLATFORM_LABELS: Record<Platform, string> = {
  xiaohongshu: '小红书',
  douyin: '抖音',
  bilibili: 'B站',
  youtube: 'YouTube',
  x: 'X',
}

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  video: '视频',
  image_text: '图文',
  product_ad: '产品广告',
  tutorial: '教程',
  opinion: '观点帖',
}

export const PLATFORMS: Platform[] = ['xiaohongshu', 'douyin', 'bilibili', 'youtube', 'x']
export const CONTENT_TYPES: ContentType[] = ['video', 'image_text', 'product_ad', 'tutorial', 'opinion']
