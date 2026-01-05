"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Clock, CheckCircle2, XCircle, Loader2, Filter, User, FileText, Calendar } from 'lucide-react'
import { FilterOption } from '@/src/components/admin/DataToolbar'
import AdminDataTable from '@/src/components/admin/AdminDataTable'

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

const STATUS_FILTER_OPTIONS: FilterOption<any>[] = [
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

export default function LayananTable({ initialData }: { initialData: LayananRow[] }) {
    const [updatingId, setUpdatingId] = useState<number | null>(null)

    const handleStatusChange = async (id: number, newStatus: StatusLayanan) => {
        setUpdatingId(id)
        try {
            const res = await fetch(`/api/layanan/${id}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            })
            if (res.ok) {
                window.location.reload()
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

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        })
    }

    const statsConfig = [
        {
            label: 'Total',
            getValue: (items: any[]) => items.length
        },
        {
            label: 'Menunggu',
            getValue: (items: any[]) => items.filter(i => i.status === 'MENUNGGU').length,
            bgClass: 'bg-yellow-50',
            colorClass: 'text-yellow-700',
            borderClass: 'border-yellow-200'
        },
        {
            label: 'Diproses',
            getValue: (items: any[]) => items.filter(i => i.status === 'DIPROSES').length,
            bgClass: 'bg-blue-50',
            colorClass: 'text-blue-700',
            borderClass: 'border-blue-200'
        },
        {
            label: 'Selesai',
            getValue: (items: any[]) => items.filter(i => i.status === 'SELESAI').length,
            bgClass: 'bg-emerald-50',
            colorClass: 'text-emerald-700',
            borderClass: 'border-emerald-200'
        }
    ]

    return (
        <AdminDataTable<LayananRow>
            initialData={initialData}
            searchKeys={['pemohon', 'nik', 'jenisLayanan']}
            searchPlaceholder="Cari nama, NIK, atau jenis layanan..."
            filterLabel="Status"
            filterOptions={STATUS_FILTER_OPTIONS}
            filterKey="status"
            statsConfig={statsConfig}
            addHref="/layanan"
            addLabel="Ajukan Layanan"
            renderItem={(item) => (
                <div className="flex items-center gap-4 p-4 hover:bg-slate-50/60 transition-colors">
                    <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600`}>
                        <FileText className="h-6 w-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-slate-900 truncate">
                                {item.jenisLayanan}
                            </h3>
                            <span className="text-xs text-slate-500">
                                #{item.id}
                            </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1 font-medium text-slate-700">
                                <User className="h-3 w-3" /> {item.pemohon}
                            </span>
                            <span className="font-mono text-slate-400">
                                {item.nik}
                            </span>
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> {formatDate(item.tanggalPengajuan)}
                            </span>
                            {item.keterangan && (
                                <span className="truncate max-w-[200px]" title={item.keterangan}>
                                    {item.keterangan}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={item.status}
                            onChange={(e) => handleStatusChange(item.id, e.target.value as StatusLayanan)}
                            disabled={updatingId === item.id}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold outline-none transition-colors cursor-pointer disabled:opacity-50 ${STATUS_BADGE_CONFIG[item.status].bg
                                } ${STATUS_BADGE_CONFIG[item.status].text} ${STATUS_BADGE_CONFIG[item.status].border}`}
                        >
                            <option value="MENUNGGU">Menunggu</option>
                            <option value="DIPROSES">Diproses</option>
                            <option value="SELESAI">Selesai</option>
                            <option value="DITOLAK">Ditolak</option>
                        </select>

                        <Link
                            href={`/admin/layanan/${item.id}`}
                            className="inline-flex items-center rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                        >
                            Detail
                        </Link>
                    </div>
                </div>
            )}
        />
    )
}
