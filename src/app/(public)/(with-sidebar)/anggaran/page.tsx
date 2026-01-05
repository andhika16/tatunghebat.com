import { Wallet, TrendingUp, TrendingDown, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function AnggaranPage() {
    const budgetData = {
        year: 2025,
        totalIncome: 2450000000,
        totalExpense: 2380000000,
        incomeBreakdown: [
            { label: 'Dana Desa (DD)', value: 1200000000, color: 'bg-blue-500' },
            { label: 'Alokasi Dana Desa (ADD)', value: 850000000, color: 'bg-indigo-500' },
            { label: 'Pendapatan Asli Desa (PADes)', value: 250000000, color: 'bg-emerald-500' },
            { label: 'Bantuan Keuangan Provinsi', value: 150000000, color: 'bg-purple-500' },
        ],
        expenseBreakdown: [
            { label: 'Pembangunan Desa', value: 1100000000, color: 'bg-orange-500' },
            { label: 'Penyelenggaraan Pemerintahan', value: 750000000, color: 'bg-blue-500' },
            { label: 'Pembinaan Kemasyarakatan', value: 300000000, color: 'bg-emerald-500' },
            { label: 'Pemberdayaan Masyarakat', value: 230000000, color: 'bg-indigo-500' },
        ]
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(value)
    }

    return (
        <div className="space-y-10">
            <div className="border-b border-gray-100 pb-6">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                        <Wallet className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Transparansi Anggaran (APBDes)</h1>
                </div>
                <p className="text-gray-600">Laporan realisasi dan rencana Anggaran Pendapatan dan Belanja Desa Tatung Tahun {budgetData.year}.</p>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 rounded-2xl">
                            <TrendingUp className="w-6 h-6 text-blue-600" />
                        </div>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">PENDAPATAN</span>
                    </div>
                    <div className="text-3xl font-black text-gray-900 mb-1">{formatCurrency(budgetData.totalIncome)}</div>
                    <p className="text-sm text-gray-500">Total rencana pendapatan desa</p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-orange-50 rounded-2xl">
                            <TrendingDown className="w-6 h-6 text-orange-600" />
                        </div>
                        <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">BELANJA</span>
                    </div>
                    <div className="text-3xl font-black text-gray-900 mb-1">{formatCurrency(budgetData.totalExpense)}</div>
                    <p className="text-sm text-gray-500">Total rencana pengeluaran desa</p>
                </div>
            </div>

            {/* Income Breakdown */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                    <PieChart className="w-6 h-6 text-indigo-600" />
                    <h2 className="text-xl font-bold text-gray-900">Rincian Pendapatan</h2>
                </div>

                <div className="space-y-6">
                    {budgetData.incomeBreakdown.map((item, i) => (
                        <div key={i} className="space-y-2">
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                                <span className="text-sm font-bold text-gray-900">{formatCurrency(item.value)}</span>
                            </div>
                            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${item.color} transition-all duration-1000`}
                                    style={{ width: `${(item.value / budgetData.totalIncome) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Expense Breakdown */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                    <TrendingDown className="w-6 h-6 text-orange-600" />
                    <h2 className="text-xl font-bold text-gray-900">Rincian Belanja</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {budgetData.expenseBreakdown.map((item, i) => (
                        <div key={i} className="flex gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-100 group hover:bg-white hover:shadow-md transition-all duration-300">
                            <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center text-white shrink-0`}>
                                <ArrowUpRight className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{item.label}</div>
                                <div className="text-lg font-bold text-gray-900">{formatCurrency(item.value)}</div>
                                <div className="text-xs text-gray-500 mt-1">
                                    {((item.value / budgetData.totalExpense) * 100).toFixed(1)}% dari total belanja
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Info Box */}
            <div className="bg-indigo-600 p-8 rounded-3xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2">Transparansi Adalah Kunci</h3>
                    <p className="text-indigo-100 leading-relaxed">
                        Pemerintah Desa Tatung berkomitmen untuk selalu terbuka dalam pengelolaan dana desa.
                        Warga dapat memantau setiap rupiah yang digunakan untuk pembangunan dan pemberdayaan masyarakat.
                    </p>
                </div>
            </div>
        </div>
    )
}
