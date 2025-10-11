"use client"

import { useState, useEffect } from "react"
import { MarkdownContent } from "@/components/markdown-content"
import { KeywordCloud } from "@/components/keyword-cloud"
import { ConceptSidebar } from "@/components/concept-sidebar"
import { ArrowLeft, Play, Download, FileText, ExternalLink, Sparkles, Brain, BookOpen } from "lucide-react"
import type { ResultData } from "@/app/page"

interface ResultsDisplayProps {
  question: string
  data: ResultData
  onStartQuiz: () => void
  onReset: () => void
}

export function ResultsDisplay({ question, data, onStartQuiz, onReset }: ResultsDisplayProps) {
  const [showContent, setShowContent] = useState(false)
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null)
  const [selectedConceptData, setSelectedConceptData] = useState<{ name: string; description: string; relevance: number } | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const handleKeywordClick = (keyword: string) => {
    setSelectedConcept(keyword)
    
    // Find concept data from API response if available
    const conceptInfo = data.concepts?.find(c => 
      c.name.toLowerCase().includes(keyword.toLowerCase()) || 
      keyword.toLowerCase().includes(c.name.toLowerCase())
    )
    
    setSelectedConceptData(conceptInfo || null)
  }

  const handleCloseSidebar = () => {
    setSelectedConcept(null)
    setSelectedConceptData(null)
  }

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Fixed header */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/98 dark:bg-slate-900/98 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-2.5">
          <div className="flex items-center justify-between">
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium text-sm group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:transform group-hover:-translate-x-1 transition-transform" />
              New question
            </button>
            
            <div className="flex items-center gap-2 flex-1 max-w-2xl mx-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 flex-shrink-0">Q:</p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">{question}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/98 dark:bg-slate-900/98 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-2">
          <div className="text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Powered by AI • NASA Scientific Data • BioStar
            </p>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="pt-3 pb-16 px-4">
        <div className="max-w-5xl mx-auto space-y-6">
          {showContent && (
            <>
              {/* AI Summary Section */}
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                    AI Summary
                  </h2>
                </div>
                <div className="markdown-content">
                  <MarkdownContent content={data.summary} />
                </div>
              </div>

              {/* Keyword Cloud Section */}
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                    Key Concepts
                  </h2>
                </div>
                <div className="min-h-[300px]">
                  <KeywordCloud keywords={data.keywords} onKeywordClick={handleKeywordClick} />
                </div>
              </div>

              {/* Sources Section */}
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                    Sources
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {data.sources.map((source, index) => (
                    <a
                      key={index}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 bg-slate-50 dark:bg-slate-700/50 hover:bg-blue-50 dark:hover:bg-slate-700 transition-all shadow-sm hover:shadow-md"
                    >
                      <div className="flex items-start gap-3">
                        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1">
                            {source.title}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{source.description}</p>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* PDF Download Section */}
              {/* <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2">Résumé complet en PDF</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      Téléchargez le résumé détaillé de votre recherche sur la biologie spatiale avec toutes les informations essentielles.
                    </p>
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium text-sm transition-colors shadow-sm hover:shadow-md">
                      <Download className="w-4 h-4" />
                      Télécharger le PDF
                    </button>
                  </div>
                </div>
              </div> */}

              {/* Quiz CTA */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 border border-blue-200 dark:border-blue-800 rounded-lg p-8 text-center shadow-sm">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                  Testez vos connaissances
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
                  Prêt à voir ce que vous avez appris ? Répondez à notre quiz interactif et obtenez un retour instantané.
                </p>
                <button
                  onClick={onStartQuiz}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-sm transition-all shadow-sm hover:shadow-md"
                >
                  <Play className="w-4 h-4" />
                  Commencer le quiz
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      
      {/* Popup modal for concept details */}
      <ConceptSidebar 
        concept={selectedConcept} 
        conceptData={selectedConceptData}
        onClose={handleCloseSidebar} 
      />
    </div>
  )
}