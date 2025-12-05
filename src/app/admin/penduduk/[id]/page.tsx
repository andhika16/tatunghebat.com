import { prisma } from '@/src/generated/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Edit2, User, MapPin, Phone, Mail, Briefcase, Calendar, BookOpen } from 'lucide-react'

interface Props {
    params: Promise<{ id: string }>
}

function formatDate(date: Date) {
    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
}

function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | null }) {
    return (
        <div className="flex items-start gap-3 py-3">
            <div className="rounded-lg bg-slate-100 p-2">
                <Icon className="h-4 w-4 text-slate-600" />
            </div>
            <div>
                <div className="text-xs text-slate-500">{label}</div>
                <div className="font-medium text-slate-900">{value || '-'}</div>
            </div>
        </div>
    )
}

export default async function PendudukDetailPage({ params }: Props) {
    const { id } = await params
    const numId = Number(id)

    if (isNaN(numId)) {
        notFound()
    }

    const penduduk = await prisma.penduduk.findUnique({
        where: { id: numId },
        include: {
            layanan: {
                orderBy: { tanggalPengajuan: 'desc' },
                take: 5,
            },
        },
    })

    if (!penduduk) {
        notFound()
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/penduduk"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{penduduk.nama}</h1>
                        <p className="font-mono text-sm text-slate-500">NIK: {penduduk.nik}</p>
                    </div>
                </div>
                <Link
                    href={`/admin/penduduk/${penduduk.id}/edit`}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Edit2 className="h-4 w-4" />
                    Edit Data
                </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Data Pribadi */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Data Pribadi</h2>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <InfoItem
                                icon={User}
                                label="Jenis Kelamin"
                                value={penduduk.jenisKelamin === 'LAKI_LAKI' ? 'Laki-laki' : 'Perempuan'}
                            />
                            <InfoItem
                                icon={Calendar}
                                label="Tempat, Tanggal Lahir"
                                value={`${penduduk.tempatLahir}, ${formatDate(penduduk.tanggalLahir)}`}
                            />
                            <InfoItem
                                icon={BookOpen}
                                label="Agama"
                                value={penduduk.agama}
                            />
                            <InfoItem
                                icon={User}
                                label="Status Perkawinan"
                                value={penduduk.statusPerkawinan}
                            />
                            <InfoItem
                                icon={Briefcase}
                                label="Pekerjaan"
                                value={penduduk.pekerjaan}
                            />
                            <InfoItem
                                icon={BookOpen}
                                label="Pendidikan"
                                value={penduduk.pendidikan}
                            />
                        </div>
                    </div>

                    {/* Alamat & Kontak */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Alamat & Kontak</h2>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <InfoItem
                                    icon={MapPin}
                                    label="Alamat Lengkap"
                                    value={`${penduduk.alamat}, RT ${penduduk.rt || '-'} / RW ${penduduk.rw || '-'}`}
                                />
                            </div>
                            <InfoItem
                                icon={Phone}
                                label="No. HP"
                                value={penduduk.noHp}
                            />
                            <InfoItem
                                icon={Mail}
                                label="Email"
                                value={penduduk.email}
                            />
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Layanan Terbaru */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Riwayat Layanan</h2>
                        {penduduk.layanan.length === 0 ? (
                            <p className="text-sm text-slate-500">Belum ada pengajuan layanan</p>
                        ) : (
                            <div className="space-y-3">
                                {penduduk.layanan.map((l) => (
                                    <Link
                                        key={l.id}
                                        href={`/admin/layanan/${l.id}`}
                                        className="block rounded-xl border border-slate-100 p-3 hover:bg-slate-50 transition-colors"
                                    >
                                        <div className="text-sm font-medium text-slate-900">
                                            {l.jenisLayanan.replace(/_/g, ' ')}
                                        </div>
                                        <div className="mt-1 flex items-center gap-2 text-xs">
                                            <span className={`rounded-full px-2 py-0.5 font-medium ${l.status === 'SELESAI'
                                                    ? 'bg-emerald-50 text-emerald-700'
                                                    : l.status === 'DITOLAK'
                                                        ? 'bg-red-50 text-red-700'
                                                        : l.status === 'DIPROSES'
                                                            ? 'bg-blue-50 text-blue-700'
                                                            : 'bg-yellow-50 text-yellow-700'
                                                }`}>
                                                {l.status}
                                            </span>
                                            <span className="text-slate-500">
                                                {formatDate(l.tanggalPengajuan)}
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Meta Info */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Info Sistem</h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-500">ID</span>
                                <span className="font-mono text-slate-700">{penduduk.id}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Tanggal Daftar</span>
                                <span className="text-slate-700">{formatDate(penduduk.tanggalDaftar)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
