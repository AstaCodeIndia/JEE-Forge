import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useToastStore } from '../../store/toast'

const Toaster: React.FC = () => {
  const { toasts, removeToast } = useToastStore()

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-4">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`p-4 rounded-xl shadow-md text-white ${
              toast.type === 'success' ? 'bg-success' :
              toast.type === 'error' ? 'bg-error' :
              toast.type === 'warning' ? 'bg-warning' : 'bg-info'
            }`}
          >
            <div className="flex items-center justify-between">
              <span>{toast.message}</span>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-4 text-white hover:text-neutral-200"
              >
                ✕
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default Toaster