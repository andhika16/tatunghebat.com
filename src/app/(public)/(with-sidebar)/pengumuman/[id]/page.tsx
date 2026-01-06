import { Newspaper, Calendar, ArrowLeft, Share2, Printer, MapPin, User, Clock, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PengumumanService } from '@/src/modules/pengumuman/pengumuman.service'

export default async function PengumumanDetailPage({ params }: { params: { id: string } }) {
    const id = parseInt(params.id)
    if (isNaN(id)) notFound()

    const announcement = await PengumumanService.getById(id)

    if (!announcement) {
        notFound()
    }

    return (
        <div className="space-y-8">
            {/* Navigation & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Link
                    href="/pengumuman"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-medium transition-colors group"
                >
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    Kembali ke Pengumuman
                </Link>
                <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50  transition-all" title="Cetak">
                        <Printer className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50  transition-all" title="Bagikan">
                        <Share2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>

            {/* Main Content Card */}
            <article className="bg-white  border border-gray-100 shadow-sm overflow-hidden">
                {/* Header Image/Pattern */}
                <div className={`h-32 ${announcement.penting ? 'bg-indigo-600' : 'bg-gray-800'} relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white  blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-400  blur-3xl translate-x-1/2 translate-y-1/2"></div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Newspaper className="w-16 h-16 text-white/20" />
                    </div>
                </div>

                <div className="p-4 md:p-6 -mt-12 relative z-10">
                    <div className="bg-white  p-3 md:p-4 shadow-xl border border-gray-50">
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 mb-3">
                            <span className={`px-2 py-1.5  text-sm font-bold uppercase tracking-widest ${announcement.penting
                                ? 'bg-indigo-600 text-white'
                                : 'bg-gray-100 text-gray-600'
                                }`}>
                                {announcement.kategori || 'Umum'}
                            </span>
                            <div className="flex items-center text-gray-500 text-base">
                                <Calendar className="w-3 h-3 mr-2 text-indigo-500" />
                                {new Date(announcement.tanggal || announcement.tanggalBuat).toLocaleDateString('id-ID', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                })}
                            </div>
                            <div className="flex items-center text-gray-500 text-base">
                                <User className="w-3 h-3 mr-2 text-indigo-500" />
                                {announcement.penulis || announcement.admin?.nama_user || 'Admin'}
                            </div>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight">
                            {announcement.judul}
                        </h1>

                        {/* Quick Info Box */}
                        <div className="grid sm:grid-cols-2 gap-4 mb-5">
                            <div className="flex items-start gap-4 p-2  bg-gray-50 border border-gray-100">
                                <div className="p-2 bg-white  shadow-sm">
                                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Waktu</div>
                                    <div className="text-gray-900 font-semibold">{announcement.waktu || '-'}</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-2  bg-gray-50 border border-gray-100">
                                <div className="p-2 bg-white  shadow-sm">
                                    <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Lokasi</div>
                                    <div className="text-gray-900 font-semibold">{announcement.lokasi || '-'}</div>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div
                            className="prose prose-indigo max-w-none text-gray-600 leading-relaxed space-y-4"
                            dangerouslySetInnerHTML={{ __html: announcement.isi }}
                        />

                        {/* Footer Info */}
                        <div className="mt-12 pt-8 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 bg-indigo-100  flex items-center justify-center">
                                    <User className="w-4 h-4 text-indigo-600" />
                                </div>
                                <div>
                                    <div className="text-base font-bold text-gray-900">{announcement.penulis || announcement.admin?.nama_user || 'Admin'}</div>
                                    <div className="text-sm text-gray-500">Pemerintah Desa Tatung</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            {/* Important Notice Footer */}
            {announcement.penting && (
                <div className="bg-amber-50 border border-amber-100 p-3  flex gap-4 items-start">
                    <div className="p-2 bg-amber-100 ">
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                        <h4 className="font-bold text-amber-900 mb-1">Perhatian Penting</h4>
                        <p className="text-base text-amber-800 leading-relaxed">
                            Mohon untuk memperhatikan detail pengumuman di atas.
                            Pastikan seluruh informasi telah dipahami dengan baik.
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}



