'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, Loader2, FileText } from 'lucide-react'

export default function UploadSuratButton({ id, existingFile }: { id: number, existingFile?: string | null }) {
    const router = useRouter()
    const [isUploading, setIsUploading] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsUploading(true)
        const formData = new FormData()
        formData.append('fileSurat', file)

        try {
            const res = await fetch(`/api/layanan/${id}/upload`, {
                method: 'POST',
                body: formData,
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.error || 'Gagal mengunggah file')
            }

            alert('File berhasil diunggah')
            router.refresh()
        } catch (error) {
            alert(error instanceof Error ? error.message : 'Gagal mengunggah file')
        } finally {
            setIsUploading(false)
            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        }
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Dokumen Balasan</h2>

            {existingFile ? (
                <div className="mb-4">
                    <a
                        href={existingFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:bg-slate-50 transition-colors"
                    >
                        <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                            <FileText className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                            <div className="font-medium text-slate-900">Surat Resmi</div>
                            <div className="text-xs text-slate-500">Klik untuk melihat dokumen</div>
                        </div>
                    </a>
                </div>
            ) : (
                <div className="mb-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-500 text-center">
                    Belum ada dokumen yang diunggah
                </div>
            )}

            <div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx"
                />
                <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                    {isUploading ? (
                        <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Mengunggah...
                        </>
                    ) : (
                        <>
                            <Upload className="h-4 w-4" />
                            {existingFile ? 'Ganti Dokumen' : 'Unggah Dokumen'}
                        </>
                    )}
                </button>
                <p className="mt-2 text-center text-xs text-slate-500">
                    Format: PDF, DOC, DOCX (Max 10MB)
                </p>
            </div>
        </div>
    )
}
