'use client'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-white">🏘️</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Desa Digital
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/artikel" className="text-lg font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Pengumuman
            </Link>
            <Link href="/layanan" className="text-lg font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Layanan
            </Link>
          </nav>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link
              href="/layanan"
              className="hidden sm:inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Ajukan Layanan
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200">
            <Link href="/artikel" className="block py-3 text-lg font-medium text-gray-700 hover:text-indigo-600">
              Pengumuman
            </Link>
            <Link href="/layanan" className="block py-3 text-lg font-medium text-gray-700 hover:text-indigo-600">
              Layanan
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
