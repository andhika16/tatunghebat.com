'use client';

import React from 'react';
import { useToastStore, type Toast } from '@/src/stores/toastStore';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';

// ================================================================
// Toast Item Component
// ================================================================

interface ToastItemProps {
    toast: Toast;
}

function ToastItem({ toast }: ToastItemProps) {
    const { hideToast } = useToastStore();

    const icons = {
        success: <CheckCircle2 className="w-5 h-5" />,
        error: <XCircle className="w-5 h-5" />,
        warning: <AlertTriangle className="w-5 h-5" />,
        info: <Info className="w-5 h-5" />,
    };

    const colors = {
        success: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200',
        error: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-200',
        info: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-200',
    };

    const iconColors = {
        success: 'text-green-600 dark:text-green-400',
        error: 'text-red-600 dark:text-red-400',
        warning: 'text-yellow-600 dark:text-yellow-400',
        info: 'text-blue-600 dark:text-blue-400',
    };

    return (
        <div
            className={`flex items-start space-x-3 p-4 rounded-xl border shadow-lg backdrop-blur-sm ${colors[toast.type]} animate-slideIn`}
            role="alert"
        >
            <div className={iconColors[toast.type]}>
                {icons[toast.type]}
            </div>

            <p className="flex-1 text-sm font-medium leading-relaxed">
                {toast.message}
            </p>

            <button
                onClick={() => hideToast(toast.id)}
                className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
                aria-label="Close"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
}

// ================================================================
// Toast Container Component
// ================================================================

export default function ToastContainer() {
    const { toasts } = useToastStore();

    if (toasts.length === 0) return null;

    return (
        <div className="fixed top-4 right-4 z-50 space-y-3 max-w-md w-full pointer-events-none">
            <div className="space-y-3 pointer-events-auto">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} />
                ))}
            </div>
        </div>
    );
}
