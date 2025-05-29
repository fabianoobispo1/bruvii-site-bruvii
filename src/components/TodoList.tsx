'use client'
import { useCallback, useEffect, useState } from 'react'
import { Trash } from 'lucide-react'
import { useSession } from 'next-auth/react'

import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { api } from '@/lib/axios'
import { useToast } from '@/hooks/use-toast'

import { LoadingButton } from './ui/loading-button'
import { ScrollArea, ScrollBar } from './ui/scroll-area'
import { Spinner } from './ui/spinner'

interface Todo {
  id: string
  text: string
  isCompleted: boolean
  created_at: number
  updated_at: number
  userId: string
}

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [loadingTodo, setLoadingTodo] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const { data: session } = useSession()
  const { toast } = useToast()

  const loadTodos = useCallback(async () => {
    if (!session || !isLoading) return

    setIsLoading(true)
    try {
      const response = await api.get('/todos/')

      setTodos(response.data.todos)
    } catch (error) {
      console.error('Error loading todos:', error)
      toast({
        title: 'Erro',
        description: 'Não foi possível carregar as tarefas',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }, [session, toast, isLoading])

  useEffect(() => {
    console.log('✔️')
    if (session && isLoading) {
      loadTodos()
    }
  }, [session, isLoading, loadTodos])

  const addTodo = async () => {
    setLoading(true)
    if (newTodo.trim() === '') {
      setLoading(false)
      return
    }

    if (session) {
      try {
        await api.post('/todos/', {
          text: newTodo,
          isCompleted: false,
          created_at: new Date().getTime(),
          updated_at: new Date().getTime(),
        })

        setNewTodo('')
        toast({
          title: 'Sucesso',
          description: 'Tarefa adicionada com sucesso',
        })
        setIsLoading(true) // Trigger reload
      } catch (error) {
        console.error('Error adding todo:', error)
        toast({
          title: 'Erro',
          description: 'Não foi possível adicionar a tarefa',
          variant: 'destructive',
        })
      } finally {
        setLoading(false)
      }
    }
  }

  const toggleTodo = async (id: string) => {
    setLoadingTodo(true)
    try {
      await api.patch(`/todos/${id}/toggle-status`)
      setIsLoading(true) // Trigger reload
      toast({
        title: 'Sucesso',
        description: 'Status da tarefa atualizado',
      })
    } catch (error) {
      console.error('Error toggling todo:', error)
      toast({
        title: 'Erro',
        description: 'Não foi possível atualizar a tarefa',
        variant: 'destructive',
      })
    } finally {
      setLoadingTodo(false)
    }
  }

  const removeTodo = async (id: string) => {
    setLoadingTodo(true)
    try {
      await api.delete(`/todos/${id}`)
      setIsLoading(true) // Trigger reload
      toast({
        title: 'Sucesso',
        description: 'Tarefa removida com sucesso',
      })
    } catch (error) {
      console.error('Error removing todo:', error)
      toast({
        title: 'Erro',
        description: 'Não foi possível remover a tarefa',
        variant: 'destructive',
      })
    } finally {
      setLoadingTodo(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center">
        <Input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Adicionar nova tarefa"
        />
        <LoadingButton loading={loading} onClick={addTodo} className="ml-2">
          Adicionar
        </LoadingButton>
      </div>

      <ScrollArea className="h-[calc(80vh-220px)] w-full overflow-x-auto rounded-md border">
        <Table className="relative">
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">Tarefas</TableHead>
              <TableHead className="text-center">Completou</TableHead>
              <TableHead className="text-center">Criado em</TableHead>
              <TableHead className="text-center">Opções</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8">
                  <Spinner />
                </TableCell>
              </TableRow>
            ) : todos && todos.length > 0 ? (
              todos.map((todo) => (
                <TableRow key={todo.id}>
                  <TableCell>{todo.text}</TableCell>
                  <TableCell className="text-center">
                    <Checkbox
                      checked={todo.isCompleted}
                      onCheckedChange={() => toggleTodo(todo.id)}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    {new Date(todo.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="flex items-center justify-center gap-2">
                    <LoadingButton
                      className="w-32"
                      loading={loadingTodo}
                      onClick={() => toggleTodo(todo.id)}
                    >
                      {todo.isCompleted ? 'Desfazer' : 'Completo'}
                    </LoadingButton>
                    <LoadingButton
                      loading={loadingTodo}
                      variant={'destructive'}
                      onClick={() => removeTodo(todo.id)}
                    >
                      <Trash className="h-4 w-4" />
                    </LoadingButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8">
                  Nenhuma tarefa encontrada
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
