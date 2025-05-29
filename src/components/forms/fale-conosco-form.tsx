'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { useToast } from '@/hooks/use-toast'
import { api } from '@/lib/axios'

import { LoadingButton } from '../ui/loading-button'
import { Textarea } from '../ui/textarea'

const formSchema = z.object({
  nome: z.string().min(3, { message: 'Digite seu nome.' }),
  telefone: z.string().min(8, { message: 'Digite seu telefone.' }),
  mensagem: z.string().min(3, { message: 'Digite uma mensagem' }),
})

type FaleConoscoFormValue = z.infer<typeof formSchema>

export default function FaleConoscoForm() {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const defaultValues = {
    nome: '',
    telefone: '',
    mensagem: '',
  }
  const form = useForm<FaleConoscoFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues,
  })

  const onSubmit = async (data: FaleConoscoFormValue) => {
    setLoading(true)

    try {
      await api.post('/fale-conosco', {
        nome: data.nome,
        telefone: data.telefone,
        mensagem: data.mensagem,
      })
      toast({
        title: 'Sucesso',
        description: 'Mensagem enviada',
      })

      setLoading(false)
    } catch (error: unknown) {
      interface ApiError {
        response?: {
          data?: {
            mensagem: string
          }
        }
      }

      const apiError = error as ApiError

      if (apiError.response?.data?.mensagem) {
        console.error(apiError.response.data.mensagem)
        toast({
          title: 'Erro',
          variant: 'destructive',
          description: apiError.response.data.mensagem,
        })
      } else {
        console.error(error)
        toast({
          title: 'Erro',
          variant: 'destructive',
          description: 'Ocorreu um erro ao emviar mensagem.',
        })
      }
      setLoading(false)
    }

    setLoading(false)
  }
  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-2"
        >
          <FormField
            control={form.control}
            name="nome"
            render={({ field }) => (
              <FormItem className="px-2">
                <FormLabel>Nome</FormLabel>
                <FormControl>
                  <Input
                    type="nome"
                    placeholder="Digite seu nome..."
                    disabled={loading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="telefone"
            render={({ field }) => (
              <FormItem className="px-2">
                <FormLabel>Telefone</FormLabel>
                <FormControl>
                  <Input placeholder="(00) 00000-0000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="mensagem"
            render={({ field }) => (
              <FormItem className="px-2 pb-4">
                <FormLabel>Mensagem</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Digite sua mensagem..."
                    disabled={loading}
                    rows={8}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <LoadingButton
            loading={loading}
            className="ml-auto w-full"
            type="submit"
          >
            Enviar Mensagem
          </LoadingButton>
        </form>
      </Form>
    </>
  )
}
