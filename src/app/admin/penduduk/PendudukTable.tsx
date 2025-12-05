'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Edit2, Trash2, Eye, Filter, User, Users } from 'lucide-react'
import DataToolbar, { FilterOption } from '@/src/components/admin/DataToolbar'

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

const GENDER_FILTER_OPTIONS: FilterOption<'ALL' | JenisKelamin>[] = [
    { value: 'ALL', label: 'Semua', icon: <Filter className="h-3 w-3" /> },
    { value: 'LAKI_LAKI', label: 'Laki-laki', icon: <User className="h-3 w-3" /> },
    { value: 'PEREMPUAN', label: 'Perempuan', icon: <Users className="h-3 w-3" /> },
]

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
}

export default function PendudukTable({ initialData }: { initialData: PendudukRow[] }) {
    const [items, setItems] = useState<PendudukRow[]>(initialData)
    const [query, setQuery] = useState('')
    const [jkFilter, setJkFilter] = useState<'ALL' | JenisKelamin>('ALL')
    const [deletingId, setDeletingId] = useState<number | null>(null)

    const data = useMemo(() => {
        return items.filter((p) => {
            const q = query.toLowerCase()
            const matchText =
                p.nama.toLowerCase().includes(q) ||
                p.nik.toLowerCase().includes(q) ||
                p.alamat.toLowerCase().includes(q) ||
                p.pekerjaan.toLowerCase().includes(q)

            const matchJk = jkFilter === 'ALL' || p.jenisKelamin === jkFilter

            return matchText && matchJk
        })
    }, [items, query, jkFilter])

    const stats = useMemo(() => ({
        total: items.length,
        lakiLaki: items.filter((p) => p.jenisKelamin === 'LAKI_LAKI').length,
        perempuan: items.filter((p) => p.jenisKelamin === 'PEREMPUAN').length,
    }), [items])

    const handleDelete = async (id: number) => {
        if (!confirm('Apakah Anda yakin ingin menghapus data penduduk ini?')) return

        setDeletingId(id)
        try {
            const res = await fetch(`/api/penduduk/${id}`, { method: 'DELETE' })
            if (res.ok) {
                // Remove from local state - no page refresh needed
                setItems((prev) => prev.filter((item) => item.id !== id))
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

    return (
        <div className="space-y-4">
            {/* Reusable Toolbar */}
            <DataToolbar
                searchValue={query}
                onSearchChange={setQuery}
                searchPlaceholder="Cari nama, NIK, alamat, atau pekerjaan..."
                filterLabel="Jenis Kelamin"
                filterOptions={GENDER_FILTER_OPTIONS}
                activeFilter={jkFilter}
                onFilterChange={setJkFilter}
                addHref="/admin/penduduk/tambah"
                addLabel="Tambah Penduduk"
            />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="text-2xl font-bold text-slate-900">{stats.total}</div>
                    <div className="text-xs text-slate-500">Total Penduduk</div>
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <div className="text-2xl font-bold text-blue-700">{stats.lakiLaki}</div>
                    <div className="text-xs text-blue-600">Laki-laki</div>
                </div>
                <div className="rounded-xl border border-pink-200 bg-pink-50 p-4">
                    <div className="text-2xl font-bold text-pink-700">{stats.perempuan}</div>
                    <div className="text-xs text-pink-600">Perempuan</div>
                </div>
            </div>

            {/* Tabel */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {data.length === 0 ? (
                    <div className="px-6 py-10 text-center text-sm text-slate-500">
                        Belum ada data penduduk yang cocok dengan filter.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                <tr>
                                    <th className="px-4 py-3 text-left">NIK</th>
                                    <th className="px-4 py-3 text-left">Nama</th>
                                    <th className="px-4 py-3 text-left">TTL</th>
                                    <th className="px-4 py-3 text-left">Alamat</th>
                                    <th className="px-4 py-3 text-left">JK</th>
                                    <th className="px-4 py-3 text-left">Pekerjaan</th>
                                    <th className="px-4 py-3 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {data.map((p) => (
                                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                                        <td className="px-4 py-3 font-mono text-xs text-slate-700">
                                            {p.nik}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="font-medium text-slate-900">{p.nama}</div>
                                            {p.noHp && (
                                                <div className="text-xs text-slate-500">{p.noHp}</div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-slate-700">
                                            <div>{p.tempatLahir}</div>
                                            <div className="text-xs text-slate-500">
                                                {formatDate(p.tanggalLahir)}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-slate-700">
                                            <div className="max-w-[200px] truncate">{p.alamat}</div>
                                            <div className="text-xs text-slate-500">
                                                RT {p.rt || '-'} / RW {p.rw || '-'}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${p.jenisKelamin === 'LAKI_LAKI'
                                                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                : 'bg-pink-50 text-pink-700 border border-pink-200'
                                                }`}>
                                                {p.jenisKelamin === 'LAKI_LAKI' ? 'L' : 'P'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-slate-700">
                                            {p.pekerjaan || '-'}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="inline-flex gap-1">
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
