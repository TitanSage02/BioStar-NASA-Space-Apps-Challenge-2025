"use client"

import type React from "react"
import { useState } from "react"
import { Dna } from "lucide-react"

interface QuestionInputProps {
  onSubmit: (question: string) => void
}

export function QuestionInput({ onSubmit }: QuestionInputProps) {
  const [question, setQuestion] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return

    setIsLoading(true)
    await onSubmit(question)
    setIsLoading(false)
  }

  return (
    <div className="max-w-5xl mx-auto text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-12 md:mb-16">
        {/* Logo and title */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="relative">
            <Dna className="w-10 h-10 md:w-12 md:h-12 text-blue-600" strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl md:text-5xl font-medium bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            BioStar
          </h1>
        </div>

        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 text-balance max-w-3xl mx-auto leading-normal mb-3">
          Explore space biology with AI
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-500 max-w-2xl mx-auto">
          Ask your questions and get detailed answers based on scientific data
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto mb-10">
        <div className="relative">
          <div className="flex gap-2 items-center bg-white dark:bg-slate-800 shadow-md border border-slate-200 dark:border-slate-700 rounded-full p-2 hover:shadow-lg transition-shadow duration-200">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask your question about space biology..."
              className="flex-1 px-5 py-3 bg-transparent text-base placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !question.trim()}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500 text-white rounded-full font-medium text-sm transition-all duration-200 shadow-sm hover:shadow disabled:shadow-none"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Searching...</span>
                </div>
              ) : (
                "Search"
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Suggestion chips */}
      <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
        <button
          onClick={() => setQuestion("Should we modify the genome for space?")}
          className="px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm font-normal transition-all duration-200 shadow-sm hover:shadow"
        >
          Space genome modification
        </button>
        <button
          onClick={() => setQuestion("Link between microbiota and space immunity")}
          className="px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm font-normal transition-all duration-200 shadow-sm hover:shadow"
        >
          Microbiota and immunity
        </button>
        <button
          onClick={() => setQuestion("Consensus on microgravity effects")}
          className="px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm font-normal transition-all duration-200 shadow-sm hover:shadow"
        >
          Microgravity effects
        </button>
        <button
          onClick={() => setQuestion("Timeline of space biology")}
          className="px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm font-normal transition-all duration-200 shadow-sm hover:shadow"
        >
          Historical timeline
        </button>
        <button
          onClick={() => setQuestion("Débat sur la colonisation de Mars")}
          className="px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm font-normal transition-all duration-200 shadow-sm hover:shadow"
        >
          Colonisation de Mars
        </button>
      </div>
    </div>
  )
}
