'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { artikelApi } from '@/src/lib/api';
import { Artikel } from '@/src/types/api';
import { ApiError } from "@/src/lib/api-client";
export default function ArtikelDetailPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    const [artikel, setArtikel] = useState<Artikel | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (slug) {
            fetchArtikel();
        }
    }, [slug]);

    const fetchArtikel = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await artikelApi.getBySlug(slug);

            // Check if article is published
            if (!data.diterbitkan) {
                setError('Artikel tidak tersedia atau belum dipublikasikan.');
                return;
            }

            setArtikel(data);
        } catch (err) {
            let errorMessage = 'tidak bisa memuat artikel';
            if (err instanceof ApiError) {
                errorMessage = err.message;
            } else if (err instanceof Error) {
                errorMessage = err.message;
            }
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
                    <p className="mt-4 text-gray-600 text-lg">Memuat artikel...</p>
                </div>
            </div>
        );
    }

    if (error || !artikel) {
        return (
            <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
                    <div className="text-red-500 text-5xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Artikel Tidak Ditemukan</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <Link
                        href="/artikel"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                    >
                        Kembali ke Daftar Artikel
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white shadow-lg sticky top-0 z-50 backdrop-blur-lg bg-opacity-90">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => router.back()}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <div className="flex-1">
                            <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Detail Artikel
                            </h1>
                        </div>
                        <Link
                            href="/artikel"
                            className="px-6 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                        >
                            Lihat Semua Artikel
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12">
                <article className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
                    {/* Article Header Image */}
                    {artikel.gambar && (
                        <div className="relative h-96 bg-linear-to-br from-blue-400 to-purple-500">
                            <img
                                src={artikel.gambar}
                                alt={artikel.judul}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
                        </div>
                    )}

                    {/* Article Content */}
                    <div className="p-8 md:p-12">
                        {/* Article Title */}
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            {artikel.judul}
                        </h1>

                        {/* Article Meta */}
                        <div className="flex flex-wrap items-center gap-6 pb-6 mb-8 border-b-2 border-gray-200">
                            <div className="flex items-center gap-2">
                                <div className="bg-blue-100 p-2 rounded-full">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Penulis</p>
                                    <p className="text-sm font-semibold text-gray-800">{artikel.penulis}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="bg-purple-100 p-2 rounded-full">
                                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Tanggal Publikasi</p>
                                    <p className="text-sm font-semibold text-gray-800">{formatDate(artikel.tanggalBuat)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="bg-green-100 px-3 py-1 rounded-full">
                                    <span className="text-xs font-semibold text-green-700">✓ Dipublikasikan</span>
                                </div>
                            </div>
                        </div>

                        {/* Article Body */}
                        <div className="prose prose-lg max-w-none">
                            <div
                                className="text-gray-700 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: artikel.isi }}
                            />
                        </div>

                        {/* Article Footer */}
                        <div className="mt-12 pt-8 border-t-2 border-gray-200">
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="bg-gray-100 p-3 rounded-lg">
                                        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">ID Artikel</p>
                                        <p className="font-semibold text-gray-800">#{artikel.id}</p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => router.back()}
                                        className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
                                    >
                                        ← Kembali
                                    </button>
                                    <Link
                                        href="/artikel"
                                        className="px-6 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                                    >
                                        Lihat Artikel Lain
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>

                {/* Debug Section - Only for Development */}
                {process.env.NODE_ENV === 'development' && (
                    <div className="max-w-4xl mx-auto mt-8 bg-gray-100 rounded-lg p-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-3">🔍 Debug Info (Development Only)</h3>
                        <div className="bg-white rounded p-4 overflow-auto">
                            <pre className="text-xs text-gray-700">
                                {JSON.stringify(artikel, null, 2)}
                            </pre>
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white mt-20">
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center">
                        <p className="text-gray-400">
                            © {new Date().getFullYear()} Sistem Informasi Desa. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

