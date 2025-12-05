import type { Metadata } from 'next'

import './globals.css'
import ToastContainer from '@/src/components/shared/ToastContainer'
import AuthInitializer from '@/src/components/shared/AuthInitializer'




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
      <body >
        <AuthInitializer />
        {children}
        <ToastContainer />
      </body>
    </html>
  )
}
