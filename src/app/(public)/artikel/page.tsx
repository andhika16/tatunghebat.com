'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { artikelApi } from '@/src/lib/api';
import { Artikel } from '@/src/types/api';

export default function ArtikelPage() {
    const [artikelList, setArtikelList] = useState<Artikel[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchArtikel();
    }, []);

    const fetchArtikel = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await artikelApi.getAll();

            // Filter only published articles for public view
            const publishedArtikel = data.filter(artikel => artikel.diterbitkan);
            setArtikelList(publishedArtikel);
        } catch (err) {
            console.error('Error fetching artikel:', err);
            setError('Gagal memuat artikel. Silakan coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const truncateText = (text: string, maxLength: number = 200) => {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
                    <p className="mt-4 text-gray-600 text-lg">Memuat artikel...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
                    <div className="text-red-500 text-5xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Terjadi Kesalahan</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button
                        onClick={fetchArtikel}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                    >
                        Coba Lagi
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12">
                {artikelList.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">📰</div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Belum Ada Artikel</h2>
                        <p className="text-gray-600">Artikel akan segera hadir. Silakan kembali lagi nanti.</p>
                    </div>
                ) : (
                    <>
                        {/* Statistics */}
                        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-l-4 border-blue-600">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-100 p-3 rounded-lg">
                                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm">Total Artikel Terpublikasi</p>
                                    <p className="text-3xl font-bold text-gray-800">{artikelList.length}</p>
                                </div>
                            </div>
                        </div>

                        {/* Articles Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {artikelList.map((artikel) => (
                                <article
                                    key={artikel.id}
                                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2"
                                >
                                    {/* Article Image */}
                                    <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden">
                                        {artikel.gambar ? (
                                            <img
                                                src={artikel.gambar}
                                                alt={artikel.judul}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center h-full">
                                                <svg className="w-20 h-20 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                        )}
                                        <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full text-xs font-semibold text-blue-600">
                                            {formatDate(artikel.tanggalPublikasi)}
                                        </div>
                                    </div>

                                    {/* Article Content */}
                                    <div className="p-6">
                                        <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                            {artikel.judul}
                                        </h2>

                                        <div className="flex items-center gap-2 mb-3">
                                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            <p className="text-sm text-gray-600">
                                                {artikel.penulis}
                                            </p>
                                        </div>

                                        <p className="text-gray-600 mb-4 line-clamp-3">
                                            {truncateText(artikel.isi)}
                                        </p>

                                        <Link
                                            href={`/artikel/${artikel.slug}`}
                                            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
                                        >
                                            Baca Selengkapnya
                                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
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
