'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Home, Building2, Newspaper, FileText, ChevronDown, LogOut, ChartNoAxesColumnIncreasing, UserIcon } from 'lucide-react'
import { useState, useEffect } from 'react'
import logo from '@/public/images/images.png'
import { useAuthStore } from '@/src/stores/authStore'

export default function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const isLoading = useAuthStore((state) => state.isLoading)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-2 sm:px-3 lg:px-4">
          <div className="flex items-center justify-between h-14 lg:h-16">
            {/* Logo Placeholder */}
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 lg:w-7 lg:h-7 bg-gray-200  animate-pulse" />
              <div className="flex flex-col space-y-1">
                <div className="w-24 h-3 bg-gray-200  animate-pulse" />
                <div className="w-32 h-3 bg-gray-200  animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </header>
    )
  }

  const navItems = [
    { href: '/', label: 'Beranda', icon: Home },
    {
      href: '/profil',
      label: 'Profil',
      icon: Building2,
      children: [
        { href: '/profil', label: 'Profil Desa' },
        { href: '/sejarah', label: 'Sejarah Desa' },
      ]
    },
    {
      href: '/pengumuman',
      label: 'Pengumuman',
      icon: Newspaper,
      children: [
        { href: '/pengumuman', label: 'Pengumuman' },
        { href: '/anggaran', label: 'Anggaran' },
      ]
    },
    { href: '/artikel', label: 'Artikel', icon: FileText },
    { href: '/statistik', label: 'Infografis', icon: ChartNoAxesColumnIncreasing },
    { href: '/layanan', label: 'Layanan', icon: UserIcon },
  ]

  const toggleDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label)
  }

  return (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-screen-xl mx-auto px-2 sm:px-3 lg:px-4">
        <div className="flex items-center justify-between h-14 lg:h-16">

          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 lg:w-7 lg:h-7 bg-indigo-600  flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow overflow-hidden">
              <Image src={logo} alt="Logo Desa Tatung" width={40} height={40} className="object-cover" />
            </div>
            <div className="flex flex-col capitalize">
              <span className="text-xl font-bold text-gray-900">Desa tatung</span>
              <span className="text-sm  text-gray-900 tracking-wide">kec.balong kab.ponorogo</span>
            </div>
          </Link>

          {/* Desktop Nav - Compact */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.children ? (
                  <button
                    className="flex items-center space-x-1.5 px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50  transition-all duration-200 group-hover:bg-indigo-50"
                  >
                    <item.icon className="w-3 h-3" />
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center space-x-1.5 px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50  transition-all duration-200"
                  >
                    <item.icon className="w-3 h-3" />
                    <span>{item.label}</span>
                  </Link>
                )}

                {/* Dropdown Menu */}
                {item.children && (
                  <div className="absolute top-full left-0 w-56 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-white  shadow-xl border border-gray-100 overflow-hidden p-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2 text-base text-gray-700 hover:bg-indigo-50 hover:text-indigo-600  transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions - Clean CTA */}
          <div className="flex items-center space-x-3">
            {isLoading ? (
              <div className="hidden lg:flex items-center space-x-2 px-3 py-2">
                <div className="w-3 h-3 border-2 border-indigo-600 border-t-transparent  animate-spin"></div>
                <span className="text-base text-gray-500">Memuat...</span>
              </div>
            ) : user ? (
              <div className="hidden lg:flex items-center gap-3 pl-3 border-l border-gray-200">
                <div className="flex flex-col items-end">
                  <span className="text-base font-semibold text-gray-900">{user?.nama || 'User'}</span>
                  <span className="text-sm text-gray-500">Penduduk</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50  transition-colors"
                  title="Keluar"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden lg:inline-flex items-center space-x-1.5 text-gray-700 hover:text-indigo-600 font-medium text-base px-3 py-2  hover:bg-indigo-50 transition-colors"
              >
                <span>Masuk</span>
              </Link>
            )}

            <Link
              href="/layanan"
              className="hidden lg:inline-flex items-center space-x-1.5 bg-indigo-600 text-white px-2.5 py-2  font-medium text-base hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md"
            >
              <FileText className="w-3 h-3" />
              <span>Ajukan</span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1.5  hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Clean Cards */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg h-[calc(100vh-3.5rem)] overflow-y-auto">
          <div className="max-w-screen-xl mx-auto px-2 py-2 space-y-1">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleDropdown(item.label)}
                      className="w-full flex items-center justify-between p-3  hover:bg-gray-50 transition-colors text-gray-900 font-medium"
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className="w-3.5 h-3.5 text-gray-600" />
                        <span>{item.label}</span>
                      </div>
                      <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>

                    {activeDropdown === item.label && (
                      <div className="pl-11 pr-3 space-y-1 pb-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 px-3 text-base text-gray-600 hover:text-indigo-600 hover:bg-indigo-50  transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center space-x-3 p-3  hover:bg-gray-50 transition-colors group"
                  >
                    <item.icon className="w-3.5 h-3.5 text-gray-600 group-hover:text-indigo-600" />
                    <span className="font-medium text-gray-900">{item.label}</span>
                  </Link>
                )}
              </div>
            ))}
            <div className="h-px bg-gray-100 my-2" />
            <Link
              href="/layanan"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center space-x-3 p-3 bg-indigo-50 border border-indigo-100  hover:bg-indigo-100 transition-colors font-medium text-indigo-900"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Ajukan Layanan</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}



