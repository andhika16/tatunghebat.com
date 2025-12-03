'use client'

import { Clock } from 'lucide-react'

interface ActivityItemProps {
    title: string
    user: string
    time: string
    status: 'menunggu' | 'diproses' | 'selesai' | 'ditolak'
}

const STATUS_BADGES = {
    menunggu: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Menunggu' },
    diproses: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Diproses' },
    selesai: { bg: 'bg-green-100', text: 'text-green-700', label: 'Selesai' },
    ditolak: { bg: 'bg-red-100', text: 'text-red-700', label: 'Ditolak' }
} as const

export default function ActivityItem({ title, user, time, status }: ActivityItemProps) {
    const badge = STATUS_BADGES[status]

    return (
        <div className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-gray-100 group cursor-pointer">
            <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm truncate mb-1 group-hover:text-indigo-600">
                        {title}
                    </div>
                    <div className="text-xs text-gray-500 mb-2 truncate">
                        oleh {user}
                    </div>
                </div>
                <span className={`px-2.5 py-1 ${badge.bg} ${badge.text} rounded-full text-xs font-semibold`}>
                    {badge.label}
                </span>
            </div>
            <div className="flex items-center text-xs text-gray-400">
                <Clock className="w-3 h-3 mr-1" />
                <span>{time}</span>
            </div>
        </div>
    )
}
