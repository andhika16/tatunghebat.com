import { PengumumanService } from "@/src/modules/pengumuman/pengumuman.service"
import PengumumanTable from './PengumumanTable'

export default async function AdminPengumumanPage() {
    const data = await PengumumanService.getAll()

    const mapped = data.map((p: any) => ({
        id: p.id,
        judul: p.judul,
        kategori: p.kategori ?? 'Umum',
        tanggal: p.tanggal ? p.tanggal.toISOString() : null,
        lokasi: p.lokasi ?? '-',
        penting: p.penting,
        penulis: p.penulis ?? p.admin?.nama_user ?? 'Admin',
        tanggalBuat: p.tanggalBuat.toISOString(),
    }))

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Kelola Pengumuman</h1>
                <p className="text-sm text-slate-500">
                    Buat, edit, dan kelola pengumuman resmi desa
                </p>
            </div>

            <PengumumanTable initialData={mapped} />
        </div>
    )
}
