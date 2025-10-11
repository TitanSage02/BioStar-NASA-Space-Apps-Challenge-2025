"use client"

import { useState } from "react"
import { QuestionInput } from "@/components/question-input"
import { ResultsDisplay } from "@/components/results-display"
import { QuizModule } from "@/components/quiz-module"
import { QuizResults } from "@/components/quiz-results"
import { FloatingBubbles } from "@/components/floating-bubbles"
import { QuizConfig, type QuizConfig as QuizConfigType } from "@/components/quiz-config"
import { LoadingOverlay } from "@/components/loading-overlay"
import { ErrorDisplay } from "@/components/error-display"

type AppState = "input" | "results" | "quiz-config" | "quiz" | "quiz-results" | "error"

export interface ResultData {
  summary: string
  keywords: Array<{ text: string; importance: number }>
  themes: Array<{ title: string; description: string; content: string }>
  sources: Array<{ title: string; url: string; description: string }>
  concepts?: Array<{ name: string; description: string; relevance: number }>
}

export interface QuizData {
  questions: Array<{
    question: string
    options: string[]
    correctAnswer: number
    explanation?: string
  }>
}

export default function BioStarPage() {
  const [appState, setAppState] = useState<AppState>("input")
  const [question, setQuestion] = useState("")
  const [resultData, setResultData] = useState<ResultData | null>(null)
  const [quizData, setQuizData] = useState<QuizData | null>(null)
  const [score, setScore] = useState({ correct: 0, incorrect: 0, unanswered: 0, total: 0 })
  const [quizConfig, setQuizConfig] = useState<QuizConfigType | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorDetails, setErrorDetails] = useState<{ message: string; details?: string } | null>(null)

  const handleQuestionSubmit = async (userQuestion: string) => {
    setQuestion(userQuestion)
    setIsLoading(true) // Show loading overlay

    try {
      // Call FastAPI backend
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
      
      const response = await fetch(`${API_URL}/api/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: userQuestion,
          max_results: 3
        }),
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json()

      const transformedResultData: ResultData = {
        summary: data.answer,
        keywords: data.concepts.map((concept: any, index: number) => ({
          text: concept.name, // Full concept name (no truncation)
          importance: concept.relevance || (1 - index * 0.1)
        })),
        themes: data.concepts.slice(0, 3).map((concept: any) => ({
          title: concept.name, // Full concept name
          description: "Key scientific concept",
          content: concept.description || "Detailed analysis based on scientific documents."
        })),
        sources: data.sources.map((source: string) => ({
          title: source,
          url: `${API_URL}/api/pdf/${encodeURIComponent(source)}`, // Link to PDF endpoint
          description: "Scientific source extracted from NASA documents"
        })),
        concepts: data.concepts || [] // Store full concept data for popup
      }

      setResultData(transformedResultData)
      setIsLoading(false)
      setAppState("results")

      // Generate quiz from the answer context
      const quizResponse = await fetch(`${API_URL}/api/quiz/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          context: data.answer,
          difficulty: 'medium',
          num_questions: 5
        }),
      })

      if (quizResponse.ok) {
        const quizData = await quizResponse.json()
        setQuizData(quizData)
      }
      
    } catch (error) {
      console.error('Error calling API:', error)
      setIsLoading(false)
      
      // Determine error type
      let errorMessage = "The backend server is not responding."
      let errorDetail = ""
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        errorMessage = "Unable to connect to the backend server."
        errorDetail = "Check if the FastAPI server is running"
      } else if (error instanceof Error) {
        errorMessage = "An error occurred while communicating with the backend."
        errorDetail = error.message
      }
      
      setErrorDetails({
        message: errorMessage,
        details: errorDetail
      })
      setAppState("error")
    }
  }

  const handleRetry = () => {
    if (question) {
      handleQuestionSubmit(question)
    }
  }

  const handleStartQuiz = () => {
    setAppState("quiz-config")
  }

  const handleQuizConfigStart = (config: QuizConfigType) => {
    setQuizConfig(config)
    setAppState("quiz")
  }

  const handleQuizComplete = (correct: number, incorrect: number, unanswered: number) => {
    setScore({ correct, incorrect, unanswered, total: quizData?.questions.length || 0 })
    setAppState("quiz-results")
  }

  const handleQuizAnalyze = () => {
    setAppState("results")
  }

  const handleQuizReview = () => {
    setAppState("quiz")
  }

  const handleNewQuestionFromQuiz = () => {
    setAppState("input")
    setQuestion("")
    setResultData(null)
    setQuizData(null)
    setScore({ correct: 0, incorrect: 0, unanswered: 0, total: 0 })
    setQuizConfig(null)
  }

  const handleReset = () => {
    setAppState("input")
    setQuestion("")
    setResultData(null)
    setQuizData(null)
    setScore({ correct: 0, incorrect: 0, unanswered: 0, total: 0 })
    setQuizConfig(null)
    setErrorDetails(null)
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Decorative floating bubbles */}
      <FloatingBubbles />

      {/* Loading overlay during API calls */}
      {isLoading && <LoadingOverlay message="Searching..." />}

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        {appState === "input" && <QuestionInput onSubmit={handleQuestionSubmit} />}

        {appState === "results" && resultData && (
          <ResultsDisplay
            question={question}
            data={resultData}
            onStartQuiz={handleStartQuiz}
            onReset={handleReset}
          />
        )}

        {appState === "error" && errorDetails && (
          <ErrorDisplay
            message={errorDetails.message}
            details={errorDetails.details}
            onRetry={handleRetry}
            onReset={handleReset}
          />
        )}

        {appState === "quiz-config" && (
          <QuizConfig onStart={handleQuizConfigStart} onCancel={() => setAppState("input")} />
        )}

        {appState === "quiz" && quizData && (
          <QuizModule data={quizData} onComplete={handleQuizComplete} onBack={() => setAppState("quiz-config")} />
        )}

        {appState === "quiz-results" && (
          <QuizResults
            correct={score.correct}
            incorrect={score.incorrect}
            unanswered={score.unanswered}
            total={score.total}
            onAnalyze={handleQuizAnalyze}
            onReview={handleQuizReview}
            onNewQuestion={handleNewQuestionFromQuiz}
          />
        )}
      </div>
    </div>
  )
}
