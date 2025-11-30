'use client'

import Link from 'next/link'
import { ArrowRight, FileText, Download, Clock, Users, Building2, MapPin, Phone, Mail, CheckCircle2, Globe, Shield, Zap } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function HomePage() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    const recentArticles = [
        {
            slug: 'pengumuman-penting-2025',
            judul: 'Pengumuman Penting Tahun 2025',
            tanggal: '30 Nov 2025',
            excerpt: 'Informasi penting mengenai program pembangunan desa tahun 2025',
            category: 'Pengumuman'
        },
        {
            slug: 'program-bantuan-sosial',
            judul: 'Program Bantuan Sosial Desa',
            tanggal: '25 Nov 2025',
            excerpt: 'Penyaluran bantuan sosial untuk warga yang membutuhkan',
            category: 'Program'
        },
        {
            slug: 'jadwal-kegiatan-des',
            judul: 'Jadwal Kegiatan Desa Bulan Des',
            tanggal: '20 Nov 2025',
            excerpt: 'Jadwal lengkap kegiatan desa selama bulan Desember 2025',
            category: 'Jadwal'
        },
    ]

    const services = [
        {
            icon: FileText,
            title: 'Surat Keterangan',
            description: 'Pengurusan surat keterangan domisili, tidak mampu, dan lainnya',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            icon: Users,
            title: 'Data Penduduk',
            description: 'Akses dan kelola data kependudukan dengan mudah',
            color: 'from-purple-500 to-pink-500'
        },
        {
            icon: Building2,
            title: 'Profil Desa',
            description: 'Informasi lengkap tentang desa dan pemerintahan',
            color: 'from-orange-500 to-red-500'
        },
        {
            icon: Globe,
            title: 'Informasi Publik',
            description: 'Berita dan pengumuman terkini dari desa',
            color: 'from-green-500 to-emerald-500'
        },
    ]

    const features = [
        { icon: Zap, text: 'Proses Cepat 24 Jam' },
        { icon: Shield, text: 'Aman & Terpercaya' },
        { icon: Download, text: 'Download Instan' },
        { icon: CheckCircle2, text: 'Transparan & Mudah' },
    ]

    const stats = [
        { number: '10K+', label: 'Layanan Diproses' },
        { number: '5K+', label: 'Warga Terdaftar' },
        { number: '98%', label: 'Kepuasan' },
        { number: '24/7', label: 'Akses Online' },
    ]

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-overlay filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-overlay filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
                    </div>
                </div>

                <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-white space-y-8">
                            <div className="inline-block">
                                <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/30">
                                    🏘️ Layanan Digital Desa
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                                Selamat Datang di
                                <span className="block text-6xl md:text-8xl mt-2 bg-linear-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
                                    Desa Digital
                                </span>
                            </h1>

                            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl">
                                Layanan administrasi desa online yang cepat, transparan, dan mudah diakses.
                                Ajukan surat keterangan kapan saja, di mana saja.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Link
                                    href="/layanan"
                                    className="group relative px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-3 overflow-hidden"
                                >
                                    <span className="relative z-10">Ajukan Layanan</span>
                                    <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    <div className="absolute inset-0 bg-linear-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                                </Link>

                                <Link
                                    href="/artikel"
                                    className="group px-8 py-4 border-2 border-white/40 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-3"
                                >
                                    <FileText className="w-5 h-5" />
                                    <span>Baca Artikel</span>
                                </Link>
                            </div>

                            {/* Features Grid */}
                            <div className="grid grid-cols-2 gap-4 pt-8">
                                {features.map((feature, index) => {
                                    const Icon = feature.icon
                                    return (
                                        <div key={index} className="flex items-center space-x-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                                            <Icon className="w-6 h-6 text-yellow-200" />
                                            <span className="text-sm font-medium">{feature.text}</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Right Content - Stats Card */}
                        <div className="hidden md:block">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-500">
                                <div className="text-center mb-8">
                                    <div className="text-7xl mb-4 animate-float">🏛️</div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Statistik Layanan</h3>
                                    <p className="text-blue-100">Data real-time sistem desa digital</p>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    {stats.map((stat, index) => (
                                        <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                                            <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                                            <div className="text-sm text-blue-100">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-fadeIn">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                Layanan Kami
                            </span>
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                            Berbagai layanan administrasi desa yang dapat Anda akses dengan mudah
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, index) => {
                            const Icon = service.icon
                            return (
                                <div
                                    key={index}
                                    className="group bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-slate-700 card-hover"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Recent Articles Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                Informasi Terbaru
                            </span>
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                            Berita dan pengumuman terkini dari pemerintah desa
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {recentArticles.map((artikel, index) => (
                            <Link
                                key={artikel.slug}
                                href={`/artikel/${artikel.slug}`}
                                className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-slate-700 card-hover"
                            >
                                {/* Card Header with linear */}
                                <div className="h-48 bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                                    <div className="absolute bottom-4 left-4">
                                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-indigo-600">
                                            {artikel.category}
                                        </span>
                                    </div>
                                    <div className="absolute top-4 right-4 text-5xl group-hover:scale-110 transition-transform">
                                        📰
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="p-6">
                                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                                        <Clock className="w-4 h-4 mr-2" />
                                        <span>{artikel.tanggal}</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                        {artikel.judul}
                                    </h3>

                                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                                        {artikel.excerpt}
                                    </p>

                                    <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold group-hover:text-indigo-700 dark:group-hover:text-indigo-300">
                                        Baca Selengkapnya
                                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/artikel"
                            className="inline-flex items-center space-x-3 px-8 py-4 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <span>Lihat Semua Artikel</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact/Info Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                Hubungi Kami
                            </h2>
                            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                                Butuh bantuan atau informasi lebih lanjut? Tim kami siap membantu Anda.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                                    <MapPin className="w-6 h-6 mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold mb-1">Alamat</div>
                                        <div className="text-blue-100">Jl. Desa Digital No. 123, Indonesia</div>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                                    <Phone className="w-6 h-6 mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold mb-1">Telepon</div>
                                        <div className="text-blue-100">+62 123 4567 8900</div>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                                    <Mail className="w-6 h-6 mt-1 flex-shrink-0" />
                                    <div>
                                        <div className="font-semibold mb-1">Email</div>
                                        <div className="text-blue-100">info@desadigital.id</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 border border-white/20">
                            <h3 className="text-3xl font-bold mb-6 text-center">
                                Butuh Layanan?
                            </h3>
                            <p className="text-lg text-blue-100 mb-8 text-center leading-relaxed">
                                Ajukan surat keterangan domisili, tidak mampu, pengantar nikah,
                                dan layanan lainnya secara online. Proses cepat dan transparan.
                            </p>
                            <Link
                                href="/layanan"
                                className="block w-full bg-white text-indigo-600 px-8 py-5 rounded-2xl font-bold text-xl text-center shadow-2xl hover:shadow-white/20 hover:-translate-y-1 transition-all duration-300"
                            >
                                Mulai Ajukan Sekarang →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div className="md:col-span-2">
                            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                Pemerintah Desa Digital
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Platform digital untuk mempermudah akses layanan administrasi desa.
                                Melayani dengan sepenuh hati untuk kemajuan desa.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Menu</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><Link href="/profil-desa" className="hover:text-white transition-colors">Profil Desa</Link></li>
                                <li><Link href="/layanan" className="hover:text-white transition-colors">Layanan</Link></li>
                                <li><Link href="/artikel" className="hover:text-white transition-colors">Artikel</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Kontak</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li className="hover:text-white transition-colors cursor-pointer">+62 123 4567 8900</li>
                                <li className="hover:text-white transition-colors cursor-pointer">info@desadigital.id</li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
                        <p>&copy; 2025 Desa Digital. Dibuat dengan ❤️ untuk warga desa tercinta.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}
