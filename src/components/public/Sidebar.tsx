import Link from 'next/link'
import { prisma } from "@/src/generated/prisma"
import { FileText, Calendar, MapPin, Phone, Search, Newspaper } from 'lucide-react'

export default async function Sidebar() {
    const recentArticles = await prisma.artikel.findMany({
        where: { diterbitkan: true },
        take: 5,
        orderBy: { tanggalBuat: 'desc' },
        select: { id: true, judul: true, slug: true, tanggalBuat: true }
    })

    const recentPengumuman = await prisma.pengumuman.findMany({
        take: 5,
        orderBy: { tanggalBuat: 'desc' },
        select: { id: true, judul: true, tanggalBuat: true }
    })

    return (
        <aside className="w-full lg:w-80 space-y-8 shrink-0">
            {/* Search Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Search className="w-5 h-5 text-indigo-600" />
                    Pencarian
                </h3>
                <form action="/artikel" method="GET">
                    <div className="relative">
                        <input
                            type="text"
                            name="q"
                            placeholder="Cari artikel..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none text-sm"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                </form>
            </div>

            {/* Layanan Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-indigo-600" />
                    Layanan Mandiri
                </h3>
                <ul className="space-y-2">
                    <li>
                        <Link href="/layanan" className="flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 text-sm transition-colors">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                            Buat Surat Keterangan
                        </Link>
                    </li>
                    <li>
                        <Link href="/cek-surat" className="flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 text-sm transition-colors">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                            Cek Status Surat
                        </Link>
                    </li>
                </ul>
            </div>

            {/* Recent Announcements Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-indigo-600" />
                    Pengumuman Terbaru
                </h3>
                <div className="space-y-4">
                    {recentPengumuman.map((item) => (
                        <Link key={item.id} href={`/pengumuman/${item.id}`} className="group block">
                            <h4 className="text-sm font-medium text-gray-800 group-hover:text-indigo-600 transition-colors line-clamp-2">
                                {item.judul}
                            </h4>
                            <span className="text-xs text-gray-500 mt-1 block">
                                {new Date(item.tanggalBuat).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </span>
                        </Link>
                    ))}
                    {recentPengumuman.length === 0 && (
                        <p className="text-sm text-gray-500">Belum ada pengumuman.</p>
                    )}
                </div>
            </div>

            {/* Recent Articles Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    Artikel Terbaru
                </h3>
                <div className="space-y-4">
                    {recentArticles.map((article) => (
                        <Link key={article.id} href={`/artikel/${article.slug}`} className="group block">
                            <h4 className="text-sm font-medium text-gray-800 group-hover:text-indigo-600 transition-colors line-clamp-2">
                                {article.judul}
                            </h4>
                            <span className="text-xs text-gray-500 mt-1 block">
                                {new Date(article.tanggalBuat).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </span>
                        </Link>
                    ))}
                    {recentArticles.length === 0 && (
                        <p className="text-sm text-gray-500">Belum ada artikel.</p>
                    )}
                </div>
            </div>

            {/* Contact Widget */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-xl shadow-md text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Kontak Penting
                </h3>
                <ul className="space-y-3 text-sm">
                    <li className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 shrink-0 opacity-80" />
                        <span>Jl. Raya Tatung No. 1, Balong, Ponorogo</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Phone className="w-5 h-5 shrink-0 opacity-80" />
                        <span>(0352) 1234567</span>
                    </li>
                </ul>
            </div>
        </aside>
    )
}
