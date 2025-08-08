import React from 'react'
import { cn } from '../../lib/utils'

interface QuestionPaletteProps {
  questions: Array<{
    id: number
    status: 'unvisited' | 'answered' | 'marked'
  }>
  currentQuestion: number
  onSelectQuestion: (id: number) => void
}

const QuestionPalette: React.FC<QuestionPaletteProps> = ({ questions, currentQuestion, onSelectQuestion }) => {
  return (
    <div className="grid grid-cols-5 gap-2 p-4 bg-neutral-50 rounded-xl shadow-md">
      {questions.map((q) => (
        <button
          key={q.id}
          onClick={() => onSelectQuestion(q.id)}
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium',
            q.status === 'unvisited' && 'bg-neutral-200 text-neutral-700',
            q.status === 'answered' && 'bg-success text-white',
            q.status === 'marked' && 'bg-warning text-white',
            q.id === currentQuestion && 'ring-2 ring-primary'
          )}
        >
          {q.id}
        </button>
      ))}
    </div>
  )
}

export default QuestionPalette