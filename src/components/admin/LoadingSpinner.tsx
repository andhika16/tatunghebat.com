'use client'

interface LoadingSpinnerProps {
    message?: string
    size?: 'sm' | 'md' | 'lg'
    fullScreen?: boolean
}

const sizeClasses = {
    sm: 'w-8 h-8 border-2',
    md: 'w-12 h-12 border-4',
    lg: 'w-16 h-16 border-4'
}

export default function LoadingSpinner({
    message = 'Memuat...',
    size = 'md',
    fullScreen = false
}: LoadingSpinnerProps) {
    const content = (
        <div className="text-center">
            <div className={`${sizeClasses[size]} border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4`} />
            {message && <p className="text-gray-600">{message}</p>}
        </div>
    )

    if (fullScreen) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 flex items-center justify-center">
                {content}
            </div>
        )
    }

    return content
}
