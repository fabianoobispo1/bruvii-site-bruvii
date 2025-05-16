'use client'
import Head from 'next/head'
import { useState } from 'react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0d0221] text-white">
      <Head>
        <title>BRUVII Softwares | Transformando Ideias em Realidade</title>
        <meta
          name="description"
          content="Empresa especializada em desenvolvimento de softwares personalizados"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Navbar */}
      <nav className="bg-[#0d0221] border-b border-[#ff00ff]/20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <div className="text-3xl font-bold text-white">
              <span>B R U V I I</span>
              <div className="h-1 w-20 bg-[#ff00ff] mt-1"></div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#" className="hover:text-[#ff00ff] transition-colors">
              Início
            </a>
            <a
              href="#services"
              className="hover:text-[#ff00ff] transition-colors"
            >
              Serviços
            </a>
            <a href="#about" className="hover:text-[#ff00ff] transition-colors">
              Sobre
            </a>
            <a
              href="#projects"
              className="hover:text-[#ff00ff] transition-colors"
            >
              Projetos
            </a>
            <a
              href="#contact"
              className="hover:text-[#ff00ff] transition-colors"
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
              className="block hover:text-[#ff00ff] transition-colors"
            >
              Início
            </a>
            <a
              href="#services"
              className="block hover:text-[#ff00ff] transition-colors"
            >
              Serviços
            </a>
            <a
              href="#about"
              className="block hover:text-[#ff00ff] transition-colors"
            >
              Sobre
            </a>
            <a
              href="#projects"
              className="block hover:text-[#ff00ff] transition-colors"
            >
              Projetos
            </a>
            <a
              href="#contact"
              className="block hover:text-[#ff00ff] transition-colors"
            >
              Contato
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#ff00ff]/5 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#ff00ff]/5 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Transformamos <br />
                <span className="text-[#ff00ff]">ideias</span> em <br />
                realidade digital
              </h1>
              <p className="text-gray-300 text-lg mb-8">
                Estamos empolgados em compartilhar nossa jornada na criação de
                softwares personalizados que transformam ideias em realidade.
                Nossa missão é entregar soluções inovadoras que se adaptam às
                necessidades do seu negócio.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-[#ff00ff] text-white px-8 py-3 rounded hover:bg-[#ff00ff]/80 transition-colors">
                  Conheça nossos serviços
                </button>
                <button className="border border-[#ff00ff] text-white px-8 py-3 rounded hover:bg-[#ff00ff]/10 transition-colors">
                  Entre em contato
                </button>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 relative">
                  {/* Geometric Design similar to the logo */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-48 h-48">
                      {/* Top Triangle */}
                      <div className="absolute top-0 left-0 right-0 mx-auto w-0 h-0 border-l-[60px] border-r-[60px] border-b-[104px] border-l-transparent border-r-transparent border-b-[#ff00ff]"></div>

                      {/* Bottom Triangle */}
                      <div className="absolute bottom-0 left-0 right-0 mx-auto w-0 h-0 border-l-[60px] border-r-[60px] border-t-[104px] border-l-transparent border-r-transparent border-t-[#ff00ff]/30"></div>

                      {/* Horizontal Lines */}
                      <div className="absolute top-1/4 w-full h-px bg-[#ff00ff]"></div>
                      <div className="absolute top-2/4 w-full h-px bg-[#ff00ff]"></div>
                      <div className="absolute top-3/4 w-full h-px bg-[#ff00ff]"></div>

                      {/* Dots */}
                      <div className="absolute top-1/4 left-0 w-2 h-2 rounded-full bg-[#ff00ff]"></div>
                      <div className="absolute top-1/4 right-0 w-2 h-2 rounded-full bg-[#ff00ff]"></div>
                      <div className="absolute top-3/4 left-0 w-2 h-2 rounded-full bg-[#ff00ff]"></div>
                      <div className="absolute top-3/4 right-0 w-2 h-2 rounded-full bg-[#ff00ff]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#0a0118]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossos Serviços
            </h2>
            <div className="h-1 w-24 bg-[#ff00ff] mx-auto"></div>
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
              Oferecemos soluções personalizadas para atender às necessidades
              específicas do seu negócio, garantindo qualidade e inovação em
              cada projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-[#150631] p-8 rounded-lg border border-[#ff00ff]/20 hover:border-[#ff00ff]/50 transition-colors group">
              <div className="w-16 h-16 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ff00ff]/20 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-[#ff00ff]"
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
              </div>
              <h3 className="text-xl font-bold mb-3">Desenvolvimento Web</h3>
              <p className="text-gray-300">
                Criamos websites e aplicações web responsivas, focadas em
                usabilidade e performance, utilizando as mais modernas
                tecnologias do mercado.
              </p>
            </div>

            {/* Service Card 2 */}
            <div className="bg-[#150631] p-8 rounded-lg border border-[#ff00ff]/20 hover:border-[#ff00ff]/50 transition-colors group">
              <div className="w-16 h-16 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ff00ff]/20 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-[#ff00ff]"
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
              </div>
              <h3 className="text-xl font-bold mb-3">Aplicativos Mobile</h3>
              <p className="text-gray-300">
                Desenvolvemos aplicativos nativos e híbridos para iOS e Android,
                com foco em experiência do usuário e desempenho em todos os
                dispositivos.
              </p>
            </div>

            {/* Service Card 3 */}
            <div className="bg-[#150631] p-8 rounded-lg border border-[#ff00ff]/20 hover:border-[#ff00ff]/50 transition-colors group">
              <div className="w-16 h-16 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ff00ff]/20 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-[#ff00ff]"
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
              </div>
              <h3 className="text-xl font-bold mb-3">Análise de Dados</h3>
              <p className="text-gray-300">
                Transformamos dados em insights valiosos para seu negócio,
                utilizando técnicas avançadas de análise e visualização de
                dados.
              </p>
            </div>

            {/* Service Card 4 */}
            <div className="bg-[#150631] p-8 rounded-lg border border-[#ff00ff]/20 hover:border-[#ff00ff]/50 transition-colors group">
              <div className="w-16 h-16 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ff00ff]/20 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-[#ff00ff]"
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
              </div>
              <h3 className="text-xl font-bold mb-3">Software Personalizado</h3>
              <p className="text-gray-300">
                Desenvolvemos soluções sob medida para atender às necessidades
                específicas do seu negócio, otimizando processos e aumentando a
                eficiência.
              </p>
            </div>

            {/* Service Card 5 */}
            <div className="bg-[#150631] p-8 rounded-lg border border-[#ff00ff]/20 hover:border-[#ff00ff]/50 transition-colors group">
              <div className="w-16 h-16 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ff00ff]/20 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-[#ff00ff]"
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
              </div>
              <h3 className="text-xl font-bold mb-3">Integração de Sistemas</h3>
              <p className="text-gray-300">
                Conectamos diferentes sistemas e aplicações para criar um fluxo
                de trabalho integrado e eficiente para sua empresa.
              </p>
            </div>

            {/* Service Card 6 */}
            <div className="bg-[#150631] p-8 rounded-lg border border-[#ff00ff]/20 hover:border-[#ff00ff]/50 transition-colors group">
              <div className="w-16 h-16 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ff00ff]/20 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-[#ff00ff]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Segurança Digital</h3>
              <p className="text-gray-300">
                Implementamos soluções de segurança robustas para proteger seus
                dados e sistemas contra ameaças digitais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Sobre a <span className="text-[#ff00ff]">BRUVII</span>
              </h2>
              <div className="h-1 w-16 bg-[#ff00ff] mb-6"></div>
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
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-[#150631] p-4 rounded-lg border border-[#ff00ff]/20">
                  <div className="text-[#ff00ff] text-3xl font-bold">5+</div>
                  <div className="text-gray-300">Anos de Experiência</div>
                </div>
                <div className="bg-[#150631] p-4 rounded-lg border border-[#ff00ff]/20">
                  <div className="text-[#ff00ff] text-3xl font-bold">100+</div>
                  <div className="text-gray-300">Projetos Entregues</div>
                </div>
                <div className="bg-[#150631] p-4 rounded-lg border border-[#ff00ff]/20">
                  <div className="text-[#ff00ff] text-3xl font-bold">50+</div>
                  <div className="text-gray-300">Clientes Satisfeitos</div>
                </div>
                <div className="bg-[#150631] p-4 rounded-lg border border-[#ff00ff]/20">
                  <div className="text-[#ff00ff] text-3xl font-bold">20+</div>
                  <div className="text-gray-300">Especialistas</div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-[#ff00ff]/30 rounded-full blur-3xl opacity-20"></div>
                <div className="relative border-2 border-[#ff00ff]/30 p-1 rounded-full">
                  <div className="bg-[#150631] p-8 rounded-full relative overflow-hidden">
                    <div className="w-64 h-64 mx-auto relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-6xl font-bold text-white">
                            <span>B R U V I I</span>
                          </div>
                          <div className="h-1 w-32 bg-[#ff00ff] mx-auto my-4"></div>
                          <div className="text-xl text-gray-300">SOFTWARES</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-[#0a0118]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossos Projetos
            </h2>
            <div className="h-1 w-24 bg-[#ff00ff] mx-auto"></div>
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
              Confira alguns dos nossos projetos mais recentes e como ajudamos
              nossos clientes a alcançar seus objetivos de negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <div className="bg-[#150631] rounded-lg overflow-hidden group">
              <div className="h-48 bg-gray-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff00ff]/30 to-[#9900ff]/30 opacity-50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-xl font-bold">Projeto 1</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  Sistema de Gerenciamento
                </h3>
                <p className="text-gray-300 mb-4">
                  Desenvolvemos um sistema completo de gerenciamento para uma
                  empresa de logística, otimizando seus processos e aumentando a
                  eficiência operacional.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    React
                  </span>
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    Node.js
                  </span>
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    MongoDB
                  </span>
                </div>
                <a
                  href="#"
                  className="text-[#ff00ff] hover:underline font-medium inline-flex items-center"
                >
                  Ver detalhes
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="bg-[#150631] rounded-lg overflow-hidden group">
              <div className="h-48 bg-gray-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff00ff]/30 to-[#9900ff]/30 opacity-50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-xl font-bold">Projeto 2</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  E-commerce Personalizado
                </h3>
                <p className="text-gray-300 mb-4">
                  Criamos uma plataforma de e-commerce completa e personalizada
                  para uma marca de moda, com foco em experiência do usuário e
                  otimização de conversões.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    Next.js
                  </span>
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    Stripe
                  </span>
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    PostgreSQL
                  </span>
                </div>
                <a
                  href="#"
                  className="text-[#ff00ff] hover:underline font-medium inline-flex items-center"
                >
                  Ver detalhes
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Project Card 3 */}
            <div className="bg-[#150631] rounded-lg overflow-hidden group">
              <div className="h-48 bg-gray-700 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff00ff]/30 to-[#9900ff]/30 opacity-50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-xl font-bold">Projeto 3</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Aplicativo de Saúde</h3>
                <p className="text-gray-300 mb-4">
                  Desenvolvemos um aplicativo mobile para uma clínica de saúde,
                  permitindo agendamento de consultas, acesso a resultados de
                  exames e comunicação com médicos.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    React Native
                  </span>
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    Firebase
                  </span>
                  <span className="text-xs bg-[#ff00ff]/20 text-[#ff00ff] px-2 py-1 rounded">
                    Express
                  </span>
                </div>
                <a
                  href="#"
                  className="text-[#ff00ff] hover:underline font-medium inline-flex items-center"
                >
                  Ver detalhes
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="border border-[#ff00ff] text-white px-8 py-3 rounded hover:bg-[#ff00ff]/10 transition-colors">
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
            <div className="h-1 w-24 bg-[#ff00ff] mx-auto"></div>
            <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
              Pronto para elevar seu projeto ao próximo nível? Entre em contato
              conosco e vamos conversar sobre como podemos ajudar a transformar
              suas ideias em realidade.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            <div className="w-full lg:w-1/2">
              <form>
                <div className="mb-6">
                  <label htmlFor="name" className="block text-gray-300 mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-[#150631] border border-[#ff00ff]/30 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff00ff]"
                    placeholder="Seu nome"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="email" className="block text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-[#150631] border border-[#ff00ff]/30 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff00ff]"
                    placeholder="Seu email"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="subject" className="block text-gray-300 mb-2">
                    Assunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full bg-[#150631] border border-[#ff00ff]/30 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff00ff]"
                    placeholder="Assunto da mensagem"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-300 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    className="w-full bg-[#150631] border border-[#ff00ff]/30 rounded px-4 py-3 text-white focus:outline-none focus:border-[#ff00ff]"
                    placeholder="Sua mensagem"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-[#ff00ff] text-white px-8 py-3 rounded hover:bg-[#ff00ff]/80 transition-colors"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="bg-[#150631] rounded-lg p-8 h-full">
                <h3 className="text-2xl font-bold mb-6">
                  Informações de Contato
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mr-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-[#ff00ff]"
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
                    </div>
                    <div>
                      <div className="text-gray-400 mb-1">Telefone</div>
                      <a
                        href="tel:+5511912345678"
                        className="text-white hover:text-[#ff00ff]"
                      >
                        +55 (11) 91234-5678
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mr-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-[#ff00ff]"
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
                    </div>
                    <div>
                      <div className="text-gray-400 mb-1">Email</div>
                      <a
                        href="mailto:contato@bruvii.com"
                        className="text-white hover:text-[#ff00ff]"
                      >
                        contato@bruvii.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-[#ff00ff]/10 rounded-full flex items-center justify-center mr-4">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-[#ff00ff]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-gray-400 mb-1">Endereço</div>
                      <address className="text-white not-italic">
                        Avenida x, 1000
                        <br />
                        xxx, xxx - MG
                        <br />
                        CEP: 000000-000
                      </address>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-xl font-bold mb-4">Siga-nos</h4>
                  <div className="flex space-x-4">
                    <a
                      href="#"
                      className="w-10 h-10 bg-[#ff00ff]/10 rounded-full flex items-center justify-center hover:bg-[#ff00ff]/20 transition-colors"
                    >
                      <svg
                        className="h-5 w-5 text-[#ff00ff]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-[#ff00ff]/10 rounded-full flex items-center justify-center hover:bg-[#ff00ff]/20 transition-colors"
                    >
                      <svg
                        className="h-5 w-5 text-[#ff00ff]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-[#ff00ff]/10 rounded-full flex items-center justify-center hover:bg-[#ff00ff]/20 transition-colors"
                    >
                      <svg
                        className="h-5 w-5 text-[#ff00ff]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
