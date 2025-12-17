'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2, Loader2 } from 'lucide-react'

export default function DeleteLayananButton({ id }: { id: number }) {
    const router = useRouter()
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        if (!confirm('Apakah Anda yakin ingin menghapus layanan ini? Data yang dihapus tidak dapat dikembalikan.')) {
            return
        }

        setIsDeleting(true)
        try {
            const res = await fetch(`/api/layanan/${id}`, {
                method: 'DELETE',
            })

            if (!res.ok) throw new Error('Gagal menghapus layanan')

            router.push('/admin/layanan')
            router.refresh()
        } catch (error) {
            alert('Gagal menghapus layanan')
            setIsDeleting(false)
        }
    }

    return (
        <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
            title="Hapus Layanan"
        >
            {isDeleting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
                <Trash2 className="h-5 w-5" />
            )}
        </button>
    )
}
