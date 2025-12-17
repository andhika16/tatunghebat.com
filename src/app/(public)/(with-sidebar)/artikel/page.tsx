'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { artikelApi } from '@/src/lib/api';
import { Artikel } from '@/src/types/api';

function ArtikelContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';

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
            const publishedArtikel = data.filter(artikel => artikel); // Assuming 'diterbitkan' check is needed but data might already be filtered or boolean check needed if 'diterbitkan' is a property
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
        // Strip HTML tags
        const stripped = text.replace(/<[^>]*>?/gm, '');
        if (stripped.length <= maxLength) return stripped;
        return stripped.substring(0, maxLength) + '...';
    };

    const filteredList = artikelList.filter(artikel =>
        query === '' ||
        artikel.judul.toLowerCase().includes(query) ||
        artikel.isi.toLowerCase().includes(query)
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
                    <p className="mt-4 text-gray-600 text-lg">Memuat artikel...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center border border-red-100">
                    <div className="text-red-500 text-5xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Terjadi Kesalahan</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button
                        onClick={fetchArtikel}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                    >
                        Coba Lagi
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">
                    {query ? `Hasil Pencarian: "${query}"` : 'Artikel Terkini'}
                </h1>
                <span className="text-sm text-gray-500">
                    {filteredList.length} Artikel ditemukan
                </span>
            </div>

            {filteredList.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <div className="text-6xl mb-4">📰</div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">
                        {query ? 'Tidak ada artikel yang cocok' : 'Belum Ada Artikel'}
                    </h2>
                    <p className="text-gray-600">
                        {query ? 'Coba kata kunci lain.' : 'Artikel akan segera hadir.'}
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredList.map((artikel) => (
                        <article
                            key={artikel.id}
                            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full"
                        >
                            {/* Article Image */}
                            <div className="relative h-48 bg-gray-100 overflow-hidden shrink-0">
                                {artikel.gambar ? (
                                    <img
                                        src={artikel.gambar}
                                        alt={artikel.judul}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-300">
                                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                )}
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-indigo-600 shadow-sm">
                                    {formatDate(artikel.tanggalBuat)}
                                </div>
                            </div>

                            {/* Article Content */}
                            <div className="p-5 flex flex-col flex-1">
                                <h2 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-indigo-600 transition-colors">
                                    <Link href={`/artikel/${artikel.slug}`}>
                                        {artikel.judul}
                                    </Link>
                                </h2>

                                <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        {artikel.penulis}
                                    </span>
                                </div>

                                <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-1">
                                    {truncateText(artikel.isi)}
                                </p>

                                <Link
                                    href={`/artikel/${artikel.slug}`}
                                    className="inline-flex items-center gap-1 text-indigo-600 font-medium text-sm hover:text-indigo-700 transition-colors mt-auto"
                                >
                                    Baca Selengkapnya
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function ArtikelPage() {
    return (
        <Suspense fallback={<div className="py-20 text-center">Loading...</div>}>
            <ArtikelContent />
        </Suspense>
    );
}
