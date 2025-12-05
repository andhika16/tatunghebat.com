import { prisma } from "@/src/generated/prisma"
import { notFound } from "next/navigation"
import EditArtikelForm from "./EditArtikelForm"

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function EditArtikelPage({ params }: PageProps) {
    const { id } = await params
    const artikelId = parseInt(id)

    if (isNaN(artikelId)) {
        notFound()
    }

    const artikel = await prisma.artikel.findUnique({
        where: { id: artikelId },
    })

    if (!artikel) {
        notFound()
    }

    return (
        <EditArtikelForm
            initialData={{
                id: artikel.id,
                judul: artikel.judul,
                slug: artikel.slug,
                isi: artikel.isi,
                gambar: artikel.gambar ?? '',
                penulis: artikel.penulis ?? '',
                diterbitkan: artikel.diterbitkan,
            }}
        />
    )
}
