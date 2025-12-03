'use client'

import { Bell, Search, Menu, User } from 'lucide-react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useAdminStore } from '@/src/stores/adminStore'
import { useAuthStore } from '@/src/stores/authStore'

// Page titles mapping
const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/admin': {
    title: 'Dashboard',
    subtitle: 'Panel Administrasi Desa'
  },
  '/admin/penduduk': {
    title: 'Data Penduduk',
    subtitle: 'Kelola data penduduk desa'
  },
  '/admin/artikel': {
    title: 'Artikel',
    subtitle: 'Kelola artikel dan berita'
  },
  '/admin/layanan': {
    title: 'Layanan',
    subtitle: 'Kelola pengajuan layanan'
  },
  '/admin/settings': {
    title: 'Pengaturan',
    subtitle: 'Konfigurasi sistem'
  },
}

export default function Header() {
  const pathname = usePathname()
  const { toggleSidebar, notifications, clearNotifications } = useAdminStore()
  const { user } = useAuthStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)

  // Get page info based on current path
  const getPageInfo = () => {
    // Check exact match first
    if (PAGE_TITLES[pathname]) {
      return PAGE_TITLES[pathname]
    }

    // Check if it's a sub-route
    const baseRoute = '/' + pathname.split('/').slice(0, 3).join('/')
    if (PAGE_TITLES[baseRoute]) {
      return PAGE_TITLES[baseRoute]
    }

    // Default
    return { title: 'Admin Panel', subtitle: 'Desa Digital' }
  }

  const pageInfo = getPageInfo()

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left Section */}
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <div className="min-w-0">
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900 truncate">
                {pageInfo.title}
              </h1>
              <p className="text-xs lg:text-sm text-gray-500 truncate">
                {pageInfo.subtitle}
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-2 lg:space-x-3">
            {/* Search Bar - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-2 px-4 py-2.5 bg-gray-100/50 rounded-2xl border border-gray-200/50 w-64 lg:w-80 hover:border-gray-300 transition-colors">
              <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Cari layanan, penduduk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-sm flex-1 placeholder-gray-400 min-w-0"
              />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications)
                  if (notifications > 0) clearNotifications()
                }}
                className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5 text-gray-700 group-hover:text-indigo-600" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-red-500 text-white text-xs rounded-full px-1.5 shadow-lg animate-pulse">
                    {notifications > 99 ? '99+' : notifications}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 py-2 z-20">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-900">Notifikasi</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      <div className="px-4 py-8 text-center text-gray-500 text-sm">
                        Tidak ada notifikasi baru
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User Avatar - Hidden on small screens */}
            <div className="hidden sm:flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-xs font-bold text-white">
                  {user?.nama?.slice(0, 2).toUpperCase() || <User className="w-4 h-4" />}
                </span>
              </div>
              <div className="hidden lg:block min-w-0">
                <div className="text-sm font-semibold text-gray-900 truncate max-w-[120px]">
                  {user?.nama || 'Admin'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
