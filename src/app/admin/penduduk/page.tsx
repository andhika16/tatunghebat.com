import { prisma } from '@/src/generated/prisma'
import PendudukTable from './PendudukTable'

export default async function AdminPendudukPage() {
    const data = await prisma.penduduk.findMany({
        orderBy: { nama: 'asc' },
    })

    const mapped = data.map((p) => ({
        id: p.id,
        nik: p.nik,
        nama: p.nama,
        tempatLahir: p.tempatLahir,
        tanggalLahir: p.tanggalLahir.toISOString(),
        alamat: p.alamat,
        rt: p.rt ?? '',
        rw: p.rw ?? '',
        jenisKelamin: p.jenisKelamin,
        agama: p.agama ?? '',
        pekerjaan: p.pekerjaan ?? '',
        noHp: p.noHp ?? '',
        password: p.password ?? '',
    }))

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Data Penduduk</h1>
                <p className="text-sm text-slate-500">
                    Kelola data penduduk desa untuk kebutuhan administrasi
                </p>
            </div>

            <PendudukTable initialData={mapped} />
        </div>
    )
}
