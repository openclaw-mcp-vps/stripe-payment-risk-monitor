import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Payment Risk Monitor — Early Warning for Account Suspension',
  description: 'Monitor your Stripe account health, transaction patterns, and get alerted before suspension risks escalate. Built for e-commerce businesses.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="168abe47-670b-435e-ba81-94bf3a15fd13"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
