'use client'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    // Adiciona classe ao body se o Navbar for fixo
    document.body.classList.add('has-fixed-nav')

    return () => {
      document.body.classList.remove('has-fixed-nav')
    }
  }, [])

  return (
    <nav className="bg-[var(--background)] border-b border-[var(--primary)]/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <div className="text-3xl font-bold text-white">
            <span>B R U V I I</span>
            <div className="h-1 w-20 bg-[var(--primary)] mt-1"></div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-[var(--primary)] transition-colors">
            Início
          </a>
          <a
            href="#services"
            className="hover:text-[var(--primary)] transition-colors"
          >
            Serviços
          </a>
          <a
            href="#about"
            className="hover:text-[var(--primary)] transition-colors"
          >
            Sobre
          </a>
          <a
            href="#projects"
            className="hover:text-[var(--primary)] transition-colors"
          >
            Projetos
          </a>
          <a
            href="#contact"
            className="hover:text-[var(--primary)] transition-colors"
          >
            Contato
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 space-y-3 pb-3">
          <a
            href="#"
            className="block hover:text-[var(--primary)] transition-colors"
          >
            Início
          </a>
          <a
            href="#services"
            className="block hover:text-[var(--primary)] transition-colors"
          >
            Serviços
          </a>
          <a
            href="#about"
            className="block hover:text-[var(--primary)] transition-colors"
          >
            Sobre
          </a>
          <a
            href="#projects"
            className="block hover:text-[var(--primary)] transition-colors"
          >
            Projetos
          </a>
          <a
            href="#contact"
            className="block hover:text-[var(--primary)] transition-colors"
          >
            Contato
          </a>
        </div>
      )}
    </nav>
  )
}
