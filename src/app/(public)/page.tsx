"use client"
import Link from 'next/link'
import { ArrowRight, FileText, Download, Clock, Users, Building2, MapPin, Phone, Mail, CheckCircle2, Globe, Shield, Zap } from 'lucide-react'
import { useState, useEffect } from 'react'


export default function HomePage() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])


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
        <div className="min-h-screen">
            <section className="relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-linear-to-br from-indigo-600 via-blue-600 to-indigo-700">
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-float" style={{ animationDelay: '0s' }}></div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-300 rounded-full mix-blend-overlay filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-300 rounded-full mix-blend-overlay filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
                    </div>
                </div>

                <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-white space-y-6">
                            <div className="inline-block">
                                <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold border border-white/30">
                                    🏘️ Layanan Digital Desa
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                                Selamat Datang di
                                <span className="block text-4xl md:text-5xl lg:text-6xl mt-2 bg-linear-to-r from-indigo-200 via-blue-200 to-indigo-300 bg-clip-text text-transparent">
                                    Desa Digital
                                </span>
                            </h1>

                            <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-xl">
                                Layanan administrasi desa online yang cepat, transparan, dan mudah diakses.
                                Ajukan surat keterangan kapan saja, di mana saja.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Link
                                    href="/layanan"
                                    className="group relative px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold text-base shadow-2xl hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-3 overflow-hidden"
                                >
                                    <span className="relative z-10">Ajukan Layanan</span>
                                    <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    <div className="absolute inset-0 bg-linear-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                                </Link>

                                <Link
                                    href="/artikel"
                                    className="group px-8 py-4 border-2 border-white/40 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-semibold text-base hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-3"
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
                                            <Icon className="w-6 h-6 text-indigo-200" />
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
                                    <div className="text-6xl mb-4 animate-float">🏛️</div>
                                    <h3 className="text-xl font-bold text-white mb-2">Statistik Layanan</h3>
                                    <p className="text-blue-100 text-sm">Data real-time sistem desa digital</p>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    {stats.map((stat, index) => (
                                        <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300">
                                            <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                                            <div className="text-xs text-blue-100">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}