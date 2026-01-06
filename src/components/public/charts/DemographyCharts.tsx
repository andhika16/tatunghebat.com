'use client'

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Data Demografi
const genderData = [
    { name: 'Laki-laki', value: 1745, fill: '#4F46E5' },
    { name: 'Perempuan', value: 1707, fill: '#EC4899' }
]

const ageData = [
    { range: '0-5 tahun', jumlah: 245, fill: '#F59E0B' },
    { range: '6-17 tahun', jumlah: 512, fill: '#3B82F6' },
    { range: '18-30 tahun', jumlah: 687, fill: '#10B981' },
    { range: '31-45 tahun', jumlah: 824, fill: '#8B5CF6' },
    { range: '46-60 tahun', jumlah: 698, fill: '#EF4444' },
    { range: '>60 tahun', jumlah: 486, fill: '#6366F1' }
]

const educationData = [
    { name: 'Tidak Sekolah', value: 125 },
    { name: 'SD', value: 487 },
    { name: 'SMP', value: 612 },
    { name: 'SMA/SMK', value: 1145 },
    { name: 'D3/S1', value: 892 },
    { name: 'S2/S3', value: 191 }
]

const occupationData = [
    { pekerjaan: 'Petani', jumlah: 687 },
    { pekerjaan: 'Pedagang', jumlah: 423 },
    { pekerjaan: 'PNS', jumlah: 156 },
    { pekerjaan: 'Swasta', jumlah: 512 },
    { pekerjaan: 'Wiraswasta', jumlah: 398 },
    { pekerjaan: 'Buruh', jumlah: 234 },
    { pekerjaan: 'Lainnya', jumlah: 1042 }
]

const COLORS = ['#4F46E5', '#EC4899', '#F59E0B', '#10B981', '#8B5CF6', '#EF4444']

interface CustomTooltipProps {
    active?: boolean
    payload?: { value: number; name: string }[]
    label?: string
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-2  shadow-lg border border-gray-100">
                <p className="font-semibold text-gray-900">{label || payload[0].name}</p>
                <p className="text-indigo-600 font-medium">{payload[0].value.toLocaleString('id-ID')} jiwa</p>
            </div>
        )
    }
    return null
}

export function GenderPieChart() {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={genderData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                        labelLine={false}
                    >
                        {genderData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}

export function AgeBarChart() {
    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ageData} layout="vertical" margin={{ left: 20, right: 30, top: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis dataKey="range" type="category" width={80} tick={{ fill: '#374151', fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="jumlah" radius={[0, 8, 8, 0]}>
                        {ageData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export function EducationChart() {
    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={educationData} margin={{ left: 10, right: 30, top: 20, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis
                        dataKey="name"
                        tick={{ fill: '#374151', fontSize: 11 }}
                        angle={-20}
                        textAnchor="end"
                        height={60}
                    />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill="#8B5CF6" radius={[8, 8, 0, 0]} name="Jumlah" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export function OccupationChart() {
    return (
        <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={occupationData} margin={{ left: 10, right: 30, top: 20, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis
                        dataKey="pekerjaan"
                        tick={{ fill: '#374151', fontSize: 11 }}
                        angle={-20}
                        textAnchor="end"
                        height={60}
                    />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="jumlah" fill="#10B981" radius={[8, 8, 0, 0]} name="Jumlah" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

// Tabel Demografi
export function DemographyTable() {
    const summaryData = [
        { kategori: 'Total Penduduk', value: '3.452 jiwa', icon: '👥' },
        { kategori: 'Jumlah KK', value: '1.127 KK', icon: '🏠' },
        { kategori: 'Laki-laki', value: '1.745 jiwa (50.5%)', icon: '👨' },
        { kategori: 'Perempuan', value: '1.707 jiwa (49.5%)', icon: '👩' },
        { kategori: 'Usia Produktif', value: '2.209 jiwa (64%)', icon: '💼' },
        { kategori: 'Lansia', value: '486 jiwa (14%)', icon: '🧓' }
    ]

    return (
        <div className="overflow-hidden  border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-indigo-600 to-purple-600">
                    <tr>
                        <th className="px-2 py-2 text-left text-xl font-semibold text-white">Kategori</th>
                        <th className="px-2 py-2 text-right text-xl font-semibold text-white">Data</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                    {summaryData.map((item, index) => (
                        <tr key={index} className="hover:bg-indigo-50 transition-colors">
                            <td className="px-2 py-2 whitespace-nowrap">
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="font-medium text-gray-900">{item.kategori}</span>
                                </div>
                            </td>
                            <td className="px-2 py-2 whitespace-nowrap text-right font-semibold text-indigo-600">
                                {item.value}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}









