'use client'

import { useMemo, useState } from 'react'
import DataToolbar, { FilterOption } from './DataToolbar'

interface StatConfig {
    label: string
    getValue: (items: any[]) => number | string
    colorClass?: string
    bgClass?: string
    borderClass?: string
}

interface AdminDataTableProps<T> {
    initialData: T[]
    searchKeys: (keyof T)[]
    searchPlaceholder?: string
    filterLabel?: string
    filterOptions?: FilterOption<any>[]
    filterKey?: keyof T
    statsConfig?: StatConfig[]
    addHref?: string
    addLabel?: string
    renderItem: (item: T) => React.ReactNode
    emptyMessage?: string
}

export default function AdminDataTable<T>({
    initialData,
    searchKeys,
    searchPlaceholder = "Cari data...",
    filterLabel = "Filter",
    filterOptions = [],
    filterKey,
    statsConfig = [],
    addHref,
    addLabel,
    renderItem,
    emptyMessage = "Belum ada data yang cocok dengan filter."
}: AdminDataTableProps<T>) {
    const [items, setItems] = useState<T[]>(initialData)
    const [query, setQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState<any>(filterOptions[0]?.value || 'ALL')

    const filteredData = useMemo(() => {
        return items.filter((item: any) => {
            // Search Logic
            const q = query.toLowerCase()
            const matchText = searchKeys.some(key => {
                const value = item[key]
                return value && String(value).toLowerCase().includes(q)
            })

            // Filter Logic
            const matchFilter =
                !filterKey ||
                activeFilter === 'ALL' ||
                item[filterKey] === activeFilter ||
                (typeof item[filterKey] === 'boolean' &&
                    ((activeFilter === 'PUBLISHED' && item[filterKey] === true) ||
                        (activeFilter === 'DRAFT' && item[filterKey] === false) ||
                        (activeFilter === 'IMPORTANT' && item[filterKey] === true) ||
                        (activeFilter === 'NORMAL' && item[filterKey] === false)))

            return matchText && matchFilter
        })
    }, [items, query, activeFilter, searchKeys, filterKey])

    return (
        <div className="space-y-4">
            {/* Toolbar */}
            <DataToolbar
                searchValue={query}
                onSearchChange={setQuery}
                searchPlaceholder={searchPlaceholder}
                filterLabel={filterLabel}
                filterOptions={filterOptions}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                addHref={addHref}
                addLabel={addLabel}
            />

            {/* Stats */}
            {statsConfig.length > 0 && (
                <div className={`grid grid-cols-2 md:grid-cols-${Math.min(statsConfig.length, 4)} gap-4`}>
                    {statsConfig.map((stat, i) => (
                        <div
                            key={i}
                            className={`rounded-xl border p-4 ${stat.bgClass || 'bg-white'} ${stat.borderClass || 'border-slate-200'}`}
                        >
                            <div className={`text-2xl font-bold ${stat.colorClass || 'text-slate-900'}`}>
                                {stat.getValue(items)}
                            </div>
                            <div className={`text-xs ${stat.colorClass?.replace('700', '600') || 'text-slate-500'}`}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Data List Container */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {filteredData.length === 0 ? (
                    <div className="px-6 py-10 text-center text-sm text-slate-500">
                        {emptyMessage}
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {filteredData.map((item, index) => (
                            <div key={index}>
                                {renderItem(item)}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
