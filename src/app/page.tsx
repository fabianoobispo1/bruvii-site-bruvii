'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function HomePage() {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'))
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-x-hidden">
      {/* Elementos de fundo animados */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-4 sm:top-20 sm:left-20 w-32 h-32 sm:w-64 sm:h-64 md:w-96 md:h-96 rounded-full bg-blue-500/10 blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-10 right-4 sm:bottom-20 sm:right-20 w-24 h-24 sm:w-48 sm:h-48 md:w-80 md:h-80 rounded-full bg-purple-500/10 blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-40 sm:h-40 md:w-64 md:h-64 rounded-full bg-teal-500/10 blur-3xl animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto w-full">
          {/* Logo */}
          <div className="mb-8 sm:mb-12 flex justify-center">
            <Image
              src="/preview_logo_oficial_sem_fundo.png"
              alt="BRUVII Logo"
              width={300}
              height={150}
              className="object-contain animate-fade-in w-48 h-24 sm:w-64 sm:h-32 md:w-80 md:h-40"
              priority
            />
          </div>

          {/* Título Principal */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent animate-fade-in">
            B R U V I I
          </h1>

          {/* Subtítulo */}
          <h2
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light mb-6 sm:mb-8 text-gray-300 animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            Softwares & Tecnologia
          </h2>

          {/* Mensagem Em Construção */}
          <div
            className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 md:p-12 border border-slate-700/50 shadow-2xl animate-fade-in max-w-full"
            style={{ animationDelay: '0.6s' }}
          >
            <div className="flex items-center justify-center mb-6">
              <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-400"></div>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 text-blue-400">
              Site em Construção
            </h3>

            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed">
              Estamos trabalhando duro para trazer algo incrível para você{dots}
              <br className="hidden sm:block" />
              <span className="block sm:inline">
                Nossa nova página estará disponível em breve!
              </span>
            </p>

            {/* Características em destaque */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="p-3 sm:p-4 bg-slate-700/30 rounded-lg border border-slate-600/50">
                <div className="text-blue-400 text-xl sm:text-2xl mb-2">💻</div>
                <h4 className="font-semibold mb-2 text-sm sm:text-base">
                  Desenvolvimento Web
                </h4>
                <p className="text-xs sm:text-sm text-gray-400">
                  Soluções modernas e responsivas
                </p>
              </div>

              <div className="p-3 sm:p-4 bg-slate-700/30 rounded-lg border border-slate-600/50">
                <div className="text-purple-400 text-xl sm:text-2xl mb-2">
                  📱
                </div>
                <h4 className="font-semibold mb-2 text-sm sm:text-base">
                  Apps Mobile
                </h4>
                <p className="text-xs sm:text-sm text-gray-400">
                  Aplicativos para iOS e Android
                </p>
              </div>

              <div className="p-3 sm:p-4 bg-slate-700/30 rounded-lg border border-slate-600/50 sm:col-span-2 lg:col-span-1">
                <div className="text-teal-400 text-xl sm:text-2xl mb-2">⚙️</div>
                <h4 className="font-semibold mb-2 text-sm sm:text-base">
                  Software Personalizado
                </h4>
                <p className="text-xs sm:text-sm text-gray-400">
                  Soluções sob medida
                </p>
              </div>
            </div>

            {/* Informações de Contato */}
            <div className="border-t border-slate-600/50 pt-6 sm:pt-8">
              <p className="text-gray-400 mb-4 text-sm sm:text-base">
                Entre em contato conosco:
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <a
                  href="mailto:contato@bruvii.com"
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm sm:text-base"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className="break-all">contato@bruvii.com</span>
                </a>

                <a
                  href="tel:+5532999348092"
                  className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm sm:text-base"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  +55 (32) 99934-8092
                </a>

                <a
                  href="https://www.instagram.com/bruvii_softwares"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors text-sm sm:text-base"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.689-.07-4.948 0-3.259.014-3.668.072-4.948.2-4.358 2.618-6.78 6.98-6.98 1.281-.058 1.689-.072 4.948-.072 3.259 0 3.668.014 4.948.072 4.354.2 6.782 2.618 6.979 6.98.059 1.28.073 1.689.073 4.948 0 3.259-.014 3.667-.072 4.947-.196 4.354-2.617 6.78-6.979 6.98-1.281.059-1.69.073-4.949.073zm0-5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.40z" />
                  </svg>
                  @bruvii_softwares
                </a>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            className="mt-8 sm:mt-12 text-gray-500 animate-fade-in text-center"
            style={{ animationDelay: '0.9s' }}
          >
            <p className="text-xs sm:text-sm">
              &copy; {new Date().getFullYear()} BRUVII Softwares. Todos os
              direitos reservados.
            </p>
            <p className="mt-2 text-xs sm:text-sm">
              Transformando ideias em realidade digital
            </p>
          </div>
        </div>
      </div>

      {/* Estilos CSS para animações */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
