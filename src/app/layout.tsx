import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LatencyMonitor } from '@/components/engineering/latency-monitor'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RoleReady | High Scale Resume Orchestration',
  description: 'AI-Powered Resume Engineering',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "antialiased min-h-screen bg-background")}>
        <LatencyMonitor />
        {children}
      </body>
    </html>
  )
}