'use client'
import { useCallback, useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'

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

import { ScrollArea, ScrollBar } from './ui/scroll-area'
import { Spinner } from './ui/spinner'

interface User {
  id: string
  name: string
  email: string
  role: 'USER' | 'ADMIN'
}

export function UsuariosAdministradores() {
  const [usuarios, setUsuarios] = useState<User[]>([])
  const [carregou, setiscarregou] = useState(false)
  const [loadingUsuario, setLoadingUsuario] = useState<boolean>(false)
  const { data: session } = useSession()

  const loadUsuarios = useCallback(async () => {
    if (session) {
      const response = await api.get('/users/all')
      if (response && response.data) {
        setUsuarios(response.data.users)
      }
    }
  }, [session])

  useEffect(() => {
    if (session) {
      if (!carregou) {
        loadUsuarios()
        setiscarregou(true)
      }
    }
  }, [loadUsuarios, session, carregou, setiscarregou])

  const toggleAdmin = async (id: string) => {
    setLoadingUsuario(true)

    await api.patch('users/toggle-role', {
      userId: id,
    })

    loadUsuarios()
    setLoadingUsuario(false)
  }

  return (
    <div className="space-y-8">
      <ScrollArea className="h-[calc(80vh-220px)] w-full overflow-x-auto rounded-md border">
        <Table className="relative">
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">Admin</TableHead>
              <TableHead className="text-center">Nome</TableHead>
              <TableHead className="text-center">email</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {usuarios ? (
              usuarios.map((usuario) => (
                <TableRow key={usuario.id}>
                  <TableCell className="text-center">
                    <Checkbox
                      disabled={loadingUsuario}
                      checked={usuario.role === 'ADMIN'}
                      onCheckedChange={() => toggleAdmin(usuario.id)}
                    />
                  </TableCell>

                  <TableCell className="text-center">{usuario.name}</TableCell>
                  <TableCell className="text-center">{usuario.email}</TableCell>
                </TableRow>
              ))
            ) : (
              <Spinner />
            )}
          </TableBody>
        </Table>

        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
