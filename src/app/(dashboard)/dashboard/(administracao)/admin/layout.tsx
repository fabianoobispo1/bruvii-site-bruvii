import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { auth } from '@/auth/auth'

export const metadata: Metadata = {
  title: 'Bruvii',
  description: 'Bruvii',
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) redirect('/')
  if (session?.user.role !== 'ADMIN') redirect('/dashboard')
  return <>{children}</>
}
