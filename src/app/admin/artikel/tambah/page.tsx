'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, Eye, Loader2 } from 'lucide-react'
import ImageUpload from '@/src/components/admin/ImageUpload'
import RichTextEditor from '@/src/components/admin/RichTextEditor'

export default function TambahArtikelPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const [formData, setFormData] = useState({
        judul: '',
        slug: '',
        isi: '',
        gambar: '',
        penulis: '',
        diterbitkan: false,
    })

    // Auto-generate slug from title
    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim()
    }

    const handleTitleChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            judul: value,
            slug: generateSlug(value),
        }))
    }

    const handleSubmit = async (e: React.FormEvent, publish: boolean = false) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        try {
            const payload = {
                ...formData,
                diterbitkan: publish,
            }

            const res = await fetch('/api/artikel', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || 'Gagal menyimpan artikel')
            }

            router.push('/admin/artikel')
            router.refresh()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/artikel"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Tulis Artikel Baru</h1>
                        <p className="text-sm text-slate-500">Buat konten berita untuk website desa</p>
                    </div>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            {/* Form */}
            <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Judul */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Judul Artikel
                            </label>
                            <input
                                type="text"
                                value={formData.judul}
                                onChange={(e) => handleTitleChange(e.target.value)}
                                placeholder="Masukkan judul artikel yang menarik..."
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-lg font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                required
                            />
                            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                                <span>Slug:</span>
                                <code className="rounded bg-slate-100 px-2 py-0.5 font-mono">
                                    /artikel/{formData.slug || 'judul-artikel'}
                                </code>
                            </div>
                        </div>

                        {/* Isi */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Isi Artikel
                            </label>
                            <RichTextEditor
                                value={formData.isi}
                                onChange={(value) => setFormData((prev) => ({ ...prev, isi: value }))}
                                placeholder="Tulis konten artikel di sini..."
                            />
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Publish Options */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-slate-900 mb-4">Publikasi</h3>
                            <div className="space-y-3">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <Save className="h-4 w-4" />
                                    )}
                                    Simpan sebagai Draft
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => handleSubmit(e as any, true)}
                                    disabled={isLoading}
                                    className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                    Terbitkan Sekarang
                                </button>
                            </div>
                        </div>

                        {/* Gambar */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-slate-900 mb-4">Gambar Utama</h3>
                            <ImageUpload
                                value={formData.gambar}
                                onChange={(url) => setFormData((prev) => ({ ...prev, gambar: url }))}
                                folder="artikel"
                            />
                        </div>

                        {/* Penulis */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-slate-900 mb-4">Penulis</h3>
                            <input
                                type="text"
                                value={formData.penulis}
                                onChange={(e) => setFormData((prev) => ({ ...prev, penulis: e.target.value }))}
                                placeholder="Nama penulis (opsional)"
                                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                            />
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
