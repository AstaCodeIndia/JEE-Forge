import React, { useEffect } from 'react'
import { useAuthStore } from '../store/auth'
import { useTestStore } from '../store/test'
import ProgressBar from '../components/ui/ProgressBar'
import { motion } from 'framer-motion'
import { supabase } from '../lib/supabase'

const motivationalMessages = [
  'Bhai, Physics me to aag laga di!',
  'Bas thoda aur mehnat, rank tumhari pakki!',
  'Chemistry ko to tu boss bana dega!',
  'Maths me dum hai, chal continue rakh!',
]

const Dashboard: React.FC = () => {
  const { user } = useAuthStore()
  const { tests, fetchTests } = useTestStore()

  useEffect(() => {
    if (user) {
      fetchTests(user.id)
    }
  }, [user, fetchTests])

  const getRandomMessage = () => {
    return motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)]
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-heading text-neutral-900 mb-6">
          Welcome, {user?.email || 'Student'}!
        </h1>
        <p className="text-lg text-neutral-600 mb-8">{getRandomMessage()}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card"
        >
          <h2 className="text-xl font-heading mb-4">Subject-Wise Progress</h2>
          <ProgressBar label="Physics" value={75} max={100} />
          <ProgressBar label="Chemistry" value={60} max={100} />
          <ProgressBar label="Mathematics" value={85} max={100} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card"
        >
          <h2 className="text-xl font-heading mb-4">Recent Tests</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-neutral-600">
                  <th className="pb-2">Sheet</th>
                  <th className="pb-2">Accuracy</th>
                  <th className="pb-2">Completion</th>
                </tr>
              </thead>
              <tbody>
                {tests.map((test) => (
                  <tr key={test.id} className="border-t border-neutral-200">
                    <td className="py-2">{test.sheetName}</td>
                    <td className="py-2">{test.accuracy}%</td>
                    <td className="py-2">{test.completion}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard