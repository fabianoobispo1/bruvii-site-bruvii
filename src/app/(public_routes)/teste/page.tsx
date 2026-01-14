'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'

import Navbar from '@/components/Navbar'
import ServiceCard from '@/components/ServiceCard'
import ProjectCard from '@/components/ProjectCard'
import ContactInfo from '@/components/ContactInfo'
import { ScrollArea } from '@/components/ui/scroll-area'
import FaleConoscoForm from '@/components/forms/fale-conosco-form'

export default function HomePage() {
  // Estado para a nuvem de palavras
  const [wordCloud, setWordCloud] = useState<
    Array<{
      word: string
      top: number
      left: number
      fontSize: string
      color: string
      opacity: number
    }>
  >([])

  // Gerar nuvem de palavras aleatória
  useEffect(() => {
    const words = ['inovação', 'eficiência', 'confiabilidade', 'escalabilidade']
    const fontSizes = ['text-2xl', 'text-3xl', 'text-4xl']
    const fontSizeValues = {
      'text-2xl': { width: 16, height: 32 },
      'text-3xl': { width: 20, height: 38 },
      'text-4xl': { width: 24, height: 45 },
    }
    const colors = [
      'text-primary',
      'text-blue-500',
      'text-purple-500',
      'text-cyan-500',
      'text-indigo-500',
      'text-violet-500',
    ]

    // Função para verificar se duas palavras se sobrepõem com margem maior
    const isOverlapping = (
      word1: any,
      word2: any,
      containerWidth: number,
      containerHeight: number,
    ) => {
      const padding = 30 // Espaço maior entre palavras

      // Calcula as dimensões reais baseadas no tamanho da fonte
      const word1Dims =
        fontSizeValues[word1.fontSize as keyof typeof fontSizeValues]
      const word2Dims =
        fontSizeValues[word2.fontSize as keyof typeof fontSizeValues]

      const word1Width = word1.word.length * word1Dims.width
      const word1Height = word1Dims.height
      const word2Width = word2.word.length * word2Dims.width
      const word2Height = word2Dims.height

      // Converte porcentagens para pixels
      const word1Left = (word1.left * containerWidth) / 100
      const word1Top = (word1.top * containerHeight) / 100
      const word2Left = (word2.left * containerWidth) / 100
      const word2Top = (word2.top * containerHeight) / 100

      // Verifica sobreposição em ambos os eixos
      const horizontalOverlap = !(
        word1Left + word1Width + padding < word2Left ||
        word2Left + word2Width + padding < word1Left
      )

      const verticalOverlap = !(
        word1Top + word1Height + padding < word2Top ||
        word2Top + word2Height + padding < word1Top
      )

      return horizontalOverlap && verticalOverlap
    }

    const generateWordCloud = () => {
      const containerWidth = 800 // Largura aproximada do container
      const containerHeight = 320 // Altura do container (h-80 = 320px)
      const placedWords: any[] = []
      const maxAttempts = 100

      for (const word of words) {
        let placed = false
        let attempts = 0

        while (!placed && attempts < maxAttempts) {
          const fontSize =
            fontSizes[Math.floor(Math.random() * fontSizes.length)]
          const dims = fontSizeValues[fontSize as keyof typeof fontSizeValues]
          const wordWidth = word.length * dims.width

          // Limita a posição para garantir que a palavra não saia da área
          const maxLeft = 100 - (wordWidth / containerWidth) * 100 - 5
          const maxTop = 100 - (dims.height / containerHeight) * 100 - 5

          const candidate = {
            word,
            top: Math.random() * Math.max(maxTop - 10, 50) + 5,
            left: Math.random() * Math.max(maxLeft - 10, 50) + 5,
            fontSize,
            color: colors[Math.floor(Math.random() * colors.length)],
            opacity: Math.random() * 0.3 + 0.65,
          }

          // Verifica se sobrepõe com palavras já colocadas
          const hasOverlap = placedWords.some((placedWord) =>
            isOverlapping(
              candidate,
              placedWord,
              containerWidth,
              containerHeight,
            ),
          )

          if (!hasOverlap) {
            placedWords.push(candidate)
            placed = true
          }

          attempts++
        }

        // Se não conseguir posicionar, não adiciona a palavra
        if (!placed) {
          console.warn(`Não foi possível posicionar a palavra: ${word}`)
        }
      }

      return placedWords
    }

    setWordCloud(generateWordCloud())
  }, [])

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
    } // Adicionar event listeners para links de âncora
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
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-primary/5 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Transformamos <br />
                <span className="text-primary">ideias</span> em <br />
                realidade digital
              </h1>
              <p className="text-gray-300 text-lg mb-8">
                Estamos empolgados em compartilhar nossa jornada na criação de
                softwares personalizados que transformam ideias em realidade.
                Nossa missão é entregar soluções inovadoras que se adaptam às
                necessidades do seu negócio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossos Serviços
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Oferecemos soluções personalizadas para atender às necessidades
              específicas do seu negócio, garantindo qualidade e inovação em
              cada projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              }
              title="Desenvolvimento Web"
              description="Criamos websites e aplicações web responsivas, focadas em usabilidade e performance, utilizando as mais modernas tecnologias do mercado."
            />

            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              }
              title="Aplicativos Mobile"
              description="Desenvolvemos aplicativos nativos e híbridos para iOS e Android, com foco em experiência do usuário e desempenho em todos os dispositivos."
            />

            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              }
              title="Análise de Dados"
              description="Transformamos dados em insights valiosos para seu negócio, utilizando técnicas avançadas de análise e visualização de dados."
            />

            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              }
              title="Software Personalizado"
              description="Desenvolvemos soluções sob medida para atender às necessidades específicas do seu negócio, otimizando processos e aumentando a eficiência."
            />

            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              }
              title="Integração de Sistemas"
              description="Conectamos diferentes sistemas e aplicações para criar um fluxo de trabalho integrado e eficiente para sua empresa."
            />

            <ServiceCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2-2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              }
              title="Segurança Digital"
              description="Implementamos soluções de segurança robustas para proteger seus dados e sistemas contra ameaças digitais."
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Sobre a <span className="text-primary">BRUVII</span>
              </h2>
              <div className="h-1 w-16 bg-primary mb-6"></div>
              <p className="text-gray-300 mb-6">
                A BRUVII Softwares nasceu da paixão por tecnologia e inovação.
                Nossa equipe é formada por profissionais experientes e
                dedicados, comprometidos em entregar soluções de alta qualidade
                que atendam às expectativas dos nossos clientes.
              </p>
              <p className="text-gray-300 mb-6">
                Nossa missão é entregar soluções inovadoras que se adaptam às
                necessidades do seu negócio. Trabalhamos em estreita colaboração
                com nossos clientes para entender seus desafios e objetivos,
                desenvolvendo softwares personalizados que impulsionam o
                crescimento e o sucesso.
              </p>

              {/* Nuvem de Palavras */}
              <div className="relative h-80 mt-8 bg-gradient-to-br from-card-background/30 to-background-secondary/20 rounded-lg p-6">
                {/* Elementos decorativos */}
                <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-primary/5 blur-2xl"></div>
                <div className="absolute bottom-6 left-6 w-24 h-24 rounded-full bg-blue-500/5 blur-2xl"></div>
                <div className="absolute top-1/2 left-1/3 w-16 h-16 rounded-full bg-purple-500/5 blur-xl"></div>

                {/* Palavras da nuvem */}
                {wordCloud.map((item, index) => (
                  <div
                    key={index}
                    className={`absolute ${item.fontSize} ${item.color} font-bold hover:scale-110 hover:opacity-100 transition-all duration-300 cursor-default select-none`}
                    style={{
                      top: `${item.top}%`,
                      left: `${item.left}%`,
                      opacity: item.opacity,
                    }}
                  >
                    {item.word}
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center">
              <Image
                src="/preview_logo_oficial_sem_fundo.png" // Substitua pelo caminho da sua imagem
                alt="Logo da empresa"
                width={200}
                height={100}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossos Projetos
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Confira alguns dos nossos projetos mais recentes e como ajudamos
              nossos clientes a alcançar seus objetivos de negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="Sistema de Gerenciamento"
              description="Desenvolvemos um sistema completo de gerenciamento para uma empresa de logística, otimizando seus processos e aumentando a eficiência operacional."
              technologies={['React', 'Node.js', 'MongoDB']}
            />

            <ProjectCard
              title="E-commerce Personalizado"
              description="Criamos uma plataforma de e-commerce completa e personalizada para uma marca de moda, com foco em experiência do usuário e otimização de conversões."
              technologies={['Next.js', 'Stripe', 'PostgreSQL']}
            />

            <ProjectCard
              title="Aplicativo de Saúde"
              description="Desenvolvemos um aplicativo mobile para uma clínica de saúde, permitindo agendamento de consultas, acesso a resultados de exames e comunicação com médicos."
              technologies={['React Native', 'Firebase', 'Express']}
            />
          </div>

          <div className="text-center mt-12">
            <button className=" border border-primary text-foreground px-8 py-3 rounded hover:bg-primary-hover-10 transition-colors">
              Ver todos os projetos
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Entre em Contato
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Pronto para elevar seu projeto ao próximo nível? Entre em contato
              conosco e vamos conversar sobre como podemos ajudar a transformar
              suas ideias em realidade.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full lg:w-1/2">
              <FaleConoscoForm />
            </div>

            <div className="w-full lg:w-1/2">
              <div className="bg-card-background rounded-lg p-8 h-full">
                <h3 className="text-2xl font-bold mb-6">
                  Informações de Contato
                </h3>
                <div className="space-y-6">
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
                      className="text-white hover:text-primary"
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
                      className="text-white hover:text-primary"
                    >
                      contato@bruvii.com
                    </a>
                  </ContactInfo>
                </div>

                <div className="mt-8">
                  <h4 className="text-xl font-bold mb-4">Siga-nos</h4>
                  <div className="flex space-x-4">
                    <a
                      href="https://www.instagram.com/bruvii_softwares"
                      className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      <svg
                        className="h-5 w-5 text-primary"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.689-.07-4.948 0-3.259.014-3.668.072-4.948.2-4.358 2.618-6.78 6.98-6.98 1.281-.058 1.689-.072 4.948-.072 3.259 0 3.668.014 4.948.072 4.354.2 6.782 2.618 6.979 6.98.059 1.28.073 1.689.073 4.948 0 3.259-.014 3.667-.072 4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
                  </div>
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
