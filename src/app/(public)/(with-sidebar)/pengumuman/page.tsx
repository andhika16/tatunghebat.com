import { Newspaper, Calendar, ArrowRight, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { PengumumanService } from '@/src/modules/pengumuman/pengumuman.service'

export default async function PengumumanPage() {
    const announcements = await PengumumanService.getAll()

    return (
        <div className="space-y-8">
            <div className="border-b border-gray-100 pb-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                        <Newspaper className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Pengumuman</h1>
                </div>
                <p className="text-gray-600">Informasi dan pengumuman resmi terbaru dari Pemerintah Desa Tatung.</p>
            </div>

            <div className="grid gap-6">
                {announcements.map((item) => (
                    <div
                        key={item.id}
                        className={`group p-6 rounded-2xl border transition-all duration-300 ${item.penting
                            ? 'bg-indigo-50 border-indigo-100 hover:border-indigo-200'
                            : 'bg-white border-gray-100 hover:border-indigo-100 hover:shadow-md'
                            }`}
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <div className="flex items-center gap-3">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${item.penting
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    {item.kategori || 'Umum'}
                                </span>
                                <div className="flex items-center text-gray-500 text-sm">
                                    <Calendar className="w-4 h-4 mr-1" />
                                    {new Date(item.tanggal || item.tanggalBuat).toLocaleDateString('id-ID', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </div>
                            </div>
                            {item.penting && (
                                <span className="flex items-center gap-1 text-xs font-bold text-indigo-600 animate-pulse">
                                    <AlertCircle className="w-4 h-4" />
                                    PENTING
                                </span>
                            )}
                        </div>

                        <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                            {item.judul}
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                            {item.isi.replace(/<[^>]*>/g, '')}
                        </p>

                        <Link
                            href={`/pengumuman/${item.id}`}
                            className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm hover:gap-3 transition-all"
                        >
                            Baca Selengkapnya
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ))}

                {announcements.length === 0 && (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500">Belum ada pengumuman saat ini.</p>
                    </div>
                )}
            </div>

            {/* Pagination Placeholder - Only show if there are many announcements */}
            {announcements.length > 10 && (
                <div className="flex justify-center pt-8">
                    <nav className="flex items-center gap-2">
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 cursor-not-allowed">
                            &larr;
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-600 text-white font-bold">
                            1
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                            2
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                            &rarr;
                        </button>
                    </nav>
                </div>
            )}
        </div>
    )
}

