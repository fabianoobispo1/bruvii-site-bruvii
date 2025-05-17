import { NextAuthConfig } from 'next-auth'
import CredentialProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import GithubProvider from 'next-auth/providers/github'
import { z } from 'zod'
import { AxiosError } from 'axios'

import { serverApi } from '../lib/axios'

async function getUser(identifier: { key: string; value: string }) {
  let user
  try {
    if (identifier.key === 'email') {
      const response = await serverApi.get(`/users/email/${identifier.value}`)
      user = response.data
    }
    return user
  } catch (error) {
    console.error('Erro ao buscar usuário:', error)
    return null
  }
}

async function loginApi(email: string, password: string) {
  let UsrLogadoApi
  try {
    const response = await serverApi.post('/users/login', {
      email,
      password,
    })
    UsrLogadoApi = response.data

    return UsrLogadoApi
  } catch (error) {
    // se for 401 e erro de senha
    if (error instanceof AxiosError && error.response?.status === 401) {
      throw new Error('Credenciais inválidas')
    }
    // se for 404 e erro de usuário não encontrado
    if (error instanceof AxiosError && error.response?.status === 404) {
      throw new Error('Usuário não encontrado')
    }
    console.error('Erro ao Logar usuário:', error)
    return null
  }
}

const authConfig = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID ?? '',
      clientSecret: process.env.GITHUB_SECRET ?? '',
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '' /* ,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      } */,
    }),
    CredentialProvider({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },

      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string(), password: z.string().min(6) })
          .safeParse(credentials)

        if (!parsedCredentials.success) {
          throw new Error('Credenciais inválidas')
        }

        const { email, password } = parsedCredentials.data

        const user = await getUser({
          key: email ? 'email' : 'username',
          value: email,
        })

        if (!user.exists) {
          throw new Error('Usuário não encontrado')
        }

        if (user.user.provider !== 'credentials') {
          throw new Error('Entrar com provider')
        }

        const login = await loginApi(email, password)
        console.log('✔️')
        console.log(login)

        if (!login) {
          throw new Error('Erro ao logar usuário')
        }

        // Atualiza o último login após autenticação bem sucedida

        return {
          id: login.user.id,
          image: login.user.image || '',
          email: login.user.email,
          role: login.user.role,
          nome: login.user.name,
          apiToken: login.token,
        }
      },
    }),
  ],
  pages: {
    signIn: '/entrar',
  },
  callbacks: {
    /* async signIn({ account, profile, user }) {
      if (account?.provider === 'github' || account?.provider === 'google') {
        const provider = account?.provider
        const email = profile?.email

        let image = ''
        if (provider === 'google') {
          image = profile?.picture
        } */

    /*     if (email) {
          const usuario = await getUser({ key: 'email', value: email })

          if (!usuario) {
            const createUser = await fetchMutation(api.user.create, {
              password: '',
              provider,
              email,
              role: 'user',
              image,
              nome: String(profile.name),
              last_login: Date.now(),
            })
            user.image = String(profile?.image)
            user.nome = String(profile?.name)
            user.id = String(createUser)
            user.role = 'user'
          } else {
            const updateeUser = await fetchMutation(api.user.UpdateUserLogin, {
              userId: usuario._id as Id<'user'>,
              image,
              provider,
              password: '',
              last_login: Date.now(),
            })
            user.image = String(updateeUser?.image)
            user.nome = String(updateeUser?.nome)
            user.id = String(updateeUser?._id)
            user.role = String(updateeUser?.role)
          }
        } */
    /*       }

      return true
    }, */
    async jwt({ token, user }) {
      // console.log('JWT Callback - Token antes:', token)
      // console.log('JWT Callback - User:', user)
      if (user) {
        token.id = user.id as string
        token.role = user.role
        token.image = user.image as string
        token.nome = user.nome as string
        token.apiToken = user.apiToken as string
      }
      // console.log('JWT Callback - Token depois:', token)
      return token
    },

    async session({ session, token }) {
      // console.log('Session Callback - Token:', token)
      // console.log('Session Callback - Session antes:', session)
      if (token.role) {
        session.user.id = token.id
        session.user.role = token.role
        session.user.image = token.image
        session.user.nome = token.nome
        session.user.apiToken = token.apiToken
      }
      // console.log('Session Callback - Session depois:', session)
      return session
    },
  },
  jwt: {
    maxAge: 60 * 60, // 1 h
  },
  trustHost: true,
} satisfies NextAuthConfig

export default authConfig
