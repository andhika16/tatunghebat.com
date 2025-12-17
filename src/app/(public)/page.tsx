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

            <section className="py-10 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex justify-between items-end mb-6">
                        <div>
                            <span className="text-indigo-600 font-medium text-xs uppercase tracking-wide">Berita & Informasi</span>
                            <h2 className="text-xl font-bold text-gray-900 mt-1">Kabar Desa Terkini</h2>
                        </div>
                        <Link
                            href="/artikel"
                            className="hidden md:inline-flex items-center gap-1 text-indigo-600 font-medium text-sm hover:text-indigo-700"
                        >
                            Lihat Semua
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                        {articles.map((article) => (
                            <article key={article.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 flex flex-col">
                                <Link
                                    href={`/artikel/${article.slug}`}
                                    key={article.id}
                                    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 flex flex-col"
                                >
                                    <div className="h-32 bg-gradient-to-br from-blue-500 to-indigo-600 relative">
                                        {article.gambar && (
                                            <img src={article.gambar} alt={article.judul} className="w-full h-full object-cover absolute inset-0" />
                                        )}
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col">
                                        <div className="flex items-center text-xs text-gray-500 mb-2">
                                            <Clock className="w-3 h-3 mr-1" />
                                            <span>{new Date(article.tanggalBuat).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                        </div>
                                        <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-indigo-600 transition-colors">
                                            {article.judul}
                                        </h3>
                                        <p className="text-xs text-gray-600 mb-3 line-clamp-2 flex-1">
                                            {stripHtml(article.isi).substring(0, 100)}...
                                        </p>

                                        Baca Selengkapnya
                                        <ArrowRight className="w-3 h-3" />
                                    </div>
                                </Link>
                            </article>
                        ))}

                        {articles.length === 0 && (
                            <div className="col-span-3 text-center py-8 text-gray-500 text-sm">
                                Belum ada artikel yang diterbitkan.
                            </div>
                        )}
                    </div>

                    <div className="mt-6 text-center md:hidden">
                        <Link
                            href="/artikel"
                            className="inline-flex items-center gap-1 text-indigo-600 font-medium text-sm hover:text-indigo-700"
                        >
                            Lihat Semua Artikel
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}