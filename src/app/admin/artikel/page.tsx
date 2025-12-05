import { prisma } from "@/src/generated/prisma"
import ArtikelTable from './ArtikelTable'

export default async function AdminArtikelPage() {
    const data = await prisma.artikel.findMany({
        orderBy: { tanggalBuat: 'desc' },
        include: {
            admin: {
                select: {
                    nama_user: true,
                },
            },
        },
    })

    const mapped = data.map((a) => ({
        id: a.id,
        judul: a.judul,
        slug: a.slug,
        gambar: a.gambar,
        penulis: a.penulis ?? a.admin?.nama_user ?? 'Admin',
        tanggalBuat: a.tanggalBuat.toISOString(),
        diterbitkan: a.diterbitkan,
    }))

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Kelola Artikel</h1>
                <p className="text-sm text-slate-500">
                    Buat, edit, dan kelola artikel berita desa
                </p>
            </div>

            <ArtikelTable initialData={mapped} />
        </div>
    )
}
