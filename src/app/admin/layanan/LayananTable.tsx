'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Clock, CheckCircle2, XCircle, Loader2, Filter } from 'lucide-react'
import DataToolbar, { FilterOption } from '@/src/components/admin/DataToolbar'

type StatusLayanan = 'MENUNGGU' | 'DIPROSES' | 'SELESAI' | 'DITOLAK'

interface LayananRow {
    id: number
    jenisLayanan: string
    pemohon: string
    nik: string
    keterangan: string | null
    tanggalPengajuan: string
    status: StatusLayanan
}

const STATUS_FILTER_OPTIONS: FilterOption<'ALL' | StatusLayanan>[] = [
    { value: 'ALL', label: 'Semua', icon: <Filter className="h-3 w-3" /> },
    { value: 'MENUNGGU', label: 'Menunggu', icon: <Clock className="h-3 w-3" /> },
    { value: 'DIPROSES', label: 'Diproses', icon: <Loader2 className="h-3 w-3" /> },
    { value: 'SELESAI', label: 'Selesai', icon: <CheckCircle2 className="h-3 w-3" /> },
    { value: 'DITOLAK', label: 'Ditolak', icon: <XCircle className="h-3 w-3" /> },
]

const STATUS_BADGE_CONFIG: Record<StatusLayanan, { bg: string; text: string; border: string; icon: React.ReactNode; label: string }> = {
    MENUNGGU: {
        bg: 'bg-yellow-50',
        text: 'text-yellow-700',
        border: 'border-yellow-200',
        icon: <Clock className="w-3 h-3 mr-1" />,
        label: 'Menunggu',
    },
    DIPROSES: {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-200',
        icon: <Loader2 className="w-3 h-3 mr-1 animate-spin" />,
        label: 'Diproses',
    },
    SELESAI: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-200',
        icon: <CheckCircle2 className="w-3 h-3 mr-1" />,
        label: 'Selesai',
    },
    DITOLAK: {
        bg: 'bg-red-50',
        text: 'text-red-700',
        border: 'border-red-200',
        icon: <XCircle className="w-3 h-3 mr-1" />,
        label: 'Ditolak',
    },
}

function StatusBadge({ status }: { status: StatusLayanan }) {
    const config = STATUS_BADGE_CONFIG[status]
    return (
        <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}
        >
            {config.icon}
            {config.label}
        </span>
    )
}

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    })
}

export default function LayananTable({ initialData }: { initialData: LayananRow[] }) {
    const [items, setItems] = useState<LayananRow[]>(initialData)
    const [query, setQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState<'ALL' | StatusLayanan>('ALL')
    const [updatingId, setUpdatingId] = useState<number | null>(null)

    const data = useMemo(() => {
        return items.filter((item) => {
            const q = query.toLowerCase()
            const matchText =
                item.pemohon.toLowerCase().includes(q) ||
                item.nik.toLowerCase().includes(q) ||
                item.jenisLayanan.toLowerCase().includes(q)

            const matchStatus = statusFilter === 'ALL' || item.status === statusFilter

            return matchText && matchStatus
        })
    }, [items, query, statusFilter])

    // Count stats
    const stats = useMemo(() => ({
        total: items.length,
        menunggu: items.filter((i) => i.status === 'MENUNGGU').length,
        diproses: items.filter((i) => i.status === 'DIPROSES').length,
        selesai: items.filter((i) => i.status === 'SELESAI').length,
        ditolak: items.filter((i) => i.status === 'DITOLAK').length,
    }), [items])

    const handleStatusChange = async (id: number, newStatus: StatusLayanan) => {
        setUpdatingId(id)
        try {
            const res = await fetch(`/api/layanan/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            })
            if (res.ok) {
                // Update local state
                setItems((prev) =>
                    prev.map((item) =>
                        item.id === id ? { ...item, status: newStatus } : item
                    )
                )
            } else {
                const data = await res.json()
                alert(data.error || 'Gagal mengubah status')
            }
        } catch {
            alert('Terjadi kesalahan')
        } finally {
            setUpdatingId(null)
        }
    }

    return (
        <div className="space-y-4">
            {/* Reusable Toolbar */}
            <DataToolbar
                searchValue={query}
                onSearchChange={setQuery}
                searchPlaceholder="Cari nama, NIK, atau jenis layanan..."
                filterLabel="Status"
                filterOptions={STATUS_FILTER_OPTIONS}
                activeFilter={statusFilter}
                onFilterChange={setStatusFilter}
                addHref="/layanan"
                addLabel="Ajukan Layanan"
            />

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="text-2xl font-bold text-slate-900">{stats.total}</div>
                    <div className="text-xs text-slate-500">Total</div>
                </div>
                <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4">
                    <div className="text-2xl font-bold text-yellow-700">{stats.menunggu}</div>
                    <div className="text-xs text-yellow-600">Menunggu</div>
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <div className="text-2xl font-bold text-blue-700">{stats.diproses}</div>
                    <div className="text-xs text-blue-600">Diproses</div>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="text-2xl font-bold text-emerald-700">{stats.selesai}</div>
                    <div className="text-xs text-emerald-600">Selesai</div>
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                    <div className="text-2xl font-bold text-red-700">{stats.ditolak}</div>
                    <div className="text-xs text-red-600">Ditolak</div>
                </div>
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                {data.length === 0 ? (
                    <div className="px-6 py-10 text-center text-sm text-slate-500">
                        Belum ada pengajuan yang cocok dengan filter.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                <tr>
                                    <th className="px-4 py-3 text-left">Pemohon</th>
                                    <th className="px-4 py-3 text-left">NIK</th>
                                    <th className="px-4 py-3 text-left">Jenis Layanan</th>
                                    <th className="px-4 py-3 text-left">Keterangan</th>
                                    <th className="px-4 py-3 text-left">Tanggal</th>
                                    <th className="px-4 py-3 text-left">Status</th>
                                    <th className="px-4 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {data.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="px-4 py-3">
                                            <div className="font-medium text-slate-900">{item.pemohon}</div>
                                        </td>
                                        <td className="px-4 py-3 font-mono text-slate-600">{item.nik}</td>
                                        <td className="px-4 py-3 text-slate-700">{item.jenisLayanan}</td>
                                        <td className="px-4 py-3 text-slate-600 max-w-[200px] truncate" title={item.keterangan || ''}>
                                            {item.keterangan || '-'}
                                        </td>
                                        <td className="px-4 py-3 text-slate-600">
                                            {formatDate(item.tanggalPengajuan)}
                                        </td>
                                        <td className="px-4 py-3">
                                            <select
                                                value={item.status}
                                                onChange={(e) => handleStatusChange(item.id, e.target.value as StatusLayanan)}
                                                disabled={updatingId === item.id}
                                                className={`rounded-lg border px-2 py-1 text-xs font-medium outline-none transition-colors cursor-pointer disabled:opacity-50 ${STATUS_BADGE_CONFIG[item.status].bg
                                                    } ${STATUS_BADGE_CONFIG[item.status].text} ${STATUS_BADGE_CONFIG[item.status].border}`}
                                            >
                                                <option value="MENUNGGU">Menunggu</option>
                                                <option value="DIPROSES">Diproses</option>
                                                <option value="SELESAI">Selesai</option>
                                                <option value="DITOLAK">Ditolak</option>
                                            </select>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <Link
                                                href={`/admin/layanan/${item.id}`}
                                                className="inline-flex items-center rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                                            >
                                                Detail
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}
