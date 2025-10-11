"use client"

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownContentProps {
  content: string
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Headings
          h1: ({ node, ...props }) => (
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4 mt-6" {...props} />
          ),
          h2: ({ node, ...props }) => (
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 mt-5" {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2 mt-4" {...props} />
          ),
          h4: ({ node, ...props }) => (
            <h4 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-2 mt-3" {...props} />
          ),
        
        // Paragraphs
        p: ({ node, ...props }) => (
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 mb-3" {...props} />
        ),
        
        // Lists
        ul: ({ node, ...props }) => (
          <ul className="list-disc list-inside space-y-1 mb-3 text-slate-700 dark:text-slate-300" {...props} />
        ),
        ol: ({ node, ...props }) => (
          <ol className="list-decimal list-inside space-y-1 mb-3 text-slate-700 dark:text-slate-300" {...props} />
        ),
        li: ({ node, ...props }) => (
          <li className="text-sm leading-relaxed ml-2" {...props} />
        ),
        
        // Code blocks
        code: ({ node, inline, className, children, ...props }: any) => {
          const match = /language-(\w+)/.exec(className || '')
          return inline ? (
            <code
              className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 text-blue-600 dark:text-blue-400 rounded text-xs font-mono"
              {...props}
            >
              {children}
            </code>
          ) : (
            <code
              className="block p-3 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-mono overflow-x-auto mb-3 text-slate-800 dark:text-slate-200"
              {...props}
            >
              {children}
            </code>
          )
        },
        
        // Blockquotes
        blockquote: ({ node, ...props }) => (
          <blockquote
            className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 py-2 my-3 bg-blue-50 dark:bg-blue-900/20 italic text-slate-700 dark:text-slate-300"
            {...props}
          />
        ),
        
        // Links
        a: ({ node, ...props }) => (
          <a
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            target="_blank"
            rel="noopener noreferrer"
            {...props}
          />
        ),
        
        // Strong (bold)
        strong: ({ node, ...props }) => (
          <strong className="font-bold text-slate-800 dark:text-slate-100" {...props} />
        ),
        
        // Emphasis (italic)
        em: ({ node, ...props }) => (
          <em className="italic text-slate-700 dark:text-slate-300" {...props} />
        ),
        
        // Tables
        table: ({ node, ...props }) => (
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full border border-slate-300 dark:border-slate-700" {...props} />
          </div>
        ),
        thead: ({ node, ...props }) => (
          <thead className="bg-slate-100 dark:bg-slate-800" {...props} />
        ),
        th: ({ node, ...props }) => (
          <th className="px-4 py-2 text-left text-sm font-semibold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700" {...props} />
        ),
        td: ({ node, ...props }) => (
          <td className="px-4 py-2 text-sm text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700" {...props} />
        ),
        
        // Horizontal rule
        hr: ({ node, ...props }) => (
          <hr className="my-6 border-slate-300 dark:border-slate-700" {...props} />
        ),
      }}
    >
      {content}
    </ReactMarkdown>
    </div>
  )
}
