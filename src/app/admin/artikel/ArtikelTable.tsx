'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Eye, EyeOff, Edit2, Trash2, ExternalLink, Filter } from 'lucide-react'
import DataToolbar, { FilterOption } from '@/src/components/admin/DataToolbar'

interface ArtikelRow {
    id: number
    judul: string
    slug: string
    gambar: string | null
    penulis: string
    tanggalBuat: string
    diterbitkan: boolean
}

type PublishFilter = 'ALL' | 'PUBLISHED' | 'DRAFT'

const PUBLISH_FILTER_OPTIONS: FilterOption<PublishFilter>[] = [
    { value: 'ALL', label: 'Semua', icon: <Filter className="h-3 w-3" /> },
    { value: 'PUBLISHED', label: 'Diterbitkan', icon: <Eye className="h-3 w-3" /> },
    { value: 'DRAFT', label: 'Draft', icon: <EyeOff className="h-3 w-3" /> },
]

export default function ArtikelTable({ initialData }: { initialData: ArtikelRow[] }) {
    const [items, setItems] = useState<ArtikelRow[]>(initialData)
    const [query, setQuery] = useState('')
    const [publishFilter, setPublishFilter] = useState<PublishFilter>('ALL')
    const [deletingId, setDeletingId] = useState<number | null>(null)

    const data = useMemo(() => {
        return items.filter((a) => {
            const q = query.toLowerCase()
            const matchText =
                a.judul.toLowerCase().includes(q) ||
                a.penulis.toLowerCase().includes(q) ||
                a.slug.toLowerCase().includes(q)

            const matchPublish =
                publishFilter === 'ALL'
                    ? true
                    : publishFilter === 'PUBLISHED'
                        ? a.diterbitkan
                        : !a.diterbitkan

            return matchText && matchPublish
        })
    }, [items, query, publishFilter])

    const handleDelete = async (id: number) => {
        if (!confirm('Apakah Anda yakin ingin menghapus artikel ini?')) return

        setDeletingId(id)
        try {
            const res = await fetch(`/api/artikel/${id}`, { method: 'DELETE' })
            if (res.ok) {
                // Remove from local state - no page refresh needed
                setItems((prev) => prev.filter((item) => item.id !== id))
            } else {
                alert('Gagal menghapus artikel')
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

    return (
        <div className="space-y-4">
            {/* Reusable Toolbar */}
            <DataToolbar
                searchValue={query}
                onSearchChange={setQuery}
                searchPlaceholder="Cari judul, penulis, atau slug..."
                filterLabel="Status"
                filterOptions={PUBLISH_FILTER_OPTIONS}
                activeFilter={publishFilter}
                onFilterChange={setPublishFilter}
                addHref="/admin/artikel/tambah"
                addLabel="Tulis Artikel"
            />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="text-2xl font-bold text-slate-900">{items.length}</div>
                    <div className="text-xs text-slate-500">Total Artikel</div>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="text-2xl font-bold text-emerald-700">
                        {items.filter((a) => a.diterbitkan).length}
                    </div>
                    <div className="text-xs text-emerald-600">Diterbitkan</div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <div className="text-2xl font-bold text-amber-700">
                        {items.filter((a) => !a.diterbitkan).length}
                    </div>
                    <div className="text-xs text-amber-600">Draft</div>
                </div>
            </div>

            {/* Article Grid */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {data.length === 0 ? (
                    <div className="px-6 py-10 text-center text-sm text-slate-500">
                        Belum ada artikel yang cocok dengan filter.
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {data.map((artikel) => (
                            <div
                                key={artikel.id}
                                className="flex items-center gap-4 p-4 hover:bg-slate-50/60 transition-colors"
                            >
                                {/* Thumbnail */}
                                <div className="relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100">
                                    {artikel.gambar ? (
                                        <Image
                                            src={artikel.gambar}
                                            alt={artikel.judul}
                                            fill
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-2xl">
                                            📄
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-semibold text-slate-900 truncate">
                                            {artikel.judul}
                                        </h3>
                                        {artikel.diterbitkan ? (
                                            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
                                                <Eye className="mr-1 h-3 w-3" /> Live
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200">
                                                <EyeOff className="mr-1 h-3 w-3" /> Draft
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-slate-500">
                                        <span>Oleh: {artikel.penulis}</span>
                                        <span>•</span>
                                        <span>{formatDate(artikel.tanggalBuat)}</span>
                                        <span>•</span>
                                        <span className="font-mono text-slate-400">/{artikel.slug}</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2">
                                    {artikel.diterbitkan && (
                                        <Link
                                            href={`/artikel/${artikel.slug}`}
                                            target="_blank"
                                            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-indigo-600"
                                            title="Lihat artikel"
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                        </Link>
                                    )}
                                    <Link
                                        href={`/admin/artikel/${artikel.id}/edit`}
                                        className="rounded-lg border border-indigo-200 bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100"
                                        title="Edit artikel"
                                    >
                                        <Edit2 className="h-4 w-4" />
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(artikel.id)}
                                        disabled={deletingId === artikel.id}
                                        className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                                        title="Hapus artikel"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
