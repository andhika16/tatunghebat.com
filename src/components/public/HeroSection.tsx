"use client"
import Link from 'next/link'
import Image from 'next/image'
import background from '@/public/images/background.jpg'
import { FileText, BookOpen } from 'lucide-react'

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={background}
                    alt="Background Desa"
                    fill
                    className="object-cover"
                    priority
                    placeholder="blur"
                />
                <div className="absolute inset-0 bg-indigo-900/85" />
            </div>

            <div className="relative z-10 max-w-screen-xl mx-auto px-2 py-6 md:py-8">
                <div className="text-center text-white space-y-4">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm  text-sm font-medium border border-white/30">
                        🏘️ Layanan Digital Desa
                    </span>

                    <h1 className="text-2xl md:text-3xl font-bold">
                        Sistem Informasi Desa Tatung
                    </h1>

                    <p className="text-base text-blue-100 max-w-md mx-auto">
                        Layanan administrasi desa online yang cepat, transparan, dan mudah diakses.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <Link
                            href="/layanan"
                            className="px-2.5 py-2.5 bg-white text-indigo-700  font-medium text-base hover:bg-indigo-50 transition-colors flex items-center gap-2"
                        >
                            <FileText className="w-3 h-3" />
                            Ajukan Layanan
                        </Link>
                        <Link
                            href="/artikel"
                            className="px-2.5 py-2.5 border border-white/40 bg-white/10 text-white  font-medium text-base hover:bg-white/20 transition-colors flex items-center gap-2"
                        >
                            <BookOpen className="w-3 h-3" />
                            Baca Artikel
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}



