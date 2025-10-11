"use client"

import { AlertTriangle, RefreshCw, Server } from "lucide-react"

interface ErrorDisplayProps {
  title?: string
  message: string
  details?: string
  onRetry?: () => void
  onReset?: () => void
}

export function ErrorDisplay({ 
  title = "Connection Error",
  message, 
  details,
  onRetry,
  onReset 
}: ErrorDisplayProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Error Card */}
        <div className="bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-900/50 rounded-xl shadow-xl overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                <Server className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold mb-1">{title}</h1>
                <p className="text-red-100 text-sm">Unable to communicate with the backend server</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Main message */}
            <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-900/30">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-900 dark:text-red-100">
                  {message}
                </p>
                {details && (
                  <p className="text-xs text-red-700 dark:text-red-300 mt-2">
                    {details}
                  </p>
                )}
              </div>
            </div>

            {/* Solution steps */}
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-5 border border-slate-200 dark:border-slate-700">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                <span className="text-blue-600 dark:text-blue-400">💡</span>
                Possible solutions:
              </h3>
              <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600 dark:text-blue-400 flex-shrink-0">1.</span>
                  <div>
                    <strong>Start the backend server</strong>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600 dark:text-blue-400 flex-shrink-0">2.</span>
                  <div>
                    <strong>Check that the backend is running on </strong>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600 dark:text-blue-400 flex-shrink-0">3.</span>
                  <div>
                    <strong>Check your configuration:</strong>
                    <span className="block mt-1 text-xs text-slate-600 dark:text-slate-400">
                      Environment variable <code className="px-1 bg-slate-200 dark:bg-slate-700 rounded">NEXT_PUBLIC_API_URL</code>
                    </span>
                  </div>
                </li>
              </ol>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
                >
                  <RefreshCw className="w-4 h-4" />
                  Retry
                </button>
              )}
              {onReset && (
                <button
                  onClick={onReset}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 rounded-lg font-medium transition-colors"
                >
                  New question
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Additional info */}
        <div className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>
            Besoin d'aide ? Consultez la{" "}
            <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
              documentation
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
