import axios from 'axios'
import { getSession } from 'next-auth/react'

// Crie uma instância do axios para a nova API
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api', // Atualize para a URL da sua nova API
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor que tenta obter o token de várias fontes
api.interceptors.request.use(async (config) => {
  // Primeiro, tenta obter do localStorage (mais rápido)
  let token = localStorage.getItem('token')

  // Se não encontrar, tenta obter da sessão do NextAuth
  if (!token) {
    const session = await getSession()
    token = session?.user.apiToken || null
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
}) // Adicione um interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Se o erro for 401 (não autorizado), redirecione para login ou limpe o token
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token')
      // Opcionalmente, redirecione para a página de login
      // window.location.href = '/login'
    }

    return Promise.reject(error)
  },
)

// Instância do axios específica para uso no servidor
export const serverApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Se você ainda precisar manter a API antiga para alguma funcionalidade
export const oldApi = axios.create({
  baseURL: 'https://minhaapi.fabianoobispo.com.br',
  headers: {
    'Content-Type': 'application/json',
  },
})
