"use client"
import { useState } from 'react'
import Link from 'next/link'
import { Edit2, Trash2, Eye, Filter, User, Users, MapPin, Briefcase, Phone } from 'lucide-react'
import { FilterOption } from '@/src/components/admin/DataToolbar'
import AdminDataTable from '@/src/components/admin/AdminDataTable'

type JenisKelamin = 'LAKI_LAKI' | 'PEREMPUAN'

interface PendudukRow {
    id: number
    nik: string
    nama: string
    tempatLahir: string
    tanggalLahir: string
    alamat: string
    rt: string
    rw: string
    jenisKelamin: JenisKelamin
    agama: string
    pekerjaan: string
    noHp: string
}

const GENDER_FILTER_OPTIONS: FilterOption<any>[] = [
    { value: 'ALL', label: 'Semua', icon: <Filter className="h-3 w-3" /> },
    { value: 'LAKI_LAKI', label: 'Laki-laki', icon: <User className="h-3 w-3" /> },
    { value: 'PEREMPUAN', label: 'Perempuan', icon: <Users className="h-3 w-3" /> },
]

export default function PendudukTable({ initialData }: { initialData: PendudukRow[] }) {
    const [deletingId, setDeletingId] = useState<number | null>(null)

    const handleDelete = async (id: number) => {
        if (!confirm('Apakah Anda yakin ingin menghapus data penduduk ini?')) return

        setDeletingId(id)
        try {
            const res = await fetch(`/api/penduduk/${id}`, { method: 'DELETE' })
            if (res.ok) {
                window.location.reload()
            } else {
                const data = await res.json()
                alert(data.error || 'Gagal menghapus data')
            }
        } catch {
            alert('Terjadi kesalahan')
        } finally {
            setDeletingId(null)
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
            label: 'Total Penduduk',
            getValue: (items: any[]) => items.length
        },
        {
            label: 'Laki-laki',
            getValue: (items: any[]) => items.filter(p => p.jenisKelamin === 'LAKI_LAKI').length,
            bgClass: 'bg-blue-50',
            colorClass: 'text-blue-700',
            borderClass: 'border-blue-200'
        },
        {
            label: 'Perempuan',
            getValue: (items: any[]) => items.filter(p => p.jenisKelamin === 'PEREMPUAN').length,
            bgClass: 'bg-pink-50',
            colorClass: 'text-pink-700',
            borderClass: 'border-pink-200'
        }
    ]

    return (
        <AdminDataTable<PendudukRow>
            initialData={initialData}
            searchKeys={['nama', 'nik', 'alamat', 'pekerjaan']}
            searchPlaceholder="Cari nama, NIK, alamat, atau pekerjaan..."
            filterLabel="Jenis Kelamin"
            filterOptions={GENDER_FILTER_OPTIONS}
            filterKey="jenisKelamin"
            statsConfig={statsConfig}
            addHref="/admin/penduduk/tambah"
            addLabel="Tambah Penduduk"
            renderItem={(p) => (
                <div className="flex items-center gap-4 p-4 hover:bg-slate-50/60 transition-colors">
                    <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${p.jenisKelamin === 'LAKI_LAKI' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'
                        }`}>
                        <User className="h-6 w-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-slate-900 truncate">
                                {p.nama}
                            </h3>
                            <span className="text-xs font-mono text-slate-400">
                                {p.nik}
                            </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" /> {p.alamat} (RT {p.rt}/RW {p.rw})
                            </span>
                            <span className="flex items-center gap-1">
                                <Briefcase className="h-3 w-3" /> {p.pekerjaan || '-'}
                            </span>
                            {p.noHp && (
                                <span className="flex items-center gap-1">
                                    <Phone className="h-3 w-3" /> {p.noHp}
                                </span>
                            )}
                            <span>
                                {p.tempatLahir}, {formatDate(p.tanggalLahir)}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href={`/admin/penduduk/${p.id}`}
                            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                            title="Detail"
                        >
                            <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                            href={`/admin/penduduk/${p.id}/edit`}
                            className="rounded-lg border border-indigo-200 bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100"
                            title="Edit"
                        >
                            <Edit2 className="h-4 w-4" />
                        </Link>
                        <button
                            type="button"
                            onClick={() => handleDelete(p.id)}
                            disabled={deletingId === p.id}
                            className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                            title="Hapus"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}
        />
    )
}
