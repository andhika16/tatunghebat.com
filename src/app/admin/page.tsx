'use client'

import Link from 'next/link'
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  LogOut,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  BarChart3,
  PieChart,
  Activity,
  Bell,
  Search,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Mock data for dashboard
  const stats = [
    {
      title: 'Total Penduduk',
      value: '5,234',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Pengajuan Aktif',
      value: '48',
      change: '+8%',
      trend: 'up',
      icon: Clock,
      color: 'from-orange-500 to-yellow-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    },
    {
      title: 'Selesai Hari Ini',
      value: '23',
      change: '-3%',
      trend: 'down',
      icon: CheckCircle2,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Artikel Published',
      value: '156',
      change: '+18%',
      trend: 'up',
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'pengajuan',
      title: 'Surat Keterangan Domisili',
      user: 'Ahmad Rifai',
      time: '5 menit lalu',
      status: 'pending'
    },
    {
      id: 2,
      type: 'approved',
      title: 'Surat Tidak Mampu',
      user: 'Siti Nurhaliza',
      time: '15 menit lalu',
      status: 'approved'
    },
    {
      id: 3,
      type: 'pengajuan',
      title: 'Surat Pengantar Nikah',
      user: 'Budi Santoso',
      time: '30 menit lalu',
      status: 'pending'
    },
    {
      id: 4,
      type: 'rejected',
      title: 'Surat Keterangan Usaha',
      user: 'Dewi Lestari',
      time: '1 jam lalu',
      status: 'rejected'
    },
    {
      id: 5,
      type: 'approved',
      title: 'Surat Keterangan Domisili',
      user: 'Eko Prasetyo',
      time: '2 jam lalu',
      status: 'approved'
    },
  ]

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin', active: true },
    { icon: Users, label: 'Penduduk', href: '/admin/penduduk' },
    { icon: FileText, label: 'Artikel', href: '/admin/artikel' },
    { icon: BarChart3, label: 'Layanan', href: '/admin/layanan' },
    { icon: Settings, label: 'Pengaturan', href: '/admin/settings' },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs font-semibold">Pending</span>
      case 'approved':
        return <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-semibold">Disetujui</span>
      case 'rejected':
        return <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-semibold">Ditolak</span>
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-40 w-72 h-screen transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="h-full px-4 py-6 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-700 flex flex-col">
          {/* Logo */}
          <div className="flex items-center justify-between mb-8 px-2">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Admin Panel
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Desa Digital</p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Admin Info */}
          <div className="mb-8 p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-xl font-bold border-2 border-white/30">
                AD
              </div>
              <div>
                <div className="font-semibold">Admin Desa</div>
                <div className="text-xs text-blue-100">administrator</div>
              </div>
            </div>
            <div className="text-xs text-blue-100">
              Login: 30 Nov 2025, 09:00
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${item.active
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Logout Button */}
          <button className="flex items-center space-x-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-medium transition-all duration-200 w-full">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-slate-700">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
                >
                  <Menu className="w-6 h-6" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Selamat datang kembali, Admin!</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {/* Search Bar */}
                <div className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-slate-800 rounded-xl">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari..."
                    className="bg-transparent border-none outline-none text-sm w-64"
                  />
                </div>

                {/* Notifications */}
                <button className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                  <Bell className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700 group hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className={`flex items-center space-x-1 text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                      <TrendingUp className={`w-4 h-4 ${stat.trend === 'down' ? 'rotate-180' : ''}`} />
                      <span>{stat.change}</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {stat.title}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Charts and Recent Activity */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Chart Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Activity Chart */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-slate-700">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      Aktivitas Layanan
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Statistik pengajuan 30 hari terakhir
                    </p>
                  </div>
                  <Activity className="w-8 h-8 text-indigo-500" />
                </div>

                {/* Simple Bar Chart Visualization */}
                <div className="space-y-4">
                  {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map((day, index) => {
                    const percentage = Math.random() * 100
                    return (
                      <div key={day} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-700 dark:text-gray-300 font-medium">{day}</span>
                          <span className="text-gray-500 dark:text-gray-400">{Math.floor(percentage)}%</span>
                        </div>
                        <div className="h-3 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-6">Quick Actions</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Link
                    href="/admin/penduduk"
                    className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center space-x-3 group"
                  >
                    <Users className="w-8 h-8 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="font-semibold">Kelola Penduduk</div>
                      <div className="text-xs text-blue-100">Data warga desa</div>
                    </div>
                  </Link>

                  <Link
                    href="/admin/artikel"
                    className="p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center space-x-3 group"
                  >
                    <FileText className="w-8 h-8 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="font-semibold">Buat Artikel</div>
                      <div className="text-xs text-blue-100">Publikasi berita</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-slate-700">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    Aktivitas Terbaru
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Real-time updates
                  </p>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>

              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors border border-gray-100 dark:border-slate-600"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                          {activity.title}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          oleh {activity.user}
                        </div>
                      </div>
                      {getStatusBadge(activity.status)}
                    </div>
                    <div className="flex items-center text-xs text-gray-400">
                      <Clock className="w-3 h-3 mr-1" />
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 py-3 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-xl font-medium text-gray-700 dark:text-gray-300 transition-colors">
                Lihat Semua
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
