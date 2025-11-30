import PublicHeader from '@/src/components/public/Header'
import PublicFooter from '@/src/components/public/Footer'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-blue-50 to-indigo-50">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  )
}
