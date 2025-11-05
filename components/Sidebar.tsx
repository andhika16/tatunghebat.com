// components/ArsipArtikel.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Article {
    id: number;
    title: string;
    date: string;
    image: string;
    category: 'terkini' | 'populer' | 'acak';
}

// Dummy data
const articlesData: Article[] = [
    {
        id: 1,
        title: 'PROGRAM PTSL TAHUN 2025',
        date: '01 Oktober 2025',
        image: '/images/ptsl.jpg',
        category: 'terkini'
    },
    {
        id: 2,
        title: 'MEMPERINGATI HARI KESAKTIAN PANCASILA TAHUN 2025',
        date: '01 Oktober 2025',
        image: '/images/pancasila.jpg',
        category: 'terkini'
    },
    {
        id: 3,
        title: 'MEMPERINGATI MAULID NABI MUHAMMAD SAW 1447 H / 2025 M',
        date: '05 September 2025',
        image: '/images/maulid.jpg',
        category: 'populer'
    },
    {
        id: 4,
        title: 'UPACARA BENDERA HUT KEMERDEKAAN RI KE-80',
        date: '17 Agustus 2025',
        image: '/images/hut-ri.jpg',
        category: 'populer'
    },
    {
        id: 5,
        title: 'RAPAT KOORDINASI DESA TAHUN 2025',
        date: '15 Juli 2025',
        image: '/images/rakor.jpg',
        category: 'acak'
    },
    {
        id: 6,
        title: 'PELATIHAN PERANGKAT DESA',
        date: '10 Juni 2025',
        image: '/images/pelatihan.jpg',
        category: 'acak'
    }
];





const Sidebar = () => {

    const [activeTab, setActiveTab] = useState<'terkini' | 'populer' | 'acak'>('terkini');

    const filteredArticles = articlesData.filter(
        article => article.category === activeTab
    );

    return (
        <aside className="space-y-4">
            {/* Artikel desa */}
            <div className="w-full max-w-sm bg-white rounded-lg shadow-md overflow-hidden">
                {/* Header */}
                <div className="bg-teal-700 text-white px-4 py-3 flex items-center gap-2">
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                        />
                    </svg>
                    <h2 className="text-lg font-semibold">Arsip Artikel</h2>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('terkini')}
                        className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'terkini'
                            ? 'text-teal-700 border-b-2 border-teal-700 bg-teal-50'
                            : 'text-gray-600 hover:text-teal-600 hover:bg-gray-50'
                            }`}
                    >
                        Terkini
                    </button>
                    <button
                        onClick={() => setActiveTab('populer')}
                        className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'populer'
                            ? 'text-teal-700 border-b-2 border-teal-700 bg-teal-50'
                            : 'text-gray-600 hover:text-teal-600 hover:bg-gray-50'
                            }`}
                    >
                        Populer
                    </button>
                    <button
                        onClick={() => setActiveTab('acak')}
                        className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'acak'
                            ? 'text-teal-700 border-b-2 border-teal-700 bg-teal-50'
                            : 'text-gray-600 hover:text-teal-600 hover:bg-gray-50'
                            }`}
                    >
                        Acak
                    </button>
                </div>

                {/* Articles List */}
                <div className="max-h-96 overflow-y-auto">
                    {filteredArticles.map((article) => (
                        <div
                            key={article.id}
                            className="flex items-start gap-3 p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            {/* Thumbnail */}
                            <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden bg-gray-200">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover"
                                    sizes="64px"
                                    onError={(e) => {
                                        // Fallback jika gambar tidak ditemukan
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-1 leading-snug">
                                    {article.title}
                                </h3>
                                <p className="text-xs text-gray-500">{article.date}</p>
                            </div>

                            {/* Arrow */}
                            <svg
                                className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </div>
                    ))}
                </div>

                {/* Scroll Indicator */}
                <div className="flex justify-center py-2 bg-gray-50">
                    <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </div>
            </div>
            {/* Layanan Mandiri */}
            <div className="bg-white p-4 rounded-lg shadow-md">

                <p className="text-sm mb-2">Masukkan NIK & PIN untuk mengakses layanan.</p>
                <input
                    type="text"
                    placeholder="NIK / No. KTP"
                    className="w-full border rounded-lg px-3 py-2 mb-2 text-sm"
                />
                <input
                    type="password"
                    placeholder="Kode PIN"
                    className="w-full border rounded-lg px-3 py-2 mb-3 text-sm"
                />
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2">
                    Masuk
                </button>
            </div>

            {/* Jam Kerja */}
            <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-md font-semibold mb-3 border-b pb-1">Jam Kerja</h3>
                <table className="w-full text-sm">
                    <tbody>
                        {[
                            ["Senin", "07:30", "15:45"],
                            ["Selasa", "07:30", "15:45"],
                            ["Rabu", "07:30", "15:45"],
                            ["Kamis", "07:30", "15:45"],
                            ["Jumat", "07:30", "11:30"],
                            ["Sabtu", "Libur", "-"],
                            ["Minggu", "Libur", "-"],
                        ].map(([hari, mulai, selesai], i) => (
                            <tr key={i} className="border-b last:border-none">
                                <td className="py-1 font-medium">{hari}</td>
                                <td className="text-right text-gray-600">
                                    {mulai} - {selesai}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Statistik Pengunjung */}
            {/* <div className="bg-white p-4 rounded-lg shadow-md">
                <h3 className="text-md font-semibold mb-3 border-b pb-1">
                    Statistik Pengunjung
                </h3>
                <ul className="text-sm space-y-1">
                    <li>Hari ini: <strong>662</strong></li>
                    <li>Kemarin: <strong>803</strong></li>
                    <li>Total: <strong>128.234</strong></li>
                    <li>Sistem Operasi: Windows 10</li>
                    <li>IP Address: 27.213.9.132</li>
                </ul>
            </div> */}
        </aside>
    );
};

export default Sidebar;
