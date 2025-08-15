import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

function Layout({ children }) {
  return (
    <div className="container">
      <nav className="py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">Satori</Link>
        <div className="space-x-4 text-sm">
          <a href="#dlaczego" className="hover:underline">Dlaczego</a>
          <a href="#jak" className="hover:underline">Jak to działa</a>
          <a href="#mockupy" className="hover:underline">Podgląd</a>
          <a href="#formularz" className="hover:underline">Beta</a>
        </div>
      </nav>
      {children}
      <footer className="py-10 text-center text-sm text-slate-500">© {new Date().getFullYear()} Satori • Wersja beta</footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Layout>
      <Routes>
        <Route path="/" element={<App />} />
      </Routes>
    </Layout>
  </BrowserRouter>
)
