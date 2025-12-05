'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { artikelApi, pendudukApi, layananApi } from '@/src/lib/api'
import { Users, FileText, Clock, CheckCircle2, Activity, LucideIcon } from 'lucide-react'
import StatCard from '@/src/components/admin/StatCard'
import ActivityItem from '@/src/components/admin/ActivityItem'
import LoadingSpinner from '@/src/components/admin/LoadingSpinner'
import ErrorMessage from '@/src/components/admin/ErrorMessage'

interface Stat {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: LucideIcon
  color: string
}

interface ActivityData {
  id: number
  title: string
  user: string
  time: string
  status: 'menunggu' | 'diproses' | 'selesai' | 'ditolak'
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stat[]>([])
  const [recentActivities, setRecentActivities] = useState<ActivityData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError('')

      // Fetch stats from API endpoints
      const [pendudukData, layananData, artikelData] = await Promise.all([
        pendudukApi.getAll(),
        layananApi.getAll(),
        artikelApi.getAll()
      ])

      const totalPenduduk = pendudukData.length
      const pendingLayanan = layananData.filter(l => l.status === 'MENUNGGU').length

      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const selesaiHariIni = layananData.filter(l => {
        if (l.status !== 'SELESAI' || !l.tanggalPengajuan) return false
        const updatedDate = new Date(l.tanggalPengajuan)
        updatedDate.setHours(0, 0, 0, 0)
        return updatedDate.getTime() === today.getTime()
      }).length

      const publishedArtikel = artikelData.filter(a => a.diterbitkan).length

      setStats([
        {
          title: 'Total Penduduk',
          value: totalPenduduk.toLocaleString(),
          change: '+12%',
          trend: 'up' as const,
          icon: Users,
          color: 'from-blue-500 to-cyan-500'
        },
        {
          title: 'Pengajuan Aktif',
          value: pendingLayanan.toString(),
          change: '+8%',
          trend: 'up' as const,
          icon: Clock,
          color: 'from-orange-500 to-yellow-500'
        },
        {
          title: 'Selesai Hari Ini',
          value: selesaiHariIni.toString(),
          change: '-3%',
          trend: 'down' as const,
          icon: CheckCircle2,
          color: 'from-green-500 to-emerald-500'
        },
        {
          title: 'Artikel Published',
          value: publishedArtikel.toString(),
          change: '+18%',
          trend: 'up' as const,
          icon: FileText,
          color: 'from-purple-500 to-pink-500'
        }
      ])

      // Transform layanan data into activities
      const formatTimeAgo = (dateString: string) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffMs = now.getTime() - date.getTime()
        const diffMins = Math.floor(diffMs / 60000)
        const diffHours = Math.floor(diffMins / 60)
        const diffDays = Math.floor(diffHours / 24)

        if (diffMins < 1) return 'Baru saja'
        if (diffMins < 60) return `${diffMins} menit lalu`
        if (diffHours < 24) return `${diffHours} jam lalu`
        if (diffDays < 7) return `${diffDays} hari lalu`
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
      }

      const formatJenisLayanan = (jenis: string) => {
        return jenis.replace(/_/g, ' ').toLowerCase()
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ')
      }

      // Get recent layanan sorted by date, take 5 most recent
      const recentLayanan = [...layananData]
        .sort((a, b) => new Date(b.tanggalPengajuan).getTime() - new Date(a.tanggalPengajuan).getTime())
        .slice(0, 5)
        .map(layanan => ({
          id: layanan.id,
          title: formatJenisLayanan(layanan.jenisLayanan),
          user: layanan.penduduk?.nama || 'Penduduk',
          time: formatTimeAgo(layanan.tanggalPengajuan),
          status: layanan.status.toLowerCase() as 'menunggu' | 'diproses' | 'selesai' | 'ditolak'
        }))

      setRecentActivities(recentLayanan)

    } catch (err) {
      console.error('Error fetching dashboard:', err)
      setError('Gagal memuat data dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  if (loading) {
    return <LoadingSpinner message="Memuat dashboard..." fullScreen />
  }

  return (
    <div className="min-h-full">
      {/* Error State */}
      {error && (
        <ErrorMessage
          message={error}
          onRetry={fetchDashboardData}
          className="mb-8"
        />
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts & Activities */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Aktivitas Terbaru</h3>
              <p className="text-sm text-gray-500">{recentActivities.length} layanan</p>
            </div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <ActivityItem key={activity.id} {...activity} />
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                Tidak ada aktivitas terbaru
              </div>
            )}
          </div>

          <Link
            href="/admin/layanan"
            className="w-full mt-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium text-gray-700 text-center transition-colors block"
          >
            Lihat Semua Layanan
          </Link>
        </div>

        {/* Chart Placeholder */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Statistik Layanan</h3>
              <p className="text-sm text-gray-500">30 hari terakhir</p>
            </div>
            <Activity className="w-8 h-8 text-indigo-500" />
          </div>
          <div className="h-64 bg-gradient-to-br from-gray-50 to-indigo-50/30 rounded-xl flex items-center justify-center text-gray-500 border-2 border-dashed border-gray-200">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <div className="font-medium">Chart akan diintegrasikan</div>
              <div className="text-xs text-gray-400 mt-1">Grafik statistik layanan</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
