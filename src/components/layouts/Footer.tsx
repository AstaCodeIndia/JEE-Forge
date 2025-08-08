import React from 'react'
import { Link } from 'react-router-dom'

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-heading mb-4">JEE CBT Practice</h3>
            <p className="text-neutral-300">
              Your ultimate platform for JEE preparation with CBT-style tests, DPPs, and more.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-heading mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-neutral-300 hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-neutral-300 hover:text-primary">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/upload" className="text-neutral-300 hover:text-primary">
                  Upload
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-heading mb-4">Contact</h3>
            <p className="text-neutral-300">Email: support@jeecbt.in</p>
            <p className="text-neutral-300">Phone: +91 123 456 7890</p>
          </div>
        </div>
        <div className="mt-8 text-center text-neutral-400">
          &copy; {new Date().getFullYear()} JEE CBT Practice. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer