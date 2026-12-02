import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = { title: 'Editar evento' }

export default function EditEventLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children
}
