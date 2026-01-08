import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { Footer } from './Footer'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Sidebar />
      <main className="fixed top-16 left-48 right-0 bottom-12 overflow-auto p-6 bg-gray-50">
        {children}
      </main>
      <Footer />
    </div>
  )
}
