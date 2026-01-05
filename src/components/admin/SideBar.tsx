'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut, LayoutDashboard, FileText, X, Users, BarChart3, Settings, Megaphone } from 'lucide-react'
import { useAdminStore } from '@/src/stores/adminStore'


const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Users, label: 'Penduduk', href: '/admin/penduduk' },
  { icon: FileText, label: 'Artikel', href: '/admin/artikel' },
  { icon: Megaphone, label: 'Pengumuman', href: '/admin/pengumuman' },
  { icon: BarChart3, label: 'Layanan', href: '/admin/layanan' },
  { icon: Settings, label: 'Pengaturan', href: '/admin/settings' },
]

export default function SideBar() {
  const router = useRouter()
  const pathname = usePathname()
  const { sidebarOpen, setSidebarOpen, user, logout } = useAdminStore()


  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  const handleClose = () => {
    setSidebarOpen(false)
  }

  const handleLogout = () => {
    logout()
    router.push('/admin-login')
  }

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden transition-opacity"
          onClick={handleClose}
        />
      )}

      <aside className={` 
        fixed top-0 left-0 z-40 w-72 min-h-screen transition-transform duration-300 ease-in-out
        bg-white shadow-2xl border-r border-gray-200
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:relative lg:shadow-lg
      `}>
        <div className="h-full flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-br from-indigo-600 to-purple-600">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Admin Panel
              </h2>
              <p className="text-xs text-indigo-100 mt-1 tracking-wide">Desa Digital</p>
            </div>
            <button
              onClick={handleClose}
              className="lg:hidden p-1.5 rounded-lg hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Admin Profile */}
          <div className="p-6 border-b border-gray-100 bg-gradient-to-br from-slate-50/50 to-indigo-50/50">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white/20">
                <span className="text-xl font-bold text-white">
                  {user?.nama_user?.slice(0, 2).toUpperCase() || 'AD'}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-gray-900 text-sm truncate">
                  {user?.nama_user || 'Admin Desa'}
                </div>
                <div className="text-xs text-gray-500 truncate">
                  {user?.role || 'admin@desadigital.id'}
                </div>
                {user?.password && (
                  <div className="text-[10px] text-gray-400 truncate mt-0.5">
                    Pass: {user.password}
                  </div>
                )}
              </div>
            </div>
            <div className="text-xs text-gray-500 bg-white/50 px-3 py-1.5 rounded-lg backdrop-blur-sm flex items-center justify-between">
              <span className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Aktif
              </span>
              <span>{new Date().toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 pt-6 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 group
                    ${active
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 border border-transparent hover:border-gray-200'
                    }
                  `}
                  onClick={handleClose}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-white' : 'group-hover:text-indigo-600'}`} />
                  <span className="text-sm font-medium">{item.label}</span>
                  {active && (
                    <div className="ml-auto w-2 h-2 bg-white/80 rounded-full animate-pulse" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 pt-6 border-t border-gray-100 space-y-2">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-medium transition-all duration-200 group"
            >
              <LogOut className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Logout</span>
            </button>
            <div className="text-xs text-gray-500 text-center pt-2">
              v1.0.0 • {new Date().getFullYear()}
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
