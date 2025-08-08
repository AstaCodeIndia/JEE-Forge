import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload } from 'lucide-react'
import Button from '../components/ui/Button'
import { useTestStore } from '../store/test'
import { useToastStore } from '../store/toast'
import * as pdfjs from 'pdfjs-dist'

pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.7.432/pdf.worker.min.mjs'

const Upload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null)
  const [subject, setSubject] = useState('')
  const [sheetType, setSheetType] = useState('')
  const [chapter, setChapter] = useState('')
  const [sheetName, setSheetName] = useState('')
  const [timeLimit, setTimeLimit] = useState(60)
  const [questionsPerSection, setQuestionsPerSection] = useState(10)
  const { addTest } = useTestStore()
  const { addToast } = useToastStore()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0])
    }
  }

  const parsePDF = async (file: File) => {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjs.getDocument(arrayBuffer).promise
    const questions: Array<{ id: number; text: string; options: string[]; correctAnswer: string; image?: string }> = []
    
    // Simplified PDF parsing logic (assumes structured format)
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum)
      const textContent = await page.getTextContent()
      const text = textContent.items.map((item: any) => item.str).join(' ')
      
      // Mock parsing logic (replace with actual PDF parsing)
      const questionMatch = text.match(/Q\d+\.\s(.+?)(A\.\s.+?)(B\.\s.+?)(C\.\s.+?)(D\.\s.+?)(Correct Answer:\s.+)/)
      if (questionMatch) {
        questions.push({
          id: questions.length + 1,
          text: questionMatch[1],
          options: [questionMatch[2], questionMatch[3], questionMatch[4], questionMatch[5]],
          correctAnswer: questionMatch[6].replace('Correct Answer: ', ''),
        })
      }
    }
    return questions
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !subject || !sheetType || !chapter || !sheetName) {
      addToast({ message: 'Please fill all fields and upload a PDF', type: 'error' })
      return
    }

    try {
      const questions = await parsePDF(file)
      await addTest({
        id: Date.now().toString(),
        subject,
        sheetType,
        chapter,
        sheetName,
        questions,
        timeLimit,
        questionsPerSection,
        accuracy: 0,
        completion: 0,
      })
      addToast({ message: 'Test created successfully!', type: 'success' })
      setFile(null)
      setSubject('')
      setSheetType('')
      setChapter('')
      setSheetName('')
    } catch (error) {
      addToast({ message: 'Failed to create test', type: 'error' })
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card max-w-2xl mx-auto"
      >
        <h1 className="text-2xl font-heading mb-6">Upload Practice Sheet</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary"
            >
              <option value="">Select Subject</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">Sheet Type</label>
            <select
              value={sheetType}
              onChange={(e) => setSheetType(e.target.value)}
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary"
            >
              <option value="">Select Sheet Type</option>
              <option value="DPP">DPP</option>
              <option value="No-Mercy">No-Mercy</option>
              <option value="Manthan">Manthan</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">Chapter</label>
            <input
              type="text"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">Sheet Name & Number</label>
            <input
              type="text"
              value={sheetName}
              onChange={(e) => setSheetName(e.target.value)}
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">Time Limit (minutes)</label>
            <input
              type="number"
              value={timeLimit}
              onChange={(e) => setTimeLimit(Number(e.target.value))}
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">Questions per Section</label>
            <input
              type="number"
              value={questionsPerSection}
              onChange={(e) => setQuestionsPerSection(Number(e.target.value))}
              className="mt-1 block w-full rounded-md border-neutral-300 shadow-sm focus:border-primary focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">Upload PDF</label>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="mt-1 block w-full text-neutral-700"
            />
          </div>
          <Button type="submit" className="w-full">
            <Upload className="w-5 h-5 mr-2" />
            Upload and Create Test
          </Button>
        </form>
      </motion.div>
    </div>
  )
}

export default Upload