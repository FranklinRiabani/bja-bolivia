import type { Metadata } from 'next'
import { DM_Sans, DM_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/navbar'
import { Sidebar } from '@/components/layout/sidebar'

const dmSans = DM_Sans({ variable: '--font-sans', subsets: ['latin'] })
const dmMono = DM_Mono({ variable: '--font-geist-mono', subsets: ['latin'], weight: ['400', '500'] })

export const metadata: Metadata = {
  title: 'Bono Juana Azurduy — Sistema OLTP',
  description: 'Sistema de datos del programa Bono Juana Azurduy — UCB Data Warehouse',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${dmMono.variable} h-full antialiased`}>
      <body className="h-full bg-background text-foreground">
        <Navbar />
        <div className="flex h-[calc(100vh-56px)]">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </body>
    </html>
  )
}
