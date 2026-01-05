import Link from 'next/link'
import { ArrowRight, Clock, FileText, Users, Building2, Globe, Shield, Zap, CheckCircle2 } from 'lucide-react'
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

            {/* Sambutan Kepala Desa Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="w-full md:w-1/3">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-indigo-600/10 rounded-3xl transform rotate-3"></div>
                                <img
                                    src="/images/kepala-desa.png"
                                    alt="Kepala Desa"
                                    className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[3/4]"
                                />
                                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/50">
                                    <h4 className="font-bold text-gray-900">Bpk. Supriyanto</h4>
                                    <p className="text-xs text-indigo-600 font-medium uppercase tracking-wider">Kepala Desa Tatung</p>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-2/3 space-y-6">
                            <div>
                                <span className="text-indigo-600 font-semibold text-xs uppercase tracking-widest">Sambutan</span>
                                <h2 className="text-3xl font-bold text-gray-900 mt-2">Selamat Datang di Desa Tatung</h2>
                                <div className="w-12 h-1 bg-indigo-600 mt-4 rounded-full"></div>
                            </div>
                            <p className="text-gray-600 leading-relaxed text-lg italic">
                                "Kami berkomitmen untuk memberikan pelayanan terbaik bagi seluruh warga Desa Tatung melalui inovasi digital. Website ini hadir sebagai sarana informasi dan pelayanan publik yang transparan, akuntabel, dan mudah diakses oleh siapa saja, di mana saja."
                            </p>
                            <div className="pt-4">
                                <Link
                                    href="/profil"
                                    className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all group"
                                >
                                    Selengkapnya Tentang Desa
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Layanan Unggulan Section */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-indigo-600 font-semibold text-xs uppercase tracking-widest">Pelayanan Publik</span>
                        <h2 className="text-3xl font-bold text-gray-900 mt-2">Layanan Unggulan</h2>
                        <div className="w-20 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            {
                                icon: FileText,
                                title: 'Surat Keterangan',
                                desc: 'Pengurusan surat domisili, tidak mampu, & lainnya.',
                                color: 'bg-blue-50 text-blue-600'
                            },
                            {
                                icon: Users,
                                title: 'Kependudukan',
                                desc: 'Layanan administrasi kependudukan & catatan sipil.',
                                color: 'bg-indigo-50 text-indigo-600'
                            },
                            {
                                icon: Building2,
                                title: 'Profil Desa',
                                desc: 'Informasi lengkap sejarah & struktur organisasi desa.',
                                color: 'bg-purple-50 text-purple-600'
                            },
                            {
                                icon: Globe,
                                title: 'Informasi Publik',
                                desc: 'Akses berita, pengumuman, & transparansi desa.',
                                color: 'bg-emerald-50 text-emerald-600'
                            }
                        ].map((item, i) => (
                            <div key={i} className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Statistik Section */}
            <section className="py-16 bg-indigo-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-400 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                </div>

                <div className="max-w-6xl mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: 'Penduduk', value: '3.452', icon: Users },
                            { label: 'Layanan Selesai', value: '1.240', icon: CheckCircle2 },
                            { label: 'Program Desa', value: '24', icon: Zap },
                            { label: 'Keamanan', value: '100%', icon: Shield }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-2">
                                <div className="inline-flex p-3 bg-white/10 rounded-xl mb-2">
                                    <stat.icon className="w-6 h-6 text-indigo-300" />
                                </div>
                                <div className="text-3xl font-bold">{stat.value}</div>
                                <div className="text-indigo-200 text-sm font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Potensi Desa Section */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-indigo-600 font-semibold text-xs uppercase tracking-widest">Kekayaan Desa</span>
                        <h2 className="text-3xl font-bold text-gray-900 mt-2">Potensi Desa Tatung</h2>
                        <div className="w-20 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Pertanian Unggul',
                                desc: 'Lahan pertanian yang subur menghasilkan padi dan palawija berkualitas tinggi sebagai penopang ekonomi.',
                                icon: '🌾'
                            },
                            {
                                title: 'UMKM Kreatif',
                                desc: 'Berbagai produk kerajinan dan kuliner khas hasil karya warga desa yang berdaya saing.',
                                icon: '🎨'
                            },
                            {
                                title: 'Wisata Budaya',
                                desc: 'Pelestarian adat istiadat dan seni budaya yang menjadi identitas dan daya tarik wisatawan.',
                                icon: '🎭'
                            }
                        ].map((potensi, i) => (
                            <div key={i} className="group relative overflow-hidden rounded-3xl bg-gray-50 p-8 hover:bg-indigo-600 transition-colors duration-500">
                                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">{potensi.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-white transition-colors">{potensi.title}</h3>
                                <p className="text-gray-600 group-hover:text-indigo-100 transition-colors leading-relaxed">
                                    {potensi.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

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

            {/* Kontak & Lokasi Section */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div>
                                <span className="text-indigo-600 font-semibold text-xs uppercase tracking-widest">Hubungi Kami</span>
                                <h2 className="text-3xl font-bold text-gray-900 mt-2">Kantor Desa Tatung</h2>
                                <p className="text-gray-600 mt-4">Silakan hubungi kami untuk informasi lebih lanjut atau kunjungi kantor kami pada jam kerja.</p>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { icon: '📍', label: 'Alamat', value: 'Jl. Raya Desa Tatung No. 123, Ponorogo' },
                                    { icon: '📞', label: 'Telepon', value: '+62 812-3456-7890' },
                                    { icon: '✉️', label: 'Email', value: 'info@tatung.desa.id' },
                                    { icon: '⏰', label: 'Jam Kerja', value: 'Senin - Jumat, 08:00 - 15:00 WIB' }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                        <div className="text-2xl">{item.icon}</div>
                                        <div>
                                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.label}</div>
                                            <div className="text-gray-900 font-medium">{item.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="h-[400px] bg-gray-100 rounded-3xl overflow-hidden relative shadow-inner border border-gray-200">
                            {/* Placeholder for Map */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                                <div className="text-6xl mb-4">🗺️</div>
                                <p className="font-medium">Peta Lokasi Desa Tatung</p>
                                <p className="text-sm mt-2">Google Maps akan tampil di sini</p>
                            </div>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15806.896464923911!2d111.41798824052951!3d-7.923857873595129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7975757a7cacf3%3A0x36709874859b2d68!2sTatung%2C%20Kec.%20Balong%2C%20Kabupaten%20Ponorogo%2C%20Jawa%20Timur!5e0!3m2!1sid!2sid!4v1767611182098!5m2!1sid!2sid"
                                className="absolute inset-0 w-full h-full border-0 transition-all duration-700"
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}


