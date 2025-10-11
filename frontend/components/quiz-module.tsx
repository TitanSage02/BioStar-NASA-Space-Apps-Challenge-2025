"use client"

import { useState } from "react"
import { Check, X, Share2 } from "lucide-react"
import type { QuizData } from "@/app/page"

interface QuizModuleProps {
  data: QuizData
  onComplete: (correct: number, incorrect: number, unanswered: number) => void
  onBack: () => void
}

export function QuizModule({ data, onComplete, onBack }: QuizModuleProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [answers, setAnswers] = useState<Array<number | null>>(new Array(data.questions.length).fill(null))

  const question = data.questions[currentQuestion]
  const isLastQuestion = currentQuestion === data.questions.length - 1

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return
    setSelectedAnswer(index)
  }

  const handleNext = () => {
    if (!showFeedback && selectedAnswer !== null) {
      // First click: show feedback
      setShowFeedback(true)
      return
    }

    // Second click or after feedback: move to next question
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedAnswer
    setAnswers(newAnswers)

    if (isLastQuestion) {
      let correct = 0
      let incorrect = 0
      let unanswered = 0

      newAnswers.forEach((answer, index) => {
        if (answer === null) {
          unanswered++
        } else if (answer === data.questions[index].correctAnswer) {
          correct++
        } else {
          incorrect++
        }
      })

      onComplete(correct, incorrect, unanswered)
    } else {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer(answers[currentQuestion + 1])
      setShowFeedback(false)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
      setSelectedAnswer(answers[currentQuestion - 1])
      setShowFeedback(false)
    }
  }

  const isCorrect = selectedAnswer === question.correctAnswer

  return (
    <div className="relative h-screen flex flex-col bg-slate-50 dark:bg-slate-900">
      {/* Fixed footer */}
      <div className="flex-shrink-0 bg-white/98 dark:bg-slate-900/98 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-1.5">
          <div className="text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Powered by AI • NASA Scientific Data • BioStar
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-4 py-3 overflow-hidden">
        {/* Header with back and share buttons */}
        <div className="flex items-center justify-between mb-2 flex-shrink-0">
          <button onClick={onBack} className="p-1.5 hover:bg-secondary rounded-lg transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="p-1.5 hover:bg-secondary rounded-lg transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="mb-3 flex-shrink-0">
          <div className="flex items-center justify-end mb-1.5">
            <span className="text-xs font-medium text-muted-foreground">
              {currentQuestion + 1}/{data.questions.length}
            </span>
          </div>
          <div className="flex gap-1">
            {data.questions.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  index <= currentQuestion ? "bg-primary" : "bg-secondary"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-card shadow-lg border border-border rounded-lg p-3 md:p-4 overflow-y-auto">
          {/* Question number and text */}
          <div className="mb-3 flex-shrink-0">
            <div className="text-xs font-medium text-muted-foreground mb-1.5">{currentQuestion + 1}. Logic:</div>
            <h3 className="text-sm md:text-base font-semibold leading-relaxed">{question.question}</h3>
          </div>

        {/* Answer options */}
        <div className="space-y-1.5 mb-3 flex-shrink-0">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index
            const isCorrectAnswer = index === question.correctAnswer
            const showCorrect = showFeedback && isCorrectAnswer
            const showIncorrect = showFeedback && isSelected && !isCorrectAnswer

            const optionLabel = String.fromCharCode(65 + index) // A, B, C, D...

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showFeedback}
                className={`w-full text-left p-3 rounded-lg transition-all text-sm ${
                  showCorrect
                    ? "bg-green-50 border border-green-500 shadow-sm"
                    : showIncorrect
                      ? "bg-red-50 border border-red-500 shadow-sm"
                      : isSelected
                        ? "bg-primary/5 border border-primary shadow-sm"
                        : "bg-secondary/50 border border-transparent hover:border-primary/30 hover:shadow-sm"
                } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                <div className="flex items-center justify-between">
                  <span>
                    <span className="font-semibold mr-2">{optionLabel}.</span>
                    {option}
                  </span>
                  {showCorrect && <Check className="w-4 h-4 text-green-600 flex-shrink-0" />}
                  {showIncorrect && <X className="w-4 h-4 text-red-600 flex-shrink-0" />}
                </div>
              </button>
            )
          })}
        </div>

        {showFeedback && (
          <div
            className={`p-3 rounded-lg mb-3 flex-shrink-0 animate-in fade-in slide-in-from-top-2 duration-300 ${
              isCorrect ? "bg-green-50 border border-green-500" : "bg-red-50 border border-red-500"
            }`}
          >
            <p className={`font-semibold mb-1.5 text-xs ${isCorrect ? "text-green-700" : "text-red-700"}`}>
              {isCorrect ? "Correct!" : "Incorrect"}
            </p>
            <p className="text-gray-700 text-xs leading-relaxed">
              {isCorrect
                ? question.explanation || "Excellent answer! You understood this space biology concept well."
                : question.explanation ||
                  `The correct answer is: ${question.options[question.correctAnswer]}. This question tests your understanding of fundamental principles of space biology.`}
            </p>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between items-center mt-auto pt-3 flex-shrink-0">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-4 py-1.5 bg-secondary hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed text-secondary-foreground rounded-full font-medium text-xs transition-colors"
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className="px-5 py-1.5 bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground text-primary-foreground rounded-full font-medium text-xs transition-all shadow-sm disabled:shadow-none"
          >
            {showFeedback ? (isLastQuestion ? "Finish" : "Next") : "Submit"}
          </button>
        </div>
      </div>
      </div>
    </div>
  )
}
