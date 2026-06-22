import type { Metadata } from 'next'
import { AppProvider } from '@/context/AppContext'
import { ToastProvider } from '@/components/ui/Toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Hook Lab — 爆款开头生成器',
  description: '输入主题，选择平台和内容类型，AI 一次生成 10 个不同风格的爆款 Hook 开头',
  keywords: ['AI文案', 'Hook生成', '爆款开头', '社交媒体', '内容创作'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">
        <AppProvider>
          <ToastProvider>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
              {children}
            </main>
          </ToastProvider>
        </AppProvider>
      </body>
    </html>
  )
}
