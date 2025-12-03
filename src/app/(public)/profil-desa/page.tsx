import Link from 'next/link'
import Image from 'next/image'
import jumbotron from '@/public/images/jumbotron.jpg'
import { ArrowRight, MapPin, Users, Award, Clock, Phone, Mail, Home, Building2, FileText, Users as UsersIcon } from 'lucide-react'

export default function ProfilDesaPage() {
    const desaInfo = {
        nama: "Desa Digital Jaya",
        motto: "Majulah Bersama Menuju Desa Cerdas",
        kepalaDesa: "Bapak H. Ahmad Santoso, S.Pd",
        jumlahPenduduk: "2.847 jiwa",
        luasWilayah: "125 Ha",
        berdiri: "1950"
    }

    const visiMisi = [
        "Mewujudkan desa yang mandiri, sejahtera, dan berbasis teknologi informasi.",
        "Meningkatkan pelayanan publik yang cepat, transparan, dan akuntabel.",
        "Mendorong pemberdayaan ekonomi masyarakat melalui digitalisasi UMKM.",
        "Menciptakan lingkungan yang ramah anak, lansia, dan berkeadilan sosial."
    ]

    const fasilitas = [
        { nama: "Balai Desa Digital", icon: Building2, deskripsi: "Pusat administrasi dengan WiFi gratis" },
        { nama: "Posyandu Digital", icon: UsersIcon, deskripsi: "Layanan kesehatan berbasis aplikasi" },
        { nama: "Ruang Baca Pintar", icon: FileText, deskripsi: "Perpustakaan digital 24 jam" },
        { nama: "Pusat Pelatihan IT", icon: Home, deskripsi: "Kursus gratis pemrograman & digital marketing" },
        { nama: "Taman Digital", icon: MapPin, deskripsi: "Area WiFi outdoor dengan playground" }
    ]

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
            {/* Hero Profil - Dikecilkan */}
            <section className=" mx-auto text-center mb-16">
                <div className="relative overflow-hidden rounded-2xl shadow-lg border border-white/60">
                    <Image
                        src={jumbotron}
                        alt="Kantor Desa Tatung"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-white/20 backdrop-blur-xs" />

                    <div className="relative z-10 p-8 lg:p-12">
                        <div className="w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-6 bg-linear-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 lg:w-10 lg:h-10 text-white">
                                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            {desaInfo.nama}
                        </h1>
                        <p className="text-lg lg:text-xl font-medium text-indigo-700 mb-8 italic max-w-md mx-auto">
                            {desaInfo.motto}
                        </p>
                        <div className="grid md:grid-cols-3 gap-4 text-base mb-8">
                            <div className="flex flex-col items-center p-4 bg-indigo-50 rounded-xl">
                                <Users className="w-8 h-8 text-indigo-600 mb-2" />
                                <div className="font-bold text-xl text-indigo-800">{desaInfo.jumlahPenduduk}</div>
                                <div className="text-sm text-gray-600">Penduduk</div>
                            </div>
                            <div className="flex flex-col items-center p-4 bg-green-50 rounded-xl">
                                <MapPin className="w-8 h-8 text-green-600 mb-2" />
                                <div className="font-bold text-lg">{desaInfo.luasWilayah}</div>
                                <div className="text-sm text-gray-600">Luas Wilayah</div>
                            </div>
                            <div className="flex flex-col items-center p-4 bg-purple-50 rounded-xl">
                                <Award className="w-8 h-8 text-purple-600 mb-2" />
                                <div className="font-bold text-lg">{desaInfo.berdiri}</div>
                                <div className="text-sm text-gray-600">Berdiri</div>
                            </div>
                        </div>
                        <Link href="/layanan" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all flex items-center space-x-2 justify-center mx-auto w-full sm:w-auto">
                            <span>Ajukan Layanan</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Sejarah Singkat - Lebih compact */}
            <section className="max-w-7xl  mx-auto mb-16">
                <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg border border-gray-100">
                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 text-center">Sejarah Singkat</h2>
                    <p className="text-lg text-gray-700 mb-8 text-center leading-relaxed">
                        Desa Digital Jaya merupakan desa pertama di Indonesia yang mengimplementasikan sistem administrasi berbasis digital secara menyeluruh. Didirikan pada tahun 1950, desa ini terus berinovasi mengikuti perkembangan zaman.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-bold text-indigo-800 mb-3">Kepala Desa</h3>
                            <p className="text-base mb-4 font-medium">{desaInfo.kepalaDesa}</p>
                            <div className="flex items-center space-x-3 p-3 bg-indigo-50 rounded-xl">
                                <Clock className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                                <span className="font-medium text-sm">Menjabat sejak 2023</span>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <h4 className="font-semibold text-sm text-gray-900">Tahun Berdiri</h4>
                                    <p className="text-sm text-gray-600">{desaInfo.berdiri}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <h4 className="font-semibold text-sm text-gray-900">Lokasi</h4>
                                    <p className="text-sm text-gray-600">Kec. Digital, Kab. Inovasi</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visi Misi - Lebih rapi */}
            <section className="max-w-7xl mx-auto mb-16">
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-10 text-center">Visi & Misi</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-indigo-800 mb-4">Visi</h3>
                        <div className="bg-linear-to-r from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100">
                            <p className="text-base text-gray-800 leading-relaxed">
                                Menjadi desa digital terdepan di Indonesia yang memberikan pelayanan publik terbaik dengan memanfaatkan teknologi informasi secara optimal.
                            </p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-emerald-800 mb-6">Misi</h3>
                        <div className="space-y-3">
                            {visiMisi.map((misi, index) => (
                                <div key={index} className="flex items-start space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-sm font-bold text-emerald-700">{index + 1}</span>
                                    </div>
                                    <p className="text-sm text-gray-700 leading-relaxed flex-1">{misi}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Fasilitas - Grid lebih rapat */}
            <section className="max-w-5xl mx-auto mb-16">
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-10 text-center">Fasilitas Unggulan</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {fasilitas.map(({ nama, icon: Icon, deskripsi }, index) => (
                        <div key={index} className="group bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-gray-100 hover:border-indigo-200">
                            <div className="w-14 h-14 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                                <Icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-700">{nama}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{deskripsi}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Kontak Cepat - Lebih compact */}
            <section className="max-w-7xl mx-auto">
                <div className="bg-linear-to-r from-indigo-600 to-purple-700 text-white p-8 lg:p-12 rounded-2xl shadow-xl text-center">
                    <h2 className="text-2xl lg:text-3xl font-bold mb-6">Hubungi Kami</h2>
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        <div className="flex flex-col items-center space-y-2 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                            <Phone className="w-8 h-8" />
                            <div>
                                <p className="font-bold text-lg">(021) 1234-5678</p>
                                <p className="text-indigo-200 text-sm">24/7 Layanan</p>
                            </div>
                        </div>
                        <div className="flex flex-col items-center space-y-2 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                            <Mail className="w-8 h-8" />
                            <div>
                                <p className="font-bold text-lg">info@desadigital.id</p>
                                <p className="text-indigo-200 text-sm">Balas 2 jam</p>
                            </div>
                        </div>
                        <div className="flex flex-col items-center space-y-2 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                            <Home className="w-8 h-8" />
                            <div>
                                <p className="font-bold text-lg">Jl. Digital No.1</p>
                                <p className="text-indigo-200 text-sm">Kec. Inovasi</p>
                            </div>
                        </div>
                    </div>
                    <Link href="/kontak" className="inline-flex items-center space-x-2 bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold text-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                        <span>Kontak Lengkap</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    )
}
