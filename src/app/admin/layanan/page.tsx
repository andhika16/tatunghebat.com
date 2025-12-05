import { prisma } from '@/src/generated/prisma'
import LayananTable from './LayananTable'

// Map enum to readable labels
const JENIS_LAYANAN_LABELS: Record<string, string> = {
    SURAT_KETERANGAN_DOMISILI: 'Surat Keterangan Domisili',
    SURAT_KETERANGAN_TIDAK_MAMPU: 'Surat Keterangan Tidak Mampu',
    SURAT_PENGANTAR_NIKAH: 'Surat Pengantar Nikah',
    SURAT_KETERANGAN_KELAHIRAN: 'Surat Keterangan Kelahiran',
    SURAT_KETERANGAN_KEMATIAN: 'Surat Keterangan Kematian',
    SURAT_PINDAH_DOMISILI: 'Surat Pindah Domisili',
}

export default async function AdminLayananPage() {
    const data = await prisma.layanan.findMany({
        orderBy: { tanggalPengajuan: 'desc' },
        include: {
            penduduk: {
                select: {
                    nama: true,
                    nik: true,
                },
            },
        },
    })

    const mapped = data.map((item) => ({
        id: item.id,
        jenisLayanan: JENIS_LAYANAN_LABELS[item.jenisLayanan] ?? item.jenisLayanan,
        pemohon: item.penduduk.nama,
        nik: item.penduduk.nik,
        keterangan: item.keterangan,
        tanggalPengajuan: item.tanggalPengajuan.toISOString(),
        status: item.status,
    }))

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Layanan Surat</h1>
                <p className="text-sm text-slate-500">
                    Kelola pengajuan layanan administrasi surat warga
                </p>
            </div>

            <LayananTable initialData={mapped} />
        </div>
    )
}
