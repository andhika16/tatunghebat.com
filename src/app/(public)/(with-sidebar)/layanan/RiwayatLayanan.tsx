'use client'

import { useEffect, useState } from 'react'
import { usePendudukStore } from '@/src/stores/pendudukStore'
import { Clock, CheckCircle2, XCircle, Loader2, Download, FileText } from 'lucide-react'
import { Layanan } from '@/src/types/api'

// Map enum to readable labels (copied from admin page, should be shared constant)
const JENIS_LAYANAN_LABELS: Record<string, string> = {
    SURAT_KETERANGAN_DOMISILI: 'Surat Keterangan Domisili',
    SURAT_KETERANGAN_TIDAK_MAMPU: 'Surat Keterangan Tidak Mampu',
    SURAT_PENGANTAR_NIKAH: 'Surat Pengantar Nikah',
    SURAT_KETERANGAN_KELAHIRAN: 'Surat Keterangan Kelahiran',
    SURAT_KETERANGAN_KEMATIAN: 'Surat Keterangan Kematian',
    SURAT_PINDAH_DOMISILI: 'Surat Pindah Domisili',
}

const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: any; label: string }> = {
    MENUNGGU: {
        bg: 'bg-yellow-50',
        text: 'text-yellow-700',
        icon: Clock,
        label: 'Menunggu',
    },
    DIPROSES: {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        icon: Loader2,
        label: 'Diproses',
    },
    SELESAI: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        icon: CheckCircle2,
        label: 'Selesai',
    },
    DITOLAK: {
        bg: 'bg-red-50',
        text: 'text-red-700',
        icon: XCircle,
        label: 'Ditolak',
    },
}

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    })
}

export default function RiwayatLayanan() {
    const { user, isAuthenticated } = usePendudukStore()
    const [riwayat, setRiwayat] = useState<any[]>([]) // Using any for now to include fileSurat if not in type
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (isAuthenticated && user?.id) {
            fetchRiwayat()
        }
    }, [isAuthenticated, user?.id])

    const fetchRiwayat = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/penduduk/${user?.id}/layanan`)
            if (res.ok) {
                const data = await res.json()
                setRiwayat(data.data)
            }
        } catch (error) {
            console.error('Gagal memuat riwayat', error)
        } finally {
            setLoading(false)
        }
    }

    if (!isAuthenticated) return null

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Riwayat Pengajuan Saya</h2>

            {loading ? (
                <div className="text-center py-8 text-slate-500">Memuat riwayat...</div>
            ) : riwayat.length === 0 ? (
                <div className="text-center py-8 rounded-2xl bg-slate-50 border border-slate-100">
                    <p className="text-slate-500">Belum ada riwayat pengajuan layanan.</p>
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {riwayat.map((item) => {
                        const status = STATUS_CONFIG[item.status] || STATUS_CONFIG.MENUNGGU
                        const StatusIcon = status.icon

                        return (
                            <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-3">
                                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
                                        <StatusIcon className={`w-3.5 h-3.5 ${item.status === 'DIPROSES' ? 'animate-spin' : ''}`} />
                                        {status.label}
                                    </div>
                                    <span className="text-xs text-slate-500">
                                        {formatDate(item.tanggalPengajuan)}
                                    </span>
                                </div>

                                <h3 className="font-semibold text-slate-900 mb-2">
                                    {JENIS_LAYANAN_LABELS[item.jenisLayanan] || item.jenisLayanan}
                                </h3>

                                {item.keterangan && (
                                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                                        {item.keterangan}
                                    </p>
                                )}

                                {item.fileSurat && (
                                    <div className="mt-4 pt-4 border-t border-slate-100">
                                        <a
                                            href={item.fileSurat}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors"
                                        >
                                            <Download className="w-4 h-4" />
                                            Unduh Dokumen
                                        </a>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
