import { Suspense } from 'react'
import Link from 'next/link'
import {
    Users, Wallet, HandHeart, TrendingUp, BarChart3, PieChart,
    ArrowRight, Download, Calendar, FileSpreadsheet, ChevronDown
} from 'lucide-react'

// Import Client Components
import {
    GenderPieChart,
    AgeBarChart,
    EducationChart,
    OccupationChart,
    DemographyTable
} from '@/src/components/public/charts/DemographyCharts'

import {
    PendapatanPieChart,
    BelanjaBarChart,
    TrendAreaChart,
    APBDesTable
} from '@/src/components/public/charts/APBDesCharts'

import {
    JenisBansosPieChart,
    DistribusiDusunChart,
    TrendPenerimaChart,
    BansosTable
} from '@/src/components/public/charts/BansosCharts'

// Loading component for charts
function ChartLoading() {
    return (
        <div className="h-[300px] flex items-center justify-center bg-gray-50  animate-pulse">
            <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 bg-gray-200 "></div>
                <div className="h-3 w-24 mx-auto bg-gray-200 "></div>
            </div>
        </div>
    )
}

export const metadata = {
    title: 'Statistik Desa - Desa Tatung',
    description: 'Data statistik dan infografis Desa Tatung meliputi demografi penduduk, APBDes, dan program bantuan sosial.',
}

