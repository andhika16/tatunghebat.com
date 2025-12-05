'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { Search, Filter, Plus } from 'lucide-react'

// Filter option type
export interface FilterOption<T extends string> {
    value: T
    label: string
    icon?: ReactNode
}

// Props interface
interface DataToolbarProps<T extends string> {
    // Search
    searchValue: string
    onSearchChange: (value: string) => void
    searchPlaceholder?: string

    // Filter
    filterLabel?: string
    filterOptions: FilterOption<T>[]
    activeFilter: T
    onFilterChange: (value: T) => void

    // Add button
    addHref?: string
    addLabel?: string

    // Custom action (optional, alternative to addHref)
    customAction?: ReactNode
}

export default function DataToolbar<T extends string>({
    searchValue,
    onSearchChange,
    searchPlaceholder = 'Cari...',
    filterLabel = 'Filter',
    filterOptions,
    activeFilter,
    onFilterChange,
    addHref,
    addLabel = 'Tambah',
    customAction,
}: DataToolbarProps<T>) {
    return (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Filter Section */}
            <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {filterLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                    {filterOptions.map((option) => {
                        const isActive = activeFilter === option.value
                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => onFilterChange(option.value)}
                                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-all ${isActive
                                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                                    }`}
                            >
                                {option.icon && (
                                    <span className="mr-1">{option.icon}</span>
                                )}
                                {option.label}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Search & Add Section */}
            <div className="flex gap-2">
                <div className="relative w-full md:w-64">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        value={searchValue}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                {customAction ? (
                    customAction
                ) : addHref ? (
                    <Link
                        href={addHref}
                        className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md"
                    >
                        <Plus className="mr-1.5 h-4 w-4" />
                        {addLabel}
                    </Link>
                ) : null}
            </div>
        </div>
    )
}

// Pre-built filter configurations
export const GENDER_FILTER_OPTIONS: FilterOption<'ALL' | 'LAKI_LAKI' | 'PEREMPUAN'>[] = [
    { value: 'ALL', label: 'Semua', icon: <Filter className="h-3 w-3" /> },
    { value: 'LAKI_LAKI', label: 'Laki-laki' },
    { value: 'PEREMPUAN', label: 'Perempuan' },
]

export const STATUS_FILTER_OPTIONS: FilterOption<'ALL' | 'MENUNGGU' | 'DIPROSES' | 'SELESAI' | 'DITOLAK'>[] = [
    { value: 'ALL', label: 'Semua', icon: <Filter className="h-3 w-3" /> },
    { value: 'MENUNGGU', label: 'Menunggu' },
    { value: 'DIPROSES', label: 'Diproses' },
    { value: 'SELESAI', label: 'Selesai' },
    { value: 'DITOLAK', label: 'Ditolak' },
]
