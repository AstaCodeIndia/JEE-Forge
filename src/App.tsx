import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from './components/ui/Toaster'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Test from './pages/Test'
import Upload from './pages/Upload'
import Login from './pages/Login'
import Register from './pages/Register'
import Navbar from './components/layouts/Navbar'
import Footer from './components/layouts/Footer'

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/test/:id" element={<Test />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}

export default App