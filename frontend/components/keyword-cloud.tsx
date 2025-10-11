"use client"

import { useEffect, useState } from "react"

interface Keyword {
  text: string
  importance: number
}

interface KeywordCloudProps {
  keywords: Keyword[]
  onKeywordClick?: (keyword: string) => void
}

export function KeywordCloud({ keywords, onKeywordClick }: KeywordCloudProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleClick = (keyword: string) => {
    onKeywordClick?.(keyword)
  }

  return (
    <div className="flex flex-wrap gap-4 justify-center items-center py-8">
      {keywords.map((keyword, index) => {
        const size = Math.max(keyword.importance * 10, 30) 
        const delay = index * 100
        const colors = [
          "text-primary",
          "text-accent",
          "text-chart-3",
          "text-chart-4",
          "text-chart-5",
          "text-purple-500",
          "text-cyan-500",
        ]
        const color = colors[index % colors.length]

        return (
          <button
            key={`${keyword.text}-${index}`}
            onClick={() => handleClick(keyword.text)}
            className={`float-animation ${color} font-bold cursor-pointer hover:scale-110 transition-transform px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 whitespace-normal text-center break-words max-w-xs`}
            style={{
              fontSize: `${size}px`,
              animationDelay: `${delay}ms`,
              animationDuration: `${5 + Math.random() * 3}s`,
              lineHeight: '1.2',
            }}
          >
            {keyword.text}
          </button>
        )
      })}
    </div>
  )
}
