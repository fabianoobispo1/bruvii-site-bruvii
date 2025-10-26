'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

import { Button } from '@/components/ui/button'

const jokes = [
  'Por que o programador foi embora? Porque não conseguiu resolver o bug na sua vida!',
  '404: Página não encontrada... assim como minha motivação na segunda-feira!',
  'Esta página está mais perdida que ponteiro em C sem free()!',
  'Erro 404: Assim como aquela vez que esqueci um ponto e vírgula...',
  'Esta página sumiu mais rápido que código sem commit!',
  '404: Não encontrado. Provavelmente está em outro branch...',
  'Esta página está em modo debug... eternamente!',
  'Parece que esta página deu segmentation fault na vida!',
  '404: Página não encontrada. Você tentou reiniciar?',
  'Esta página está mais perdida que júnior mexendo em produção!',
]

export default function NotFound() {
  const router = useRouter()
  const [currentJoke, setCurrentJoke] = useState(() =>
    Math.floor(Math.random() * jokes.length),
  )
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Garantir que o scroll funcione
    document.body.style.overflow = 'auto'
    document.documentElement.style.overflow = 'auto'
    
    const interval = setInterval(() => {
      setCurrentJoke((prev) => (prev + 1) % jokes.length)
    }, 4000)
    
    return () => {
      clearInterval(interval)
    }
  }, [])

  const handleGoHome = () => {
    setIsLoading(true)
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-background text-white relative">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-primary/5 blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/3 blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            {/* 404 Number */}
            <div className="relative mb-8">
              <span className="text-8xl md:text-9xl font-extrabold text-primary/20 select-none">
                404
              </span>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="text-6xl mb-4">💻</div>
              </div>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-primary">Oops!</span> Página não encontrada
            </h1>

            {/* Code Block Style Error */}
            <div className="bg-card-background border border-primary/20 rounded-lg p-6 mb-8 font-mono text-sm md:text-base">
              <div className="text-red-400 mb-2">
                <span className="text-gray-500">~/bruvii $</span> find page
                --name &quot;esta-pagina&quot;
              </div>
              <div className="text-yellow-400 mb-2">
                find: page: No such file or directory
              </div>
              <div className="text-green-400">
                <span className="text-gray-500">~/bruvii $</span> exit_code=404
              </div>
            </div>

            {/* Rotating Jokes */}
            <div className="bg-card-background/50 border border-primary/10 rounded-lg p-6 mb-8 min-h-[100px] flex items-center justify-center">
              <p className="text-lg md:text-xl text-muted-foreground text-center transition-all duration-500 ease-in-out">
                {jokes[currentJoke]}
              </p>
            </div>

            {/* Fun Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-card-background border border-primary/20 rounded-lg p-4">
                <div className="text-primary text-2xl font-bold">∞</div>
                <div className="text-sm text-muted-foreground">
                  Loops infinitos evitados
                </div>
              </div>
              <div className="bg-card-background border border-primary/20 rounded-lg p-4">
                <div className="text-primary text-2xl font-bold">42</div>
                <div className="text-sm text-muted-foreground">
                  Resposta para tudo
                </div>
              </div>
              <div className="bg-card-background border border-primary/20 rounded-lg p-4">
                <div className="text-primary text-2xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">
                  Bugs encontrados aqui
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={handleGoHome}
                disabled={isLoading}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Carregando...
                  </>
                ) : (
                  <>🏠 Voltar para Home</>
                )}
              </Button>

              <Button
                onClick={() => router.back()}
                variant="outline"
                className="border-primary/20 text-primary hover:bg-primary/10 px-8 py-3 text-lg"
              >
                ⬅️ Voltar
              </Button>
            </div>

            {/* Footer Message */}
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-2">
                Perdido? Entre em contato conosco!
              </p>
              <Link
                href="mailto:contato@bruvii.com"
                className="text-primary hover:text-primary/80 underline underline-offset-4"
              >
                contato@bruvii.com
              </Link>
            </div>

            {/* ASCII Art */}
            <div className="mt-8 font-mono text-xs text-primary/30 hidden md:block">
              <pre>{`
    ¯\\_(ツ)_/¯
Programador tentando
  encontrar o bug
            `}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
