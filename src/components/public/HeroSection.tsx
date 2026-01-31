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
                <div className="absolute inset-0 bg-gray-900/75" />
            </div>

            <div className="relative z-10 max-w-1/3 mx-auto px-4 py-10 md:py-16">
                <div className="text-center text-white space-y-6 tracking-wider">

                    <h1 className="text-3xl md:text-4xl font-bold">
                        Sistem Informasi Desa Tatung
                    </h1>

                    <p className="text-base text-blue-100 max-w-2xl mx-auto">
                        Layanan administrasi desa online yang cepat, transparan, dan mudah diakses.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 pt-4">
                        <Link
                            href="/layanan"
                            className="px-4 py-2 bg-white text-indigo-700 font-medium text-base hover:bg-indigo-50 transition-colors flex items-center gap-2"
                        >
                            <FileText className="w-4 h-4" />
                            Ajukan Layanan
                        </Link>
                        <Link
                            href="/artikel"
                            className="px-4 py-2 border border-white/40 bg-white/10 text-white font-medium text-base hover:bg-white/20 transition-colors flex items-center gap-2"
                        >
                            <BookOpen className="w-4 h-4" />
                            Baca Artikel
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
