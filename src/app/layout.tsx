import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'

import './globals.css'
import ToastContainer from '@/src/components/shared/ToastContainer'
import AuthInitializer from '@/src/components/shared/AuthInitializer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: '%s | Desa Digital',
    default: 'Desa Digital - Layanan Administrasi Online'
  },
  description: 'Layanan administrasi desa digital. Ajukan surat keterangan online dengan cepat dan transparan.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (  
    <html lang="id" suppressHydrationWarning>
      <body className={poppins.className} suppressHydrationWarning={true}>
        <AuthInitializer />
        {children}
        <ToastContainer />
      </body>
    </html>
  )
}
