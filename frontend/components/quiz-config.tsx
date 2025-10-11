"use client"

import { useState } from "react"
import { X, Sparkles } from "lucide-react"

export interface QuizConfig {
  objective: "all" | "improve"
  numQuestions: number
  difficulty: "easy" | "medium" | "hard"
}

interface QuizConfigProps {
  onStart: (config: QuizConfig) => void
  onCancel: () => void
}

export function QuizConfig({ onStart, onCancel }: QuizConfigProps) {
  const [objective, setObjective] = useState<"all" | "improve">("improve")
  const [numQuestions, setNumQuestions] = useState(20)
  const [customNum, setCustomNum] = useState("")
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("hard")

  const handleStart = () => {
    onStart({
      objective,
      numQuestions: customNum ? Number.parseInt(customNum) : numQuestions,
      difficulty,
    })
  }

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
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg md:text-xl font-bold">Add more questions</h2>
            <button
              onClick={onCancel}
              className="p-1.5 hover:bg-secondary rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Objective */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2">Objective</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setObjective("all")}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                objective === "all"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              }`}
            >
              All themes
            </button>
            <button
              onClick={() => setObjective("improve")}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all flex items-center gap-2 ${
                objective === "improve"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Knowledge to improve
            </button>
          </div>
        </div>

        {/* Number of questions */}
        <div className="mb-4">
          <h3 className="text-sm font-semibold mb-2">Number of questions</h3>
          <div className="flex flex-wrap gap-2">
            {[5, 10, 20].map((num) => (
              <button
                key={num}
                onClick={() => {
                  setNumQuestions(num)
                  setCustomNum("")
                }}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                  numQuestions === num && !customNum
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                }`}
              >
                {num}
              </button>
            ))}
            <input
              type="number"
              placeholder="Custom"
              value={customNum}
              onChange={(e) => setCustomNum(e.target.value)}
              className="px-5 py-2 rounded-full font-medium text-sm bg-secondary text-secondary-foreground border border-transparent focus:border-primary outline-none w-36"
            />
          </div>
        </div>

        {/* Difficulty */}
        <div className="mb-4">
          <h3 className="text-sm font-semibold mb-2">Difficulty</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setDifficulty("easy")}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                difficulty === "easy"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              }`}
            >
              Easier
            </button>
            <button
              onClick={() => setDifficulty("medium")}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                difficulty === "medium"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              }`}
            >
              About the same
            </button>
            <button
              onClick={() => setDifficulty("hard")}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                difficulty === "hard"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              }`}
            >
              Harder
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 justify-end">
          <button
            onClick={onCancel}
            className="px-5 py-1.5 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-full font-medium text-xs transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleStart}
            className="px-5 py-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-medium text-xs transition-colors shadow-sm"
          >
            Ajouter des questions
          </button>
        </div>
        </div>
      </div>
    </div>
  )
}
