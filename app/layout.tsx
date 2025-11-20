import type { Metadata } from 'next'
import { Inter, Roboto } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['cyrillic', 'latin'], variable: '--font-inter' })
const roboto = Roboto({ weight: ['300', '400', '500', '700'], subsets: ['cyrillic', 'latin'], variable: '--font-roboto' })

export const metadata: Metadata = {
  title: 'ВНЕШТОРГ КОНСЬЕРЖ СЕРВИС',
  description: 'Легальный импорт и сопровождение бизнеса. Ваш единый партнёр для честного и безопасного бизнеса.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${inter.variable} ${roboto.variable} font-inter text-black bg-background antialiased selection:bg-secondary selection:text-white`}>
        {children}
      </body>
    </html>
  )
}