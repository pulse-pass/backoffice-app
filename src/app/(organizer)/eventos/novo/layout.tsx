import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = { title: 'Novo evento' }

export default function NewEventLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children
}
