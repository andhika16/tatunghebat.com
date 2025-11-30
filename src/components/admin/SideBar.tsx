'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, LayoutDashboard, FileText, ClipboardList } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/artikel', label: 'Artikel', icon: FileText },
  { href: '/dashboard/layanan', label: 'Layanan', icon: ClipboardList },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-gradient-to-b from-indigo-600 to-indigo-800 text-white shadow-2xl border-r border-indigo-500/50 min-h-screen fixed left-0 top-0 z-40">
      {/* Logo */}
      <div className="p-8 border-b border-indigo-500/30">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
          Admin Desa
        </h1>
        <p className="text-indigo-200 text-sm mt-1">Panel Kelola</p>
      </div>

      {/* Nav Links */}
      <nav className="p-6 space-y-2 mt-8">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-white/20 backdrop-blur-sm shadow-lg border border-white/30'
                  : 'hover:bg-white/10 hover:shadow-md'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-100' : 'text-indigo-300 group-hover:text-white'}`} />
              <span className="font-medium">{label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-6 left-6 right-6">
        <button className="w-full flex items-center space-x-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-200 border border-white/20">
          <LogOut className="w-5 h-5" />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  )
}
