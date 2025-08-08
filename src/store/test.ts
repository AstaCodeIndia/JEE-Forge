import { create } from 'zustand'
import { supabase } from '../lib/supabase'

interface Question {
  id: number
  text: string
  options: string[]
  correctAnswer: string
  image?: string
}

interface Test {
  id: string
  subject: string
  sheetType: string
  chapter: string
  sheetName: string
  questions: Question[]
  timeLimit: number
  questionsPerSection: number
  accuracy: number
  completion: number
}

interface TestState {
  tests: Test[]
  fetchTests: (userId: string) => Promise<void>
  addTest: (test: Test) => Promise<void>
  submitTest: (testId: string, answers: Record<number, string>, score: number) => Promise<void>
}

export const useTestStore = create<TestState>((set) => ({
  tests: [],
  fetchTests: async (userId) => {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('user_id', userId)
    if (error) throw error
    set({ tests: data })
  },
  addTest: async (test) => {
    const { error } = await supabase.from('tests').insert([test])
    if (error) throw error
    set((state) => ({ tests: [...state.tests, test] }))
  },
  submitTest: async (testId, answers, score) => {
    const { error } = await supabase
      .from('test_results')
      .insert([{ test_id: testId, answers, score }])
    if (error) throw error
  },
}))