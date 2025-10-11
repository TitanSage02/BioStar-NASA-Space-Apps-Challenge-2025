"use client"

import { Share2, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react"

interface QuizResultsProps {
  correct: number
  incorrect: number
  unanswered: number
  total: number
  onAnalyze: () => void
  onReview: () => void
  onNewQuestion: () => void
}

export function QuizResults({
  correct,
  incorrect,
  unanswered,
  total,
  onAnalyze,
  onReview,
  onNewQuestion,
}: QuizResultsProps) {
  const accuracy = Math.round((correct / total) * 100)

  return (
    <div className="relative h-screen flex flex-col bg-slate-50 dark:bg-slate-900">
      {/* Fixed footer */}
      <div className="flex-shrink-0 bg-white/98 dark:bg-slate-900/98 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-2xl mx-auto px-4 py-1.5">
          <div className="text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Powered by AI • NASA Scientific Data • BioStar
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full px-4 py-3 overflow-y-auto">
        <div className="bg-card shadow-lg border border-border rounded-lg p-4 md:p-5">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-border flex-shrink-0">
            <button onClick={onReview} className="p-1.5 hover:bg-secondary rounded-lg transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-1.5 hover:bg-secondary rounded-lg transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Title */}
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">Quiz completed</h2>

          {/* Score Cards */}
          <div className="grid md:grid-cols-2 gap-3 mb-4">
          {/* Score Card */}
          <div className="bg-secondary/50 rounded-lg p-5">
            <div className="text-xs font-medium text-muted-foreground mb-2">Score</div>
            <div className="text-3xl font-bold mb-2">
              {correct}/{total}
            </div>
            <div className="space-y-0.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-3 h-3" />
                <span>Incorrect: {incorrect}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3 h-3" />
                <span>Unanswered: {unanswered}</span>
              </div>
            </div>
          </div>

          {/* Accuracy Card */}
          <div className="bg-secondary/50 rounded-lg p-4">
            <div className="text-xs font-medium text-muted-foreground mb-2">Accuracy</div>
            <div className="text-3xl font-bold">{accuracy}%</div>
          </div>
        </div>

        {/* Performance Analysis Section */}
        <div className="bg-secondary/30 rounded-lg p-3 mb-4">
          <div className="flex items-start gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm mb-1">Strengths and knowledge to improve</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Get a summary of your main strengths and discover areas where you can
                focus your efforts.
              </p>
            </div>
          </div>
          <button
            onClick={onAnalyze}
            className="w-full px-4 py-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium text-xs transition-colors shadow-sm"
          >
            Analyze my performance
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={onReview}
            className="flex-1 px-4 py-1.5 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-full font-medium text-xs transition-colors"
          >
            Review content
          </button>
          <button
            onClick={onNewQuestion}
            className="flex-1 px-4 py-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium text-xs transition-colors shadow-sm"
          >
            New question
          </button>
        </div>
        </div>
      </div>
    </div>
  )
}
