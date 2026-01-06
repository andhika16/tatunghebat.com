'use client'

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

// Data Bansos
const jenisBansosData = [
    { name: 'PKH', value: 245, fill: '#4F46E5', nominal: 2700000 },
    { name: 'BPNT/Sembako', value: 412, fill: '#10B981', nominal: 200000 },
    { name: 'BLT Dana Desa', value: 156, fill: '#F59E0B', nominal: 300000 },
    { name: 'BST Kemensos', value: 178, fill: '#EC4899', nominal: 600000 },
    { name: 'PBI JKN', value: 523, fill: '#8B5CF6', nominal: 42000 }
]

const distributionByDusun = [
    { dusun: 'Dusun Krajan', pkh: 65, bpnt: 98, blt: 45, bst: 52 },
    { dusun: 'Dusun Winong', pkh: 58, bpnt: 87, blt: 38, bst: 41 },
    { dusun: 'Dusun Ngepoh', pkh: 72, bpnt: 112, blt: 42, bst: 48 },
    { dusun: 'Dusun Sidorejo', pkh: 50, bpnt: 115, blt: 31, bst: 37 }
]

const trendPenerimaData = [
    { bulan: 'Jan', penerima: 856 },
    { bulan: 'Feb', penerima: 878 },
    { bulan: 'Mar', penerima: 912 },
    { bulan: 'Apr', penerima: 925 },
    { bulan: 'Mei', penerima: 943 },
    { bulan: 'Jun', penerima: 967 },
    { bulan: 'Jul', penerima: 989 },
    { bulan: 'Ags', penerima: 1012 },
    { bulan: 'Sep', penerima: 1034 },
    { bulan: 'Okt', penerima: 1056 },
    { bulan: 'Nov', penerima: 1078 },
    { bulan: 'Des', penerima: 1091 }
]

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6']

const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value)
}

export function JenisBansosPieChart() {
    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={jenisBansosData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                    >
                        {jenisBansosData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value, name, props) => {
                            const v = Number(value || 0)
                            const nominal = props?.payload?.nominal || 0
                            return [`${v} KPM (${formatRupiah(nominal)}/bulan)`, String(name)]
                        }}
                    />
                    <Legend
                        layout="horizontal"
                        align="center"
                        verticalAlign="bottom"
                        formatter={(value) => <span className="text-xl text-gray-700">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}

export function DistribusiDusunChart() {
    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={distributionByDusun}
                    margin={{ left: 10, right: 20, top: 20, bottom: 30 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis
                        dataKey="dusun"
                        tick={{ fill: '#374151', fontSize: 11 }}
                        angle={-15}
                        textAnchor="end"
                        height={60}
                    />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="pkh" name="PKH" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="bpnt" name="BPNT" fill="#10B981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="blt" name="BLT DD" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="bst" name="BST" fill="#EC4899" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export function TrendPenerimaChart() {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendPenerimaData} margin={{ left: 10, right: 30, top: 20, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="bulan" tick={{ fill: '#374151', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} domain={[800, 1200]} />
                    <Tooltip
                        formatter={(value) => [Number(value || 0).toLocaleString('id-ID') + ' KPM', 'Total Penerima']}
                    />
                    <Line
                        type="monotone"
                        dataKey="penerima"
                        stroke="#4F46E5"
                        strokeWidth={3}
                        dot={{ fill: '#4F46E5', strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, fill: '#4F46E5' }}
                        name="Penerima"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}

export function BansosTable() {
    return (
        <div className="space-y-6">
            {/* Tabel Jenis Bansos */}
            <div className="overflow-hidden  border border-gray-200">
                <div className="bg-gradient-to-r from-orange-500 to-rose-500 px-2 py-2">
                    <h4 className="font-semibold text-white">Jenis Bantuan Sosial 2024</h4>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-2 py-2 text-left text-base font-semibold text-gray-600 uppercase">Jenis Bantuan</th>
                            <th className="px-2 py-2 text-center text-base font-semibold text-gray-600 uppercase">Jumlah KPM</th>
                            <th className="px-2 py-2 text-right text-base font-semibold text-gray-600 uppercase">Nominal/Bulan</th>
                            <th className="px-2 py-2 text-left text-base font-semibold text-gray-600 uppercase">Sumber</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                        {jenisBansosData.map((item, index) => (
                            <tr key={index} className="hover:bg-orange-50 transition-colors">
                                <td className="px-2 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 " style={{ backgroundColor: item.fill }}></div>
                                        <span className="font-medium text-gray-900">{item.name}</span>
                                    </div>
                                </td>
                                <td className="px-2 py-2 whitespace-nowrap text-center">
                                    <span className="inline-flex items-center px-2 py-1  text-xl font-semibold bg-indigo-100 text-indigo-800">
                                        {item.value} KPM
                                    </span>
                                </td>
                                <td className="px-2 py-2 whitespace-nowrap text-right font-semibold text-emerald-600">
                                    {formatRupiah(item.nominal)}
                                </td>
                                <td className="px-2 py-2 text-xl text-gray-500">
                                    {item.name === 'PKH' && 'Kemensos'}
                                    {item.name === 'BPNT/Sembako' && 'Kemensos'}
                                    {item.name === 'BLT Dana Desa' && 'Dana Desa'}
                                    {item.name === 'BST Kemensos' && 'Kemensos'}
                                    {item.name === 'PBI JKN' && 'BPJS Kesehatan'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="bg-gray-50">
                        <tr>
                            <td className="px-2 py-2 font-bold text-gray-900" colSpan={1}>Total Penerima Unik</td>
                            <td className="px-2 py-2 text-center font-bold text-indigo-600">1.091 KPM</td>
                            <td className="px-2 py-2 text-right font-bold text-emerald-600" colSpan={2}>
                                ±{formatRupiah(1500000000)}/tahun
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Tabel Distribusi per Dusun */}
            <div className="overflow-hidden  border border-gray-200">
                <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-2 py-2">
                    <h4 className="font-semibold text-white">Distribusi Penerima per Dusun</h4>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-2 py-2 text-left text-base font-semibold text-gray-600 uppercase">Dusun</th>
                            <th className="px-2 py-2 text-center text-base font-semibold text-gray-600 uppercase">PKH</th>
                            <th className="px-2 py-2 text-center text-base font-semibold text-gray-600 uppercase">BPNT</th>
                            <th className="px-2 py-2 text-center text-base font-semibold text-gray-600 uppercase">BLT DD</th>
                            <th className="px-2 py-2 text-center text-base font-semibold text-gray-600 uppercase">BST</th>
                            <th className="px-2 py-2 text-center text-base font-semibold text-gray-600 uppercase">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                        {distributionByDusun.map((item, index) => (
                            <tr key={index} className="hover:bg-blue-50 transition-colors">
                                <td className="px-2 py-2 whitespace-nowrap font-medium text-gray-900">{item.dusun}</td>
                                <td className="px-2 py-2 text-center text-indigo-600 font-semibold">{item.pkh}</td>
                                <td className="px-2 py-2 text-center text-emerald-600 font-semibold">{item.bpnt}</td>
                                <td className="px-2 py-2 text-center text-amber-600 font-semibold">{item.blt}</td>
                                <td className="px-2 py-2 text-center text-rose-600 font-semibold">{item.bst}</td>
                                <td className="px-2 py-2 text-center">
                                    <span className="inline-flex items-center px-2.5 py-0.5  text-base font-bold bg-gray-800 text-white">
                                        {item.pkh + item.bpnt + item.blt + item.bst}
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








