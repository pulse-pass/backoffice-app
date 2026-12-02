import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = { title: 'Eventos' }

export default function EventsLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children
}
