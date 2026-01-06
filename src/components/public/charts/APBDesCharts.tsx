'use client'

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'

// Data APBDes 2024
const pendapatanData = [
    { name: 'Dana Desa (DD)', value: 850000000, fill: '#4F46E5' },
    { name: 'Alokasi Dana Desa (ADD)', value: 425000000, fill: '#10B981' },
    { name: 'Bagi Hasil Pajak', value: 125000000, fill: '#F59E0B' },
    { name: 'PADes', value: 75000000, fill: '#EC4899' },
    { name: 'Bantuan Provinsi', value: 150000000, fill: '#8B5CF6' }
]

const belanjaData = [
    { kategori: 'Penyelenggaraan Pemerintahan', jumlah: 345000000, persen: 21.3 },
    { kategori: 'Pembangunan Desa', jumlah: 687000000, persen: 42.4 },
    { kategori: 'Pembinaan Masyarakat', jumlah: 245000000, persen: 15.1 },
    { kategori: 'Pemberdayaan Masyarakat', jumlah: 298000000, persen: 18.4 },
    { kategori: 'Penanggulangan Bencana', jumlah: 45000000, persen: 2.8 }
]

const trendData = [
    { tahun: '2020', pendapatan: 1200, belanja: 1150 },
    { tahun: '2021', pendapatan: 1350, belanja: 1280 },
    { tahun: '2022', pendapatan: 1480, belanja: 1420 },
    { tahun: '2023', pendapatan: 1550, belanja: 1510 },
    { tahun: '2024', pendapatan: 1625, belanja: 1620 }
]

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6']

interface CustomTooltipProps {
    active?: boolean
    payload?: { value: number; name: string; dataKey?: string }[]
    label?: string
}

const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value)
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-2  shadow-lg border border-gray-100">
                <p className="font-semibold text-gray-900 mb-1">{label || payload[0].name}</p>
                {payload.map((item, index) => (
                    <p key={index} className="text-xl" style={{ color: COLORS[index % COLORS.length] }}>
                        {item.dataKey || item.name}: {formatRupiah(item.value * (item.dataKey ? 1000000 : 1))}
                    </p>
                ))}
            </div>
        )
    }
    return null
}

export function PendapatanPieChart() {
    const total = pendapatanData.reduce((sum, item) => sum + item.value, 0)

    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={pendapatanData}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={110}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ percent }) => `${((percent || 0) * 100).toFixed(1)}%`}
                    >
                        {pendapatanData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) => [formatRupiah(Number(value || 0)), 'Jumlah']}
                    />
                    <Legend
                        layout="vertical"
                        align="right"
                        verticalAlign="middle"
                        formatter={(value) => <span className="text-xl text-gray-700">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
            <div className="text-center -mt-4">
                <p className="text-xl text-gray-500">Total Pendapatan</p>
                <p className="text-xl font-bold text-indigo-600">{formatRupiah(total)}</p>
            </div>
        </div>
    )
}

export function BelanjaBarChart() {
    return (
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={belanjaData}
                    layout="vertical"
                    margin={{ left: 20, right: 40, top: 10, bottom: 10 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis
                        type="number"
                        tick={{ fill: '#6B7280', fontSize: 11 }}
                        tickFormatter={(value) => `${(value / 1000000).toFixed(0)}jt`}
                    />
                    <YAxis
                        dataKey="kategori"
                        type="category"
                        width={140}
                        tick={{ fill: '#374151', fontSize: 11 }}
                    />
                    <Tooltip
                        formatter={(value) => [formatRupiah(Number(value || 0)), 'Anggaran']}
                        labelFormatter={(label) => label}
                    />
                    <Bar dataKey="jumlah" radius={[0, 8, 8, 0]}>
                        {belanjaData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export function TrendAreaChart() {
    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ left: 10, right: 30, top: 20, bottom: 10 }}>
                    <defs>
                        <linearGradient id="colorPendapatan" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorBelanja" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="tahun" tick={{ fill: '#374151', fontSize: 12 }} />
                    <YAxis
                        tick={{ fill: '#6B7280', fontSize: 11 }}
                        tickFormatter={(value) => `${value}jt`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Area
                        type="monotone"
                        dataKey="pendapatan"
                        stroke="#4F46E5"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorPendapatan)"
                        name="Pendapatan"
                    />
                    <Area
                        type="monotone"
                        dataKey="belanja"
                        stroke="#10B981"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorBelanja)"
                        name="Belanja"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

export function APBDesTable() {
    const dataRingkasan = [
        { item: 'Total Pendapatan', nilai: 1625000000, keterangan: 'DD + ADD + PADes + Lainnya' },
        { item: 'Total Belanja', nilai: 1620000000, keterangan: 'Seluruh Pengeluaran' },
        { item: 'Surplus/Defisit', nilai: 5000000, keterangan: 'Selisih Pendapatan - Belanja' }
    ]

    return (
        <div className="space-y-6">
            {/* Ringkasan APBDes */}
            <div className="overflow-hidden  border border-gray-200">
                <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-2 py-2">
                    <h4 className="font-semibold text-white">Ringkasan APBDes 2024</h4>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-2 py-2 text-left text-base font-semibold text-gray-600 uppercase">Item</th>
                            <th className="px-2 py-2 text-right text-base font-semibold text-gray-600 uppercase">Nilai</th>
                            <th className="px-2 py-2 text-left text-base font-semibold text-gray-600 uppercase">Keterangan</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                        {dataRingkasan.map((item, index) => (
                            <tr key={index} className="hover:bg-emerald-50 transition-colors">
                                <td className="px-2 py-2 whitespace-nowrap font-medium text-gray-900">{item.item}</td>
                                <td className={`px-2 py-2 whitespace-nowrap text-right font-bold ${item.nilai >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                    {formatRupiah(item.nilai)}
                                </td>
                                <td className="px-2 py-2 text-xl text-gray-500">{item.keterangan}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Detail Belanja */}
            <div className="overflow-hidden  border border-gray-200">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-2 py-2">
                    <h4 className="font-semibold text-white">Detail Belanja per Bidang</h4>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-2 py-2 text-left text-base font-semibold text-gray-600 uppercase">Bidang</th>
                            <th className="px-2 py-2 text-right text-base font-semibold text-gray-600 uppercase">Anggaran</th>
                            <th className="px-2 py-2 text-right text-base font-semibold text-gray-600 uppercase">Persentase</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                        {belanjaData.map((item, index) => (
                            <tr key={index} className="hover:bg-purple-50 transition-colors">
                                <td className="px-2 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 " style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                        <span className="font-medium text-gray-900">{item.kategori}</span>
                                    </div>
                                </td>
                                <td className="px-2 py-2 whitespace-nowrap text-right font-semibold text-gray-700">
                                    {formatRupiah(item.jumlah)}
                                </td>
                                <td className="px-2 py-2 whitespace-nowrap text-right">
                                    <span className="inline-flex items-center px-2.5 py-0.5  text-base font-medium bg-indigo-100 text-indigo-800">
                                        {item.persen}%
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}









