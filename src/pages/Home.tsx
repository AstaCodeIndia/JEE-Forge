import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Upload, BarChart } from 'lucide-react'
import Button from '../components/ui/Button'

const Home: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-heading text-neutral-900 mb-6">
          JEE CBT Practice Platform
        </h1>
        <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
          Practice like a pro with our CBT-style tests for DPPs, No-Mercy, and Manthan sheets. Upload PDFs, take tests, and track your progress with a sleek dashboard!
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/register">
            <Button variant="primary">Get Started</Button>
          </Link>
          <Link to="/login">
            <Button variant="outline">Login</Button>
          </Link>
        </div>
      </motion.div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card"
        >
          <BookOpen className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-xl font-heading mb-2">CBT-Style Tests</h3>
          <p className="text-neutral-600">
            Experience JEE Main-like tests with a question palette, timer, and navigation, just like the real exam.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card"
        >
          <Upload className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-xl font-heading mb-2">PDF Upload</h3>
          <p className="text-neutral-600">
            Upload DPPs, No-Mercy, or Manthan sheets in PDF and convert them into interactive tests instantly.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="card"
        >
          <BarChart className="w-12 h-12 text-primary mb-4" />
          <h3 className="text-xl font-heading mb-2">Track Progress</h3>
          <p className="text-neutral-600">
            Monitor your performance with subject-wise and chapter-wise analytics, plus motivational messages!
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Home