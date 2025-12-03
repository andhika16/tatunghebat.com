'use client'

import { AlertCircle } from 'lucide-react'

interface ErrorMessageProps {
    message: string
    onRetry?: () => void
    className?: string
}

export default function ErrorMessage({ message, onRetry, className = '' }: ErrorMessageProps) {
    return (
        <div className={`bg-red-50 border border-red-200 rounded-2xl p-6 text-center ${className}`}>
            <div className="flex items-center justify-center mb-3">
                <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <div className="text-red-800 mb-4 font-medium">{message}</div>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-6 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
                >
                    Muat Ulang
                </button>
            )}
        </div>
    )
}
