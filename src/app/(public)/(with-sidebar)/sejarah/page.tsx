'use client';

import { Calendar, Clock, MapPin, ArrowRight, ScrollText } from 'lucide-react';
import Image from 'next/image';

export default function SejarahPage() {
    return (
        <>
            {/* Hero Section */}
            <div className="relative bg-slate-900 text-white py-24 overflow-hidden rounded-2xl mb-8">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900/40" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-indigo-500/20 rounded-xl mb-6 backdrop-blur-sm border border-indigo-500/30">
                        <Image src="/images/images.png" alt="Logo" width={50} height={50} />
                        <span className="text-indigo-200 font-medium tracking-wide">Warisan & Budaya</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                        Sejarah Desa Tatung
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                        Menelusuri jejak langkah para leluhur dan perjalanan panjang terbentuknya
                        Desa Tatung dari masa ke masa.
                    </p>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="py-8">
                <div className="space-y-12">
                    {/* Era 1 */}
                    <div className="relative flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                        <div className="hidden md:flex flex-col items-center mt-2">
                            <div className="w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-indigo-100" />
                            <div className="w-0.5 h-full bg-slate-200 my-2" />
                        </div>

                        <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-bold">
                                    1945 - 1960
                                </span>
                                <h3 className="text-xl font-bold text-slate-900">Masa Perintisan</h3>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Desa Tatung bermula dari sebuah pemukiman kecil di lembah yang subur.
                                Para pendiri desa, yang dipimpin oleh Tokoh Adat pertama, membuka lahan pertanian
                                dan membangun sistem irigasi tradisional yang masih berfungsi hingga saat ini.
                                Semangat gotong royong menjadi pondasi utama dalam membangun infrastruktur dasar desa.
                            </p>
                            <div className="relative h-64 rounded-xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1518182170546-0766ce6fec56?auto=format&fit=crop&q=80"
                                    alt="Masa Perintisan"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Era 2 */}
                    <div className="relative flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                        <div className="hidden md:flex flex-col items-center mt-2">
                            <div className="w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-indigo-100" />
                            <div className="w-0.5 h-full bg-slate-200 my-2" />
                        </div>

                        <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-bold">
                                    1961 - 1990
                                </span>
                                <h3 className="text-xl font-bold text-slate-900">Pembangunan & Pengembangan</h3>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Periode ini ditandai dengan pembangunan fasilitas umum seperti sekolah dasar pertama,
                                balai desa, dan puskesmas pembantu. Akses jalan mulai diperbaiki, menghubungkan
                                Desa Tatung dengan pusat kota kecamatan, membuka peluang ekonomi baru bagi warga.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-48 rounded-xl overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1464695110811-dcf3903dc2f4?auto=format&fit=crop&q=80"
                                        alt="Pembangunan Desa"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="h-48 rounded-xl overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80"
                                        alt="Kegiatan Warga"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Era 3 */}
                    <div className="relative flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                        <div className="hidden md:flex flex-col items-center mt-2">
                            <div className="w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-indigo-100" />
                            <div className="w-0.5 h-full bg-slate-200 my-2" />
                        </div>

                        <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-bold">
                                    1991 - Sekarang
                                </span>
                                <h3 className="text-xl font-bold text-slate-900">Era Modern & Digitalisasi</h3>
                            </div>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Transformasi menuju Desa Tatung digital dimulai. Penerapan teknologi informasi dalam
                                pelayanan publik, pengembangan BUMDes berbasis potensi lokal, dan peningkatan
                                kualitas sumber daya manusia menjadi fokus utama. Desa kini terhubung dengan dunia luar,
                                namun tetap menjaga kearifan lokal.
                            </p>
                            <div className="relative h-64 rounded-xl overflow-hidden bg-slate-100">
                                <img
                                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80"
                                    alt="Era Digital"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quote Section */}
            <div className="bg-indigo-900 py-16 px-4 rounded-2xl">
                <div className="max-w-4xl mx-auto text-center">
                    <blockquote className="text-2xl md:text-3xl font-serif text-indigo-100 italic leading-relaxed mb-8">
                        "Jangan sekali-kali meninggalkan sejarah. Karena sejarah adalah cermin masa lalu
                        untuk membangun masa depan yang lebih gemilang."
                    </blockquote>
                    <div className="flex items-center justify-center gap-4">
                        <div className="w-12 h-0.5 bg-indigo-400" />
                        <span className="text-indigo-300 font-medium uppercase tracking-widest text-sm">
                            Kepala Desa Pertama
                        </span>
                        <div className="w-12 h-0.5 bg-indigo-400" />
                    </div>
                </div>
            </div>
        </>
    );
}
