'use client';

import {
    MapPin,
    FileText,
    Heart,
    Baby,
    Scroll,
    Truck,
    ArrowRight,
    Search
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import RiwayatLayanan from './RiwayatLayanan';

// Define service types based on Prisma schema
const services = [
    {
        id: 'SURAT_KETERANGAN_DOMISILI',
        title: 'Surat Keterangan Domisili',
        description: 'Dokumen resmi yang menerangkan status tempat tinggal seseorang di wilayah desa.',
        icon: MapPin,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        border: 'border-blue-100',
        hover: 'hover:border-blue-200'
    },
    {
        id: 'SURAT_KETERANGAN_TIDAK_MAMPU',
        title: 'Surat Keterangan Tidak Mampu',
        description: 'Surat keterangan untuk keperluan pengajuan bantuan, beasiswa, atau keringanan biaya.',
        icon: FileText,
        color: 'text-orange-600',
        bg: 'bg-orange-50',
        border: 'border-orange-100',
        hover: 'hover:border-orange-200'
    },
    {
        id: 'SURAT_PENGANTAR_NIKAH',
        title: 'Surat Pengantar Nikah',
        description: 'Surat pengantar untuk keperluan administrasi pendaftaran pernikahan di KUA.',
        icon: Heart,
        color: 'text-pink-600',
        bg: 'bg-pink-50',
        border: 'border-pink-100',
        hover: 'hover:border-pink-200'
    },
    {
        id: 'SURAT_KETERANGAN_KELAHIRAN',
        title: 'Surat Keterangan Kelahiran',
        description: 'Dokumen pencatatan kelahiran warga baru untuk keperluan akta kelahiran.',
        icon: Baby,
        color: 'text-green-600',
        bg: 'bg-green-50',
        border: 'border-green-100',
        hover: 'hover:border-green-200'
    },
    {
        id: 'SURAT_KETERANGAN_KEMATIAN',
        title: 'Surat Keterangan Kematian',
        description: 'Surat keterangan resmi untuk pelaporan kematian warga desa.',
        icon: Scroll,
        color: 'text-slate-600',
        bg: 'bg-slate-50',
        border: 'border-slate-100',
        hover: 'hover:border-slate-200'
    },
    {
        id: 'SURAT_PINDAH_DOMISILI',
        title: 'Surat Pindah Domisili',
        description: 'Pengurusan surat pengantar untuk warga yang akan pindah tempat tinggal keluar desa.',
        icon: Truck,
        color: 'text-purple-600',
        bg: 'bg-purple-50',
        border: 'border-purple-100',
        hover: 'hover:border-purple-200'
    }
];

export default function LayananPage() {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredServices = services.filter(service =>
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <>
            {/* Hero Section */}
            <div className="bg-white border-b border-slate-200 rounded-2xl mb-8 overflow-hidden shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                            Layanan Administrasi Desa
                        </h1>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Ajukan surat keterangan dan dokumen administrasi lainnya secara online.
                            Cepat, mudah, dan dapat dipantau statusnya.
                        </p>

                        {/* Search Bar */}
                        <div className="relative max-w-xl mx-auto">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                                placeholder="Cari layanan yang anda butuhkan..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Riwayat Layanan (Only visible if logged in) */}
            <RiwayatLayanan />

            {/* Services Grid */}
            <div className="py-4">
                {filteredServices.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                        {filteredServices.map((service) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={service.id}
                                    className={`group bg-white rounded-2xl p-6 border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${service.border} ${service.hover}`}
                                >
                                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${service.bg} ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className="w-7 h-7" />
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="text-slate-600 mb-6 line-clamp-3 min-h-[4.5rem]">
                                        {service.description}
                                    </p>

                                    <Link
                                        href={`/layanan/ajukan?jenis=${service.id}`}
                                        className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-700 group/link"
                                    >
                                        Ajukan Sekarang
                                        <ArrowRight className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-4">
                            <Search className="w-8 h-8 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">Layanan tidak ditemukan</h3>
                        <p className="text-slate-500 mt-1">
                            Coba gunakan kata kunci pencarian yang lain.
                        </p>
                    </div>
                )}

                {/* Info Section */}
                <div className="mt-16 bg-indigo-600 rounded-3xl p-8 lg:p-12 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-purple-500 opacity-20 rounded-full blur-3xl"></div>

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-center lg:text-left">
                            <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                                Butuh bantuan lainnya?
                            </h2>
                            <p className="text-indigo-100 max-w-xl text-lg">
                                Jika anda mengalami kesulitan atau memiliki pertanyaan seputar layanan desa,
                                silakan hubungi perangkat desa kami.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/kontak"
                                className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-colors text-center"
                            >
                                Hubungi Kami
                            </Link>
                            <Link
                                href="/faq"
                                className="px-6 py-3 bg-indigo-700 text-white rounded-xl font-semibold hover:bg-indigo-800 transition-colors border border-indigo-500 text-center"
                            >
                                Lihat FAQ
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
