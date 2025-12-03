import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import HeroSection from '@/src/components/public/HeroSection'
import { prisma } from "@/src/generated/prisma"

// Helper to strip HTML tags
function stripHtml(html: string) {
    return html.replace(/<[^>]*>?/gm, '');
}

export default async function HomePage() {
    const articles = await prisma.artikel.findMany({
        where: { diterbitkan: true },
        take: 3,
        orderBy: { tanggalBuat: 'desc' }
    })

    return (
        <div className="min-h-screen">
            <HeroSection />

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-indigo-600 font-semibold tracking-wider uppercase text-sm">Berita & Informasi</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Kabar Desa Terkini</h2>
                            <p className="text-gray-600 mt-3 max-w-xl">Ikuti perkembangan terbaru, kegiatan, dan pengumuman penting dari Pemerintah Desa Tatung.</p>
                        </div>
                        <Link
                            href="/artikel"
                            className="hidden md:inline-flex items-center space-x-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
                        >
                            <span>Lihat Semua Artikel</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {articles.map((article) => (
                            <article key={article.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col">
                                <div className={`h-48 bg-gradient-to-br from-blue-500 to-indigo-600 relative overflow-hidden`}>
                                    {/* If article has image, we could use it here. For now using gradient fallback */}
                                    {article.gambar && (
                                        <img src={article.gambar} alt={article.judul} className="w-full h-full object-cover absolute inset-0" />
                                    )}
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                                    <div className="absolute bottom-4 left-4">
                                        <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-medium rounded-full">
                                            Berita Desa
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                                        <div className="flex items-center space-x-1.5">
                                            <Clock className="w-4 h-4" />
                                            <span>{new Date(article.tanggalBuat).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
                                        {article.judul}
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                                        {stripHtml(article.isi).substring(0, 150)}...
                                    </p>
                                    <Link
                                        href={`/artikel/${article.slug}`}
                                        className="inline-flex items-center space-x-2 text-indigo-600 font-medium hover:text-indigo-700 transition-colors mt-auto"
                                    >
                                        <span>Baca Selengkapnya</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </article>
                        ))}

                        {articles.length === 0 && (
                            <div className="col-span-3 text-center py-12 text-gray-500">
                                Belum ada artikel yang diterbitkan.
                            </div>
                        )}
                    </div>

                    <div className="mt-10 text-center md:hidden">
                        <Link
                            href="/artikel"
                            className="inline-flex items-center space-x-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
                        >
                            <span>Lihat Semua Artikel</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}