"use client"

import { Header } from "@/components/header"
import { ContentRenderer } from "@/components/content-renderer" 
import { useContent } from "@/lib/build-time-content-loader"

/**
 * 🧪 混合内容加载测试页面
 * 
 * 用于测试：
 * 1. 构建时静态内容加载
 * 2. 开发时动态内容更新
 * 3. 内容来源显示
 * 4. 实时刷新功能
 */

export default function TestHybridPage() {
  const { content, source, metadata, loading, refresh } = useContent("whatsnew")

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg">🔄 加载内容中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      {/* 🎛️ 内容信息面板 */}
      <div className="bg-muted/50 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">📦 内容来源:</span>
                <span className={`px-2 py-1 rounded text-xs font-mono ${
                  source === 'static' ? 'bg-green-100 text-green-800' :
                  source === 'dynamic' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {source === 'static' ? '🏗️ 静态构建' : 
                   source === 'dynamic' ? '🔄 动态加载' : 
                   '🛡️ 回退内容'}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">📊 内容项:</span>
                <span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs font-mono">
                  {content.length}
                </span>
              </div>
              
              {metadata && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">🕐 构建时间:</span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {new Date(metadata.buildTime).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
            
            <button 
              onClick={refresh}
              className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90 transition-colors"
            >
              🔄 刷新内容
            </button>
          </div>
        </div>
      </div>

      {/* 📄 内容渲染区域 */}
      <main className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none" />
        
        {content.length > 0 ? (
          <ContentRenderer content={content} />
        ) : (
          <div className="container mx-auto px-4 py-20 text-center">
            <div className="max-w-md mx-auto">
              <div className="text-6xl mb-4">📭</div>
              <h2 className="text-2xl font-bold mb-2">暂无内容</h2>
              <p className="text-muted-foreground mb-4">
                没有找到任何内容项。请检查内容文件或尝试刷新。
              </p>
              <button 
                onClick={refresh}
                className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                🔄 重新加载
              </button>
            </div>
          </div>
        )}
      </main>
      
      {/* 🔍 调试信息 */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-background/95 border rounded-lg p-4 max-w-sm text-xs">
          <div className="font-bold mb-2">🔍 调试信息</div>
          <div className="space-y-1 text-muted-foreground">
            <div>环境: {process.env.NODE_ENV}</div>
            <div>来源: {source}</div>
            <div>项目数: {content.length}</div>
            {metadata && (
              <>
                <div>语言: {metadata.languages.join(', ')}</div>
                <div>总项目: {metadata.totalItems}</div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
