'use client'

import { useState, useRef, useCallback } from 'react'
import { Upload, X, Loader2, ImageIcon } from 'lucide-react'
import Image from 'next/image'

interface ImageUploadProps {
    value: string
    onChange: (url: string) => void
    folder?: string
    className?: string
}

export default function ImageUpload({ value, onChange, folder = 'artikel', className = '' }: ImageUploadProps) {
    const [isUploading, setIsUploading] = useState(false)
    const [error, setError] = useState('')
    const [isDragging, setIsDragging] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const handleUpload = async (file: File) => {
        setError('')
        setIsUploading(true)

        try {
            const formData = new FormData()
            formData.append('file', file)
            formData.append('folder', folder)

            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || 'Gagal mengupload gambar')
            }

            onChange(data.data.url)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Gagal mengupload')
        } finally {
            setIsUploading(false)
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            handleUpload(file)
        }
    }

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }, [])

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)

        const file = e.dataTransfer.files?.[0]
        if (file && file.type.startsWith('image/')) {
            handleUpload(file)
        } else {
            setError('Hanya file gambar yang diizinkan')
        }
    }, [])

    const handleRemove = () => {
        onChange('')
        if (inputRef.current) {
            inputRef.current.value = ''
        }
    }

    return (
        <div className={className}>
            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
                id="image-upload"
            />

            {value ? (
                // Preview with remove button
                <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100 group">
                    <Image
                        src={value}
                        alt="Preview"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            disabled={isUploading}
                            className="rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                            Ganti
                        </button>
                        <button
                            type="button"
                            onClick={handleRemove}
                            disabled={isUploading}
                            className="rounded-lg bg-red-500 p-2 text-white hover:bg-red-600 transition-colors"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                    {isUploading && (
                        <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                        </div>
                    )}
                </div>
            ) : (
                // Upload area
                <div
                    onClick={() => !isUploading && inputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`
                        relative aspect-video rounded-xl border-2 border-dashed transition-all cursor-pointer
                        ${isDragging
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/50'
                        }
                        ${isUploading ? 'pointer-events-none' : ''}
                    `}
                >
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        {isUploading ? (
                            <>
                                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                                <p className="mt-2 text-sm text-indigo-600">Mengupload...</p>
                            </>
                        ) : (
                            <>
                                <div className="rounded-full bg-indigo-100 p-3">
                                    <Upload className="h-6 w-6 text-indigo-600" />
                                </div>
                                <p className="mt-3 text-sm font-medium text-slate-700">
                                    Klik atau seret gambar ke sini
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    JPG, PNG, WebP (maks. 5MB)
                                </p>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Error message */}
            {error && (
                <p className="mt-2 text-xs text-red-600">{error}</p>
            )}

            {/* URL input for manual entry */}
            <div className="mt-3">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span>atau masukkan URL gambar:</span>
                </div>
                <input
                    type="url"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="https://example.com/gambar.jpg"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100"
                />
            </div>
        </div>
    )
}
