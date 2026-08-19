import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Millar Moo — Premium Milk Drinks',
  description: 'Fat free. High protein. Gluten free. Four irresistible flavours crafted in Belfast.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}