import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Qasim Ameen - Full-Stack Developer & Software Engineer',
  description: 'Software Engineer & Full-Stack Developer specializing in React, Next.js, Node.js, TypeScript, and modern web technologies. Expert in backend development, API integrations, and deployment services including AWS EC2, Plesk, Hostinger, and cPanel management.',
  keywords: 'qasim ameen, software engineer, full-stack developer, react developer, next.js, node.js, typescript, javascript, web development, api integration, backend development, deployment services, aws ec2, plesk, hostinger, cpanel, pakistan developer',
  authors: [{ name: 'Qasim Ameen' }],
  openGraph: {
    title: 'Qasim Ameen - Full-Stack Developer & Deployment Specialist',
    description: 'Software Engineer specializing in modern web technologies, backend development, and professional deployment services for AWS, Plesk, Hostinger, and cPanel.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qasim Ameen - Full-Stack Developer',
    description: 'Professional software engineer and deployment specialist',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
