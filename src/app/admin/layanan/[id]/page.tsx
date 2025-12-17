import { prisma } from '@/src/generated/prisma'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, User, FileText, Clock, CheckCircle2, XCircle, Loader2, Download } from 'lucide-react'
import DeleteLayananButton from './DeleteLayananButton'
import UploadSuratButton from './UploadSuratButton'

// Map enum to readable labels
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

function formatDate(date: Date) {
    return new Date(date).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    })
}

export default async function LayananDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id: idString } = await params
    const id = parseInt(idString)
    if (isNaN(id)) notFound()

    const layanan = await prisma.layanan.findUnique({
        where: { id },
        include: {
            penduduk: true,
            admin: true,
        },
    })

    if (!layanan) notFound()

    const statusConfig = STATUS_CONFIG[layanan.status]
    const StatusIcon = statusConfig.icon

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link
                    href="/admin/layanan"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                >
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-slate-900">Detail Layanan</h1>
                    <p className="text-sm text-slate-500">
                        #{layanan.id} • {JENIS_LAYANAN_LABELS[layanan.jenisLayanan] ?? layanan.jenisLayanan}
                    </p>
                </div>
                <DeleteLayananButton id={layanan.id} />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Content */}
                <div className="space-y-6 lg:col-span-2">
                    {/* Status Card */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Status Pengajuan</h2>
                        <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${statusConfig.bg} ${statusConfig.text}`}>
                            <StatusIcon className={`h-4 w-4 ${layanan.status === 'DIPROSES' ? 'animate-spin' : ''}`} />
                            {statusConfig.label}
                        </div>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <div>
                                <div className="text-xs text-slate-500">Tanggal Pengajuan</div>
                                <div className="mt-1 font-medium text-slate-900">
                                    {formatDate(layanan.tanggalPengajuan)}
                                </div>
                            </div>
                            {layanan.tanggalProses && (
                                <div>
                                    <div className="text-xs text-slate-500">Tanggal Diproses</div>
                                    <div className="mt-1 font-medium text-slate-900">
                                        {formatDate(layanan.tanggalProses)}
                                    </div>
                                </div>
                            )}
                            {layanan.tanggalSelesai && (
                                <div>
                                    <div className="text-xs text-slate-500">Tanggal Selesai</div>
                                    <div className="mt-1 font-medium text-slate-900">
                                        {formatDate(layanan.tanggalSelesai)}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Keterangan */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Keterangan / Keperluan</h2>
                        <div className="rounded-xl bg-slate-50 p-4 text-slate-700">
                            {layanan.keterangan || 'Tidak ada keterangan tambahan'}
                        </div>
                    </div>

                    {/* Lampiran */}
                    {layanan.fileLampiran && (
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold text-slate-900">Dokumen Lampiran</h2>
                            <a
                                href={layanan.fileLampiran}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:bg-slate-50 transition-colors"
                            >
                                <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                                    <FileText className="h-6 w-6" />
                                </div>
                                <div className="flex-1">
                                    <div className="font-medium text-slate-900">Lampiran Pengajuan</div>
                                    <div className="text-xs text-slate-500">Klik untuk melihat dokumen</div>
                                </div>
                                <Download className="h-5 w-5 text-slate-400" />
                            </a>
                        </div>
                    )}

                    {/* Upload Surat Balasan */}
                    <UploadSuratButton id={layanan.id} existingFile={layanan.fileSurat} />
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    {/* Data Pemohon */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-4 flex items-center gap-2">
                            <User className="h-5 w-5 text-slate-400" />
                            <h2 className="text-lg font-semibold text-slate-900">Data Pemohon</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="text-xs text-slate-500">Nama Lengkap</div>
                                <div className="font-medium text-slate-900">{layanan.penduduk.nama}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-500">NIK</div>
                                <div className="font-mono font-medium text-slate-900">{layanan.penduduk.nik}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-500">Nomor HP</div>
                                <div className="font-medium text-slate-900">{layanan.penduduk.noHp || '-'}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-500">Alamat</div>
                                <div className="font-medium text-slate-900">{layanan.penduduk.alamat}</div>
                                <div className="text-xs text-slate-500">
                                    RT {layanan.penduduk.rt || '-'} / RW {layanan.penduduk.rw || '-'}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-slate-100">
                            <Link
                                href={`/admin/penduduk/${layanan.penduduk.id}`}
                                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                Lihat Profil Lengkap
                            </Link>
                        </div>
                    </div>

                    {/* Admin Info */}
                    {layanan.admin && (
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-4 text-lg font-semibold text-slate-900">Diproses Oleh</h2>
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                    {layanan.admin.nama_user.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <div className="font-medium text-slate-900">{layanan.admin.nama_user}</div>
                                    <div className="text-xs text-slate-500">{layanan.admin.role}</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
