'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Home, Building2, Newspaper, FileText, Users, Phone } from 'lucide-react'
import { useState } from 'react'
import logo from '@/public/images/images.png'
export default function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Beranda', icon: Home },
    { href: '/profil-desa', label: 'Profil', icon: Building2 },
    { href: '/pengumuman', label: 'Pengumuman', icon: Newspaper },
    { href: '/artikel', label: 'Artikel', icon: FileText },
    { href: '/layanan', label: 'Layanan', icon: FileText },
  ]

  return (
    <header className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-16">

          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 lg:w-10 lg:h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow overflow-hidden">
              <Image src={logo} alt="Logo Desa Tatung" width={40} height={40} className="object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="hidden lg:block text-xl font-bold text-gray-900">Desa tatung</span>
              <span className="hidden lg:block text-sm font-bold text-gray-900">kecamatan balong kabupaten ponorogo</span>
            </div>
          </Link>

          {/* Desktop Nav - Compact */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center space-x-1.5 px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          {/* Actions - Clean CTA */}
          <div className="flex items-center space-x-3">
            <Link
              href="/layanan"
              className="hidden lg:inline-flex items-center space-x-1.5 bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span>Ajukan</span>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Clean Cards */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <div className="max-w-6xl mx-auto px-4 py-4 space-y-1">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
              >
                <Icon className="w-5 h-5 text-gray-600 group-hover:text-indigo-600" />
                <span className="font-medium text-gray-900">{label}</span>
              </Link>
            ))}
            <div className="h-px bg-gray-100 my-2" />
            <Link
              href="/layanan"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center space-x-3 p-3 bg-indigo-50 border border-indigo-100 rounded-xl hover:bg-indigo-100 transition-colors font-medium text-indigo-900"
            >
              <FileText className="w-5 h-5" />
              <span>Ajukan Layanan</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
