'use client'
import { useCallback, useEffect, useState } from 'react'
import { Trash } from 'lucide-react'
import { useSession } from 'next-auth/react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useToast } from '@/hooks/use-toast'
import { api } from '@/lib/axios'

import { LoadingButton } from './ui/loading-button'
import { ScrollArea, ScrollBar } from './ui/scroll-area'
import { Spinner } from './ui/spinner'
// import { Checkbox } from './ui/checkbox'

interface FaleConosco {
  id: string
  nome: string
  telefone: string
  mensagem: string
  status: 'pendente' | 'respondido'
  isCompleted: boolean
  created_at: number
  updated_at: number
}

export function FaleConoscoList() {
  const [faleConosco, setFaleConosco] = useState<FaleConosco[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const { data: session } = useSession()
  const { toast } = useToast()

  const loadFaleConosco = useCallback(async () => {
    if (!session || !isLoading) return

    setIsLoading(true)
    try {
      const response = await api.get('/fale-conosco/')
      setFaleConosco(response.data.faleConosco)
    } catch (error) {
      console.error('Error loading fale conosco:', error)
      toast({
        title: 'Erro',
        description: 'Não foi possível carregar as mensagens',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }, [session, toast, isLoading])

  useEffect(() => {
    if (session && isLoading) {
      loadFaleConosco()
    }
  }, [session, isLoading, loadFaleConosco])

  const removeMensagem = async (id: string) => {
    setIsLoading(true)
    try {
      const response = await api.delete(`/fale-conosco/${id}`)
      console.log(response.data)
      setIsLoading(true)
      toast({
        title: 'Sucesso',
        description: 'Mensagem removida com sucesso',
      })
    } catch (error) {
      console.error('Error removing todo:', error)
      toast({
        title: 'Erro',
        description: 'Não foi possível remover',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <ScrollArea className="h-[calc(80vh-220px)] w-full overflow-x-auto rounded-md border">
        <Table className="relative">
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">Nome</TableHead>
              <TableHead className="text-center">Telefone</TableHead>
              <TableHead className="text-center">Mensagem</TableHead>
              {/* <TableHead className="text-center">Status</TableHead> */}
              <TableHead className="text-center">Criado em</TableHead>
              <TableHead className="text-center">Ações</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {faleConosco ? (
              faleConosco.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.nome}</TableCell>
                  <TableCell>{item.telefone}</TableCell>
                  <TableCell>{item.mensagem}</TableCell>
                  {/* <TableCell className="text-center">
                    <Checkbox
                      checked={item.isCompleted}
                      onCheckedChange={() => handleToggle(item.id)} */
                  /*     />
                  </TableCell> */}
                  <TableCell className="text-center">
                    {new Date(item.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="flex items-center justify-center gap-2">
                    <LoadingButton
                      loading={isLoading}
                      variant={'destructive'}
                      onClick={() => removeMensagem(item.id)}
                    >
                      <Trash className="h-4 w-4" />
                    </LoadingButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  <Spinner />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
