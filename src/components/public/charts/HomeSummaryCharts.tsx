'use client'

import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Data ringkas untuk homepage
const genderData = [
    { name: 'Laki-laki', value: 1745, fill: '#4F46E5' },
    { name: 'Perempuan', value: 1707, fill: '#EC4899' }
]

const apbdesData = [
    { kategori: 'Pemerintahan', jumlah: 345 },
    { kategori: 'Pembangunan', jumlah: 687 },
    { kategori: 'Pembinaan', jumlah: 245 },
    { kategori: 'Pemberdayaan', jumlah: 298 }
]

const bansosData = [
    { name: 'PKH', value: 245, fill: '#4F46E5' },
    { name: 'BPNT', value: 412, fill: '#10B981' },
    { name: 'BLT DD', value: 156, fill: '#F59E0B' },
    { name: 'BST', value: 178, fill: '#EC4899' }
]

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6']

export function MiniGenderChart() {
    return (
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={genderData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {genderData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) => [`${Number(value || 0).toLocaleString('id-ID')} jiwa`, '']}
                        contentStyle={{
                            background: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 -mt-2">
                {genderData.map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-base">
                        <div className="w-2.5 h-2.5 " style={{ backgroundColor: item.fill }}></div>
                        <span className="text-gray-600">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export function MiniAPBDesChart() {
    return (
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={apbdesData} layout="vertical" margin={{ left: 0, right: 10, top: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis
                        dataKey="kategori"
                        type="category"
                        width={90}
                        tick={{ fill: '#374151', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        formatter={(value) => [`Rp ${value} Jt`, 'Anggaran']}
                        contentStyle={{
                            background: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                    />
                    <Bar dataKey="jumlah" radius={[0, 6, 6, 0]}>
                        {apbdesData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export function MiniBansosChart() {
    return (
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={bansosData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                    >
                        {bansosData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) => [`${value} KPM`, '']}
                        contentStyle={{
                            background: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 -mt-2">
                {bansosData.map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-base">
                        <div className="w-2.5 h-2.5 " style={{ backgroundColor: item.fill }}></div>
                        <span className="text-gray-600">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}







