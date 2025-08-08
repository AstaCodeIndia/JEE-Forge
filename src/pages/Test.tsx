import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTestStore } from '../store/test'
import QuestionPalette from '../components/ui/QuestionPalette'
import Button from '../components/ui/Button'
import { supabase } from '../lib/supabase'

const Test: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { tests, submitTest } = useTestStore()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [marked, setMarked] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(3600) // 1 hour in seconds

  const test = tests.find((t) => t.id === id)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer)
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }

  const handleMarkForReview = (questionId: number) => {
    setMarked((prev) => 
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    )
  }

  const handleSubmit = async () => {
    if (window.confirm('Are you sure you want to submit the test?')) {
      const score = calculateScore()
      await submitTest(id!, answers, score)
      navigate('/dashboard')
    }
  }

  const calculateScore = () => {
    let score = 0
    test?.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) score += 4
      else if (answers[q.id]) score -= 1
    })
    return score
  }

  if (!test) return <div>Test not found</div>

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="md:w-3/4"
      >
        <div className="card">
          <div className="flex justify-between mb-4">
            <h2 className="text-xl font-heading">{test.sheetName}</h2>
            <div className="text-lg font-medium text-error">{formatTime(timeLeft)}</div>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-medium mb-2">Question {currentQuestion + 1}</h3>
            <p className="text-neutral-700">{test.questions[currentQuestion].text}</p>
            {test.questions[currentQuestion].image && (
              <img
                src={test.questions[currentQuestion].image}
                alt="Question diagram"
                className="my-4 max-w-full rounded-lg"
              />
            )}
            <div className="space-y-2 mt-4">
              {test.questions[currentQuestion].options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(test.questions[currentQuestion].id, option)}
                  className={cn(
                    'block w-full text-left p-3 rounded-lg border',
                    answers[test.questions[currentQuestion].id] === option
                      ? 'bg-primary text-white'
                      : 'bg-neutral-50 text-neutral-700'
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleMarkForReview(test.questions[currentQuestion].id)}
              className="mt-4 text-warning hover:text-warning/80"
            >
              {marked.includes(test.questions[currentQuestion].id)
                ? 'Unmark for Review'
                : 'Mark for Review'}
            </button>
          </div>
          <div className="flex justify-between">
            <Button
              onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button
              onClick={() => setCurrentQuestion((prev) => Math.min(test.questions.length - 1, prev + 1))}
              disabled={currentQuestion === test.questions.length - 1}
            >
              Next
            </Button>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="md:w-1/4"
      >
        <QuestionPalette
          questions={test.questions.map((q) => ({
            id: q.id,
            status: answers[q.id] ? 'answered' : marked.includes(q.id) ? 'marked' : 'unvisited',
          }))}
          currentQuestion={test.questions[currentQuestion].id}
          onSelectQuestion={(id) => setCurrentQuestion(test.questions.findIndex((q) => q.id === id))}
        />
        <Button onClick={handleSubmit} variant="secondary" className="w-full mt-4">
          Submit Test
        </Button>
      </motion.div>
    </div>
  )
}

export default Test