export default function StatistikPage() {
    const quickStats = [
        { label: 'Total Penduduk', value: '3.452', icon: Users, color: 'from-indigo-500 to-purple-600', change: '+2.3%' },
        { label: 'APBDes 2024', value: 'Rp 1,625 M', icon: Wallet, color: 'from-emerald-500 to-teal-600', change: '+8.7%' },
        { label: 'Penerima Bansos', value: '1.091', icon: HandHeart, color: 'from-orange-500 to-rose-500', change: '+12.4%' },
        { label: 'Program Aktif', value: '24', icon: TrendingUp, color: 'from-blue-500 to-cyan-600', change: '+4' }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800 py-3">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-1/4 w-72 h-72 bg-white  blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400  blur-3xl"></div>
                </div>

                <div className="relative max-w-screen-xl mx-auto px-2 sm:px-2 lg:px-2">
                    <div className="text-center">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-2 py-2  mb-3">
                            <BarChart3 className="w-3.5 h-3.5 text-indigo-300" />
                            <span className="text-indigo-200 font-medium text-xl">Data Terbaru 2024</span>
                        </div>

                        <h1 className="text-3xl lg:text-xl font-bold text-white mb-4">
                            Statistik & Infografis
                            <span className="block text-indigo-300 mt-2">Desa Tatung</span>
                        </h1>

                        <p className="text-base text-indigo-200 max-w-2xl mx-auto mb-4">
                            Transparansi data desa untuk kemajuan bersama. Lihat perkembangan demografi,
                            anggaran, dan program bantuan sosial secara lengkap.
                        </p>

                        {/* Quick Navigation */}
                        <div className="flex flex-wrap justify-center gap-3">
                            <a href="#demografi" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-2.5 py-2.5  text-white font-medium transition-all">
                                <Users className="w-3 h-3" />
                                Demografi
                            </a>
                            <a href="#apbdes" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-2.5 py-2.5  text-white font-medium transition-all">
                                <Wallet className="w-3 h-3" />
                                APBDes
                            </a>
                            <a href="#bansos" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-2.5 py-2.5  text-white font-medium transition-all">
                                <HandHeart className="w-3 h-3" />
                                Bansos
                            </a>
                        </div>
                    </div>
                </div>

                {/* Decorative Wave */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
                        <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" fillOpacity="0.1" />
                        <path d="M0 120L60 112.5C120 105 240 90 360 82.5C480 75 600 75 720 82.5C840 90 960 105 1080 112.5C1200 120 1320 120 1380 120L1440 120V120H0Z" className="fill-slate-50" />
                    </svg>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="py-2 -mt-4 relative z-10">
                <div className="max-w-screen-xl mx-auto px-2 sm:px-2 lg:px-2">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {quickStats.map((stat, index) => (
                            <div key={index} className="relative group">
                                <div className={`absolute inset-0 bg-gradient-to-r ${stat.color}  opacity-0 group-hover:opacity-100 transition-opacity blur-xl`}></div>
                                <div className="relative bg-white  p-2 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                                    <div className={`w-3.5 h-3 bg-gradient-to-r ${stat.color}  flex items-center justify-center mb-4`}>
                                        <stat.icon className="w-3 h-3 text-white" />
                                    </div>
                                    <div className="text-base font-bold text-gray-900">{stat.value}</div>
                                    <div className="text-xl text-gray-500 mt-1">{stat.label}</div>
                                    <div className="mt-2 inline-flex items-center gap-1 text-base font-medium text-emerald-600 bg-emerald-50 px-2 py-1 ">
                                        <TrendingUp className="w-3 h-3" />
                                        {stat.change}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Demografi Section */}
            <section id="demografi" className="py-3 scroll-mt-4">
                <div className="max-w-screen-xl mx-auto px-2 sm:px-2 lg:px-2">
                    {/* Section Header */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-2 py-1.5  text-xl font-medium mb-3">
                                <Users className="w-3 h-3" />
                                Demografi Penduduk
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">Data Kependudukan Desa</h2>
                            <p className="text-gray-600 mt-2">Statistik penduduk berdasarkan jenis kelamin, usia, pendidikan, dan pekerjaan.</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="inline-flex items-center gap-2 px-2 py-2 bg-white border border-gray-200  text-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                <Calendar className="w-3 h-3" />
                                Update: Jan 2024
                            </button>
                            <button className="inline-flex items-center gap-2 px-2 py-2 bg-indigo-600  text-xl font-medium text-white hover:bg-indigo-700 transition-colors">
                                <Download className="w-3 h-3" />
                                Unduh Data
                            </button>
                        </div>
                    </div>

                    {/* Summary Table */}
                    <div className="mb-5">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-600" />
                            Ringkasan Data Penduduk
                        </h3>
                        <Suspense fallback={<ChartLoading />}>
                            <DemographyTable />
                        </Suspense>
                    </div>

                    {/* Charts Grid */}
                    <div className="grid lg:grid-cols-2 gap-4">
                        {/* Gender Chart */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <PieChart className="w-3.5 h-3.5 text-indigo-600" />
                                Komposisi Jenis Kelamin
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <GenderPieChart />
                            </Suspense>
                        </div>

                        {/* Age Chart */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
                                Distribusi Usia
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <AgeBarChart />
                            </Suspense>
                        </div>

                        {/* Education Chart */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
                                Tingkat Pendidikan
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <EducationChart />
                            </Suspense>
                        </div>

                        {/* Occupation Chart */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <BarChart3 className="w-3.5 h-3.5 text-emerald-600" />
                                Jenis Pekerjaan
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <OccupationChart />
                            </Suspense>
                        </div>
                    </div>
                </div>
            </section>

            {/* APBDes Section */}
            <section id="apbdes" className="py-3 bg-gradient-to-br from-emerald-50 to-teal-50 scroll-mt-4">
                <div className="max-w-screen-xl mx-auto px-2 sm:px-2 lg:px-2">
                    {/* Section Header */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-2 py-1.5  text-xl font-medium mb-3">
                                <Wallet className="w-3 h-3" />
                                APBDes
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">Anggaran Pendapatan & Belanja Desa</h2>
                            <p className="text-gray-600 mt-2">Transparansi pengelolaan keuangan desa tahun anggaran 2024.</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="inline-flex items-center gap-2 px-2 py-2 bg-white border border-gray-200  text-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                <Calendar className="w-3 h-3" />
                                TA 2024
                            </button>
                            <button className="inline-flex items-center gap-2 px-2 py-2 bg-emerald-600  text-xl font-medium text-white hover:bg-emerald-700 transition-colors">
                                <Download className="w-3 h-3" />
                                Unduh Laporan
                            </button>
                        </div>
                    </div>

                    {/* Charts Grid */}
                    <div className="grid lg:grid-cols-2 gap-4 mb-5">
                        {/* Pendapatan Chart */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <PieChart className="w-3.5 h-3.5 text-emerald-600" />
                                Komposisi Pendapatan
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <PendapatanPieChart />
                            </Suspense>
                        </div>

                        {/* Belanja Chart */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
                                Alokasi Belanja per Bidang
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <BelanjaBarChart />
                            </Suspense>
                        </div>
                    </div>

                    {/* Trend Chart */}
                    <div className="bg-white  p-2 shadow-lg border border-gray-100 mb-5">
                        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
                            Trend APBDes 5 Tahun Terakhir (dalam Juta Rupiah)
                        </h3>
                        <Suspense fallback={<ChartLoading />}>
                            <TrendAreaChart />
                        </Suspense>
                    </div>

                    {/* APBDes Tables */}
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                            Detail Anggaran
                        </h3>
                        <Suspense fallback={<ChartLoading />}>
                            <APBDesTable />
                        </Suspense>
                    </div>
                </div>
            </section>

            {/* Bansos Section */}
            <section id="bansos" className="py-3 scroll-mt-4">
                <div className="max-w-screen-xl mx-auto px-2 sm:px-2 lg:px-2">
                    {/* Section Header */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-2 py-1.5  text-xl font-medium mb-3">
                                <HandHeart className="w-3 h-3" />
                                Bantuan Sosial
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">Program Bantuan Sosial</h2>
                            <p className="text-gray-600 mt-2">Data penerima berbagai program bantuan sosial dari pemerintah pusat dan daerah.</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="inline-flex items-center gap-2 px-2 py-2 bg-white border border-gray-200  text-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                <Calendar className="w-3 h-3" />
                                Periode: 2024
                            </button>
                            <button className="inline-flex items-center gap-2 px-2 py-2 bg-orange-500  text-xl font-medium text-white hover:bg-orange-600 transition-colors">
                                <Download className="w-3 h-3" />
                                Unduh Data
                            </button>
                        </div>
                    </div>

                    {/* Charts Grid */}
                    <div className="grid lg:grid-cols-2 gap-4 mb-5">
                        {/* Jenis Bansos Chart */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <PieChart className="w-3.5 h-3.5 text-orange-600" />
                                Jumlah Penerima per Jenis Bantuan
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <JenisBansosPieChart />
                            </Suspense>
                        </div>

                        {/* Distribusi per Dusun */}
                        <div className="bg-white  p-2 shadow-lg border border-gray-100">
                            <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <BarChart3 className="w-3.5 h-3.5 text-cyan-600" />
                                Distribusi Penerima per Dusun
                            </h3>
                            <Suspense fallback={<ChartLoading />}>
                                <DistribusiDusunChart />
                            </Suspense>
                        </div>
                    </div>

                    {/* Trend Penerima */}
                    <div className="bg-white  p-2 shadow-lg border border-gray-100 mb-5">
                        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
                            Trend Jumlah Penerima Sepanjang 2024
                        </h3>
                        <Suspense fallback={<ChartLoading />}>
                            <TrendPenerimaChart />
                        </Suspense>
                    </div>

                    {/* Bansos Tables */}
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FileSpreadsheet className="w-3.5 h-3.5 text-orange-600" />
                            Detail Program Bantuan Sosial
                        </h3>
                        <Suspense fallback={<ChartLoading />}>
                            <BansosTable />
                        </Suspense>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-3 bg-gradient-to-r from-indigo-600 to-purple-700">
                <div className="max-w-4xl mx-auto px-2 sm:px-2 lg:px-2 text-center">
                    <h2 className="text-xl font-bold text-white mb-4">Butuh Informasi Lebih Lanjut?</h2>
                    <p className="text-indigo-200 mb-4 max-w-2xl mx-auto">
                        Hubungi kantor desa untuk mendapatkan data yang lebih detail atau jika Anda memiliki
                        pertanyaan terkait statistik desa.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/layanan"
                            className="inline-flex items-center gap-2 bg-white text-indigo-700 px-2 py-2  font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all"
                        >
                            Ajukan Layanan
                            <ArrowRight className="w-3 h-3" />
                        </Link>
                        <Link
                            href="/profil-desa"
                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-2 py-2  font-semibold hover:bg-white/20 transition-all"
                        >
                            Profil Desa
                            <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}












