'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { usePendudukStore } from '@/src/stores/pendudukStore';
import { useToastStore } from '@/src/stores/toastStore';
import { apiClient } from '@/src/lib/api-client';
import {
    FileText,
    Upload,
    Loader2,
    CheckCircle,
    AlertCircle,
    ArrowLeft
} from 'lucide-react';
import Link from 'next/link';

// Service types matching Prisma enum and previous page
const SERVICE_TYPES = [
    { id: 'SURAT_KETERANGAN_DOMISILI', label: 'Surat Keterangan Domisili' },
    { id: 'SURAT_KETERANGAN_TIDAK_MAMPU', label: 'Surat Keterangan Tidak Mampu' },
    { id: 'SURAT_PENGANTAR_NIKAH', label: 'Surat Pengantar Nikah' },
    { id: 'SURAT_KETERANGAN_KELAHIRAN', label: 'Surat Keterangan Kelahiran' },
    { id: 'SURAT_KETERANGAN_KEMATIAN', label: 'Surat Keterangan Kematian' },
    { id: 'SURAT_PINDAH_DOMISILI', label: 'Surat Pindah Domisili' },
];

function AjukanForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, isAuthenticated, isLoading: isAuthLoading } = usePendudukStore();
    const { success, error: showError } = useToastStore();

    const [jenisLayanan, setJenisLayanan] = useState(searchParams.get('jenis') || '');
    const [keterangan, setKeterangan] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Redirect if not authenticated
    useEffect(() => {
        if (!isAuthLoading && !isAuthenticated) {
            router.push('/login?redirect=/layanan/ajukan');
        }
    }, [isAuthLoading, isAuthenticated, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!jenisLayanan) {
            showError('Pilih jenis layanan terlebih dahulu');
            return;
        }

        if (!user?.id) {
            showError('Sesi anda telah berakhir, silakan login kembali');
            router.push('/login');
            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append('jenisLayanan', jenisLayanan);
            formData.append('pendudukId', user.id.toString());
            if (keterangan) formData.append('keterangan', keterangan);
            if (file) formData.append('fileLampiran', file);

            // Using fetch directly because apiClient might not support FormData automatically depending on implementation
            // or we can try to use apiClient if it supports it. 
            // Let's assume standard fetch for FormData to be safe with boundaries.
            const hasLocalStorage = typeof window !== 'undefined' && typeof localStorage !== 'undefined';
            const token = hasLocalStorage ? localStorage.getItem('desa_digital_penduduk_token') : null;

            const response = await fetch('/api/layanan', {
                method: 'POST',
                headers: {
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                },
                body: formData,
            });

            // Check response status before parsing
            if (!response.ok) {
                let errorMessage = 'Gagal mengajukan layanan';
                try {
                    const errorData = await response.json();
                    errorMessage = errorData.message || errorData.error || errorMessage;
                } catch {
                    // If response is not JSON, get text
                    try {
                        const text = await response.text();
                        errorMessage = text.substring(0, 100) || errorMessage;
                    } catch {
                        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
                    }
                }
                throw new Error(errorMessage);
            }

            let data;
            try {
                data = await response.json();
            } catch (jsonError: any) {
                throw new Error(`Invalid response format: ${jsonError.message}`);
            }

            success('Pengajuan layanan berhasil dikirim!');
            router.push('/layanan/riwayat'); // We might need to create this page later
        } catch (err: any) {
            console.error('Submission error:', err);
            showError(err.message || 'Terjadi kesalahan saat mengirim pengajuan');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isAuthLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return null; // Will redirect in useEffect
    }

    return (
        <div className="bg-white  shadow-sm border border-slate-200 p-3 md:p-4">
            <div className="mb-4">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Formulir Pengajuan</h2>
                <p className="text-slate-600">
                    Lengkapi data di bawah ini untuk mengajukan surat keterangan atau layanan administrasi.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Jenis Layanan */}
                <div>
                    <label htmlFor="jenis" className="block text-base font-medium text-slate-700 mb-2">
                        Jenis Layanan <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <select
                            id="jenis"
                            value={jenisLayanan}
                            onChange={(e) => setJenisLayanan(e.target.value)}
                            className="block w-full pl-4 pr-10 py-3 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 sm:text-base  transition-all bg-slate-50 focus:bg-white"
                            required
                        >
                            <option value="" disabled>Pilih jenis layanan...</option>
                            {SERVICE_TYPES.map((type) => (
                                <option key={type.id} value={type.id}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Keterangan */}
                <div>
                    <label htmlFor="keterangan" className="block text-base font-medium text-slate-700 mb-2">
                        Keterangan Tambahan
                    </label>
                    <textarea
                        id="keterangan"
                        rows={4}
                        value={keterangan}
                        onChange={(e) => setKeterangan(e.target.value)}
                        className="block w-full p-2 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 sm:text-base  transition-all bg-slate-50 focus:bg-white"
                        placeholder="Jelaskan keperluan anda secara detail (opsional)..."
                    />
                </div>

                {/* File Upload */}
                <div>
                    <label className="block text-base font-medium text-slate-700 mb-2">
                        Dokumen Pendukung (Opsional)
                    </label>
                    <div className="mt-1 flex justify-center px-3 pt-5 pb-6 border-2 border-slate-300 border-dashed  hover:border-indigo-400 transition-colors bg-slate-50 hover:bg-slate-100">
                        <div className="space-y-1 text-center">
                            {file ? (
                                <div className="flex flex-col items-center">
                                    <CheckCircle className="mx-auto h-8 w-8 text-green-500" />
                                    <p className="mt-2 text-base text-slate-900 font-medium">
                                        {file.name}
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        {(file.size / 1024 / 1024).toFixed(2)} MB
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setFile(null)}
                                        className="mt-4 text-sm font-medium text-red-600 hover:text-red-500"
                                    >
                                        Hapus file
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <Upload className="mx-auto h-8 w-8 text-slate-400" />
                                    <div className="flex text-base text-slate-600 justify-center">
                                        <label
                                            htmlFor="file-upload"
                                            className="relative cursor-pointer bg-white  font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                                        >
                                            <span>Upload file</span>
                                            <input
                                                id="file-upload"
                                                name="file-upload"
                                                type="file"
                                                className="sr-only"
                                                onChange={(e) => {
                                                    if (e.target.files?.[0]) {
                                                        setFile(e.target.files[0]);
                                                    }
                                                }}
                                                accept=".pdf,.jpg,.jpeg,.png"
                                            />
                                        </label>
                                        <p className="pl-1">atau drag and drop</p>
                                    </div>
                                    <p className="text-sm text-slate-500">
                                        PDF, PNG, JPG up to 5MB
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-100  p-2 flex gap-3">
                    <AlertCircle className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-base text-blue-700">
                        <p className="font-medium mb-1">Informasi Penting</p>
                        <ul className="list-disc list-inside space-y-1 opacity-90">
                            <li>Pastikan data yang anda masukkan sudah benar.</li>
                            <li>Proses verifikasi biasanya memakan waktu 1-3 hari kerja.</li>
                            <li>Anda akan mendapatkan notifikasi status pengajuan melalui dashboard.</li>
                        </ul>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex justify-center py-2 px-2 border border-transparent  shadow-sm text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all transform active:scale-[0.99]"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="animate-spin -ml-1 mr-2 h-3.5 w-3.5" />
                                Mengirim Pengajuan...
                            </>
                        ) : (
                            'Kirim Pengajuan'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default function AjukanPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-6">
            <div className="max-w-3xl mx-auto px-2 sm:px-3 lg:px-4">
                {/* Breadcrumb / Back Link */}
                <div className="mb-4">
                    <Link
                        href="/layanan"
                        className="inline-flex items-center text-base font-medium text-slate-500 hover:text-indigo-600 transition-colors"
                    >
                        <ArrowLeft className="w-3 h-3 mr-2" />
                        Kembali ke Daftar Layanan
                    </Link>
                </div>

                <div className="text-center mb-5">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                        Pengajuan Layanan Mandiri
                    </h1>
                    <p className="mt-3 text-lg text-slate-600">
                        Silakan isi formulir berikut untuk mengajukan layanan surat.
                    </p>
                </div>

                <Suspense fallback={
                    <div className="bg-white  shadow-sm p-4 flex justify-center">
                        <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
                    </div>
                }>
                    <AjukanForm />
                </Suspense>
            </div>
        </div>
    );
}



