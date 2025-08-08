import React from 'react'
import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number
  max: number
  label: string
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, max, label }) => {
  const percentage = (value / max) * 100

  return (
    <div className="space-y-2">
      <div className="flex justify-between">
        <span className="text-sm font-medium text-neutral-700">{label}</span>
        <span className="text-sm font-medium text-neutral-700">{percentage.toFixed(1)}%</span>
      </div>
      <div className="w-full bg-neutral-200 rounded-full h-2.5">
        <motion.div
          className="bg-primary h-2.5 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  )
}

export default ProgressBar