'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, AlertCircle, Loader2, Calendar, Clock, MapPin } from 'lucide-react'
import RichTextEditor from '@/src/components/admin/RichTextEditor'

export default function EditPengumumanPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [isFetching, setIsFetching] = useState(true)
    const [error, setError] = useState('')

    const [formData, setFormData] = useState({
        judul: '',
        isi: '',
        kategori: 'Umum',
        tanggal: '',
        waktu: '',
        lokasi: '',
        penting: false,
        penulis: '',
    })

    useEffect(() => {
        const fetchPengumuman = async () => {
            try {
                const res = await fetch(`/api/pengumuman/${params.id}`)
                if (!res.ok) throw new Error('Gagal mengambil data pengumuman')
                const { data } = await res.json()

                setFormData({
                    judul: data.judul,
                    isi: data.isi,
                    kategori: data.kategori || 'Umum',
                    tanggal: data.tanggal ? new Date(data.tanggal).toISOString().split('T')[0] : '',
                    waktu: data.waktu || '',
                    lokasi: data.lokasi || '',
                    penting: data.penting,
                    penulis: data.penulis || '',
                })
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
            } finally {
                setIsFetching(false)
            }
        }

        fetchPengumuman()
    }, [params.id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        try {
            const res = await fetch(`/api/pengumuman/${params.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || 'Gagal memperbarui pengumuman')
            }

            router.push('/admin/pengumuman')
            router.refresh()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
        } finally {
            setIsLoading(false)
        }
    }

    if (isFetching) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/pengumuman"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Edit Pengumuman</h1>
                        <p className="text-sm text-slate-500">Perbarui informasi pengumuman desa</p>
                    </div>
                </div>
            </div>

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="space-y-6 lg:col-span-2">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Judul Pengumuman
                            </label>
                            <input
                                type="text"
                                value={formData.judul}
                                onChange={(e) => setFormData((prev) => ({ ...prev, judul: e.target.value }))}
                                placeholder="Contoh: Penyaluran BLT Tahap IV..."
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-lg font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                required
                            />
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Isi Pengumuman
                            </label>
                            <RichTextEditor
                                value={formData.isi}
                                onChange={(value) => setFormData((prev) => ({ ...prev, isi: value }))}
                                placeholder="Tulis rincian pengumuman di sini..."
                            />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 text-indigo-600" />
                                Pengaturan
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                                        Kategori
                                    </label>
                                    <select
                                        value={formData.kategori}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, kategori: e.target.value }))}
                                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                    >
                                        <option value="Umum">Umum</option>
                                        <option value="Bantuan Sosial">Bantuan Sosial</option>
                                        <option value="Kegiatan">Kegiatan</option>
                                        <option value="Pendidikan">Pendidikan</option>
                                        <option value="Kesehatan">Kesehatan</option>
                                        <option value="Keamanan">Keamanan</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                    <input
                                        type="checkbox"
                                        id="penting"
                                        checked={formData.penting}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, penting: e.target.checked }))}
                                        className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <label htmlFor="penting" className="text-sm font-medium text-slate-700 cursor-pointer">
                                        Tandai sebagai Penting
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <Save className="h-4 w-4" />
                                    )}
                                    Simpan Perubahan
                                </button>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-indigo-600" />
                                Detail Pelaksanaan
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                                        Tanggal
                                    </label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                        <input
                                            type="date"
                                            value={formData.tanggal}
                                            onChange={(e) => setFormData((prev) => ({ ...prev, tanggal: e.target.value }))}
                                            className="w-full rounded-xl border border-slate-200 pl-10 pr-3 py-2 text-sm outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                                        Waktu
                                    </label>
                                    <div className="relative">
                                        <Clock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                        <input
                                            type="text"
                                            value={formData.waktu}
                                            onChange={(e) => setFormData((prev) => ({ ...prev, waktu: e.target.value }))}
                                            placeholder="Contoh: 08:00 - Selesai"
                                            className="w-full rounded-xl border border-slate-200 pl-10 pr-3 py-2 text-sm outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                                        Lokasi
                                    </label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                        <input
                                            type="text"
                                            value={formData.lokasi}
                                            onChange={(e) => setFormData((prev) => ({ ...prev, lokasi: e.target.value }))}
                                            placeholder="Contoh: Balai Desa Tatung"
                                            className="w-full rounded-xl border border-slate-200 pl-10 pr-3 py-2 text-sm outline-none focus:border-indigo-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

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
