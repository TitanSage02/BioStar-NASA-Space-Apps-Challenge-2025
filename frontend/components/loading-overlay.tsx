"use client"

import { Loader2, Sparkles, Brain } from "lucide-react"

interface LoadingOverlayProps {
  message?: string
}

export function LoadingOverlay({ message = "Analysis in progress..." }: LoadingOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm">
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 max-w-md mx-4 border border-slate-200 dark:border-slate-700">
        {/* Animated gradient border effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-20 blur-xl animate-pulse" />
        
        {/* Content */}
        <div className="relative space-y-6">
          {/* Animated icons */}
          <div className="flex justify-center gap-4">
            <div className="animate-bounce" style={{ animationDelay: "0ms" }}>
              <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="animate-bounce" style={{ animationDelay: "150ms" }}>
              <Brain className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="animate-bounce" style={{ animationDelay: "300ms" }}>
              <Sparkles className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
          </div>

          {/* Spinner */}
          <div className="flex justify-center">
            <Loader2 className="w-12 h-12 text-blue-600 dark:text-blue-400 animate-spin" />
          </div>

          {/* Message */}
          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
              {message}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Searching the scientific knowledge base...
            </p>
          </div>

          {/* Progress bar */}
          <div className="relative h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full animate-progress" />
          </div>

          {/* Steps indicator */}
          <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" />
              <span>Vectorizing documents...</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse" style={{ animationDelay: "300ms" }} />
              <span>Semantic search with FAISS...</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-pulse" style={{ animationDelay: "600ms" }} />
              <span>Generating AI response...</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-progress {
          animation: progress 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
