import Sidebar from '@/src/components/admin/SideBar'
import DashboardHeader from '@/src/components/admin/DashboardHeader'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="md:ml-64">
        <DashboardHeader toggleSidebar={() => {}} />
        <main className="p-8">{children}</main>
      </div>
    </div>
  )
}
