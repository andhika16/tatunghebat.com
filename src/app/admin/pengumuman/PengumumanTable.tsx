'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, MapPin, Edit2, Trash2, AlertCircle, Filter, User } from 'lucide-react'
import { FilterOption } from '@/src/components/admin/DataToolbar'
import AdminDataTable from '@/src/components/admin/AdminDataTable'

interface PengumumanRow {
    id: number
    judul: string
    kategori: string
    tanggal: string | null
    lokasi: string
    penting: boolean
    penulis: string
    tanggalBuat: string
}

const PENTING_FILTER_OPTIONS: FilterOption<any>[] = [
    { value: 'ALL', label: 'Semua', icon: <Filter className="h-3 w-3" /> },
    { value: 'IMPORTANT', label: 'Penting', icon: <AlertCircle className="h-3 w-3" /> },
    { value: 'NORMAL', label: 'Biasa', icon: <Calendar className="h-3 w-3" /> },
]

export default function PengumumanTable({ initialData }: { initialData: PengumumanRow[] }) {
    const [deletingId, setDeletingId] = useState<number | null>(null)

    const handleDelete = async (id: number) => {
        if (!confirm('Apakah Anda yakin ingin menghapus pengumuman ini?')) return

        setDeletingId(id)
        try {
            const res = await fetch(`/api/pengumuman/${id}`, { method: 'DELETE' })
            if (res.ok) {
                window.location.reload()
            } else {
                alert('Gagal menghapus pengumuman')
            }
        } catch {
            alert('Terjadi kesalahan')
        } finally {
            setDeletingId(null)
        }
    }

    const formatDate = (dateString: string | null) => {
        if (!dateString) return '-'
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        })
    }

    const statsConfig = [
        {
            label: 'Total Pengumuman',
            getValue: (items: any[]) => items.length
        },
        {
            label: 'Penting',
            getValue: (items: any[]) => items.filter(p => p.penting).length,
            bgClass: 'bg-amber-50',
            colorClass: 'text-amber-700',
            borderClass: 'border-amber-200'
        },
        {
            label: 'Biasa',
            getValue: (items: any[]) => items.filter(p => !p.penting).length,
            bgClass: 'bg-indigo-50',
            colorClass: 'text-indigo-700',
            borderClass: 'border-indigo-200'
        }
    ]

    return (
        <AdminDataTable<PengumumanRow>
            initialData={initialData}
            searchKeys={['judul', 'kategori', 'penulis']}
            searchPlaceholder="Cari judul, kategori, atau penulis..."
            filterLabel="Prioritas"
            filterOptions={PENTING_FILTER_OPTIONS}
            filterKey="penting"
            statsConfig={statsConfig}
            addHref="/admin/pengumuman/tambah"
            addLabel="Buat Pengumuman"
            renderItem={(p) => (
                <div className="flex items-center gap-4 p-4 hover:bg-slate-50/60 transition-colors">
                    <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${p.penting ? 'bg-amber-100 text-amber-600' : 'bg-indigo-100 text-indigo-600'
                        }`}>
                        {p.penting ? <AlertCircle className="h-6 w-6" /> : <Calendar className="h-6 w-6" />}
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-slate-900 truncate">
                                {p.judul}
                            </h3>
                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border ${p.penting
                                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                                    : 'bg-slate-100 text-slate-600 border-slate-200'
                                }`}>
                                {p.kategori}
                            </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                                <User className="h-3 w-3" /> {p.penulis}
                            </span>
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> {formatDate(p.tanggal)}
                            </span>
                            <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" /> {p.lokasi}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href={`/admin/pengumuman/${p.id}/edit`}
                            className="rounded-lg border border-indigo-200 bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100"
                            title="Edit pengumuman"
                        >
                            <Edit2 className="h-4 w-4" />
                        </Link>
                        <button
                            type="button"
                            onClick={() => handleDelete(p.id)}
                            disabled={deletingId === p.id}
                            className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                            title="Hapus pengumuman"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}
        />
    )
}
