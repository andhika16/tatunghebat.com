import { prisma } from '@/src/generated/prisma'
import { notFound } from 'next/navigation'
import EditPendudukForm from './EditPendudukForm'

interface Props {
    params: Promise<{ id: string }>
}

export default async function EditPendudukPage({ params }: Props) {
    const { id } = await params
    const numId = Number(id)

    if (isNaN(numId)) {
        notFound()
    }

    const penduduk = await prisma.penduduk.findUnique({
        where: { id: numId },
    })

    if (!penduduk) {
        notFound()
    }

    const initialData = {
        id: penduduk.id,
        nik: penduduk.nik,
        nama: penduduk.nama,
        tempatLahir: penduduk.tempatLahir,
        tanggalLahir: penduduk.tanggalLahir.toISOString().split('T')[0],
        jenisKelamin: penduduk.jenisKelamin,
        alamat: penduduk.alamat,
        rt: penduduk.rt ?? '',
        rw: penduduk.rw ?? '',
        agama: penduduk.agama ?? '',
        statusPerkawinan: penduduk.statusPerkawinan ?? '',
        pekerjaan: penduduk.pekerjaan ?? '',
        pendidikan: penduduk.pendidikan ?? '',
        noHp: penduduk.noHp ?? '',
        email: penduduk.email ?? '',
    }

    return <EditPendudukForm initialData={initialData} />
}
