'use client'
import { useEffect } from 'react'
import Image from 'next/image'

import ContactInfo from '@/components/ContactInfo'
import { ScrollArea } from '@/components/ui/scroll-area'

export default function HomePage() {
  // Adiciona um efeito para garantir que o scroll funcione corretamente
  useEffect(() => {
    // Remover qualquer overflow: hidden que possa estar sendo aplicado ao body
    document.body.style.overflow = 'auto'
    document.documentElement.style.overflow = 'auto'

    // Habilitar rolagem suave para links de âncora
    const handleAnchorClick = (e: MouseEvent) => {
      const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href')
      if (href?.startsWith('#')) {
        e.preventDefault()
        const targetId = href.substring(1)
        const targetElement = document.getElementById(targetId)
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }

    // Adicionar event listeners para links de âncora
    const anchorLinks = document.querySelectorAll('a[href^="#"]')
    anchorLinks.forEach((link) => {
      link.addEventListener('click', handleAnchorClick as EventListener)
    })

    return () => {
      // Limpar event listeners
      anchorLinks.forEach((link) => {
        link.removeEventListener('click', handleAnchorClick as EventListener)
      })
    }
  }, [])

  return (
    <ScrollArea className="min-h-screen bg-background text-white px-5">
      {/* Hero Section - Em Breve */}
      <section className="relative py-20 overflow-hidden">
        {/* <h1 className="text-4xl font-bold mb-6">
          Bruvii - Soluções digitais para seu negócio
        </h1> */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-primary/5 blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/3 blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <Image
                src="/preview_logo_oficial_sem_fundo.png"
                alt="Bruvii Logo"
                width={200}
                height={200}
                className="w-auto h-32 md:h-40 object-contain"
                priority
              />
            </div>

            {/* Título Principal */}
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              BRUVII <br />
              <span className="text-primary">em breve</span>
            </h1>

            {/* Subtítulo */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light">
              Softwares & Tecnologia
            </p>

            {/* Card de Loading */}
            <div className="bg-card-background rounded-2xl p-8 md:p-12 border border-primary/20 shadow-2xl mb-12 max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
                Estamos Preparando Algo Incrível
              </h2>

              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Nossa nova plataforma está sendo desenvolvida com as mais
                modernas tecnologias.
                <br />
                Uma experiência digital revolucionária está chegando!
              </p>

              <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>

              <p className="text-muted-foreground">
                Transformamos <strong className="text-primary">ideias</strong>{' '}
                em realidade digital
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Entre em Contato
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Tem uma ideia em mente? Entre em contato conosco e vamos conversar
              sobre como podemos ajudar a transformar suas ideias em realidade
              digital.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-card-background rounded-lg p-8 border border-primary/20">
              <h3 className="text-2xl font-bold mb-6 text-center">
                Informações de Contato
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ContactInfo
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  }
                  title="Telefone"
                >
                  <a
                    href="tel:+5532999348092"
                    className="text-white hover:text-primary transition-colors"
                  >
                    +55 (32) 99934-8092
                  </a>
                </ContactInfo>

                <ContactInfo
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  }
                  title="Email"
                >
                  <a
                    href="mailto:contato@bruvii.com"
                    className="text-white hover:text-primary transition-colors"
                  >
                    contato@bruvii.com
                  </a>
                </ContactInfo>
              </div>

              <div className="mt-8 text-center">
                <h4 className="text-xl font-bold mb-4">Siga-nos</h4>
                <div className="flex justify-center">
                  <a
                    href="https://www.instagram.com/bruvii_softwares"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <svg
                      className="h-6 w-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background-secondary py-10 border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="text-2xl font-bold text-white">
                <span>B R U V I I</span>
                <div className="h-1 w-16 bg-primary mt-1"></div>
              </div>
              <p className="text-gray-400 mt-2">
                Transformando ideias em realidade digital
              </p>
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>
                &copy; {new Date().getFullYear()} BRUVII Softwares. Todos os
                direitos reservados.
              </p>
              <p className="mt-2">Desenvolvido com ❤️ pela equipe BRUVII</p>
            </div>
          </div>
        </div>
      </footer>
    </ScrollArea>
  )
}
