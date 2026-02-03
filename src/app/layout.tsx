import React from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Velocity - Premium Car Dealership',
  description: 'Find your perfect vehicle at Velocity. Browse our extensive inventory of quality pre-owned and new vehicles.',
  keywords: ['car dealership', 'used cars', 'new cars', 'auto sales', 'vehicles'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
