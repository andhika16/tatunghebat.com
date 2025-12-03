'use client';

import { create } from 'zustand';

// ================================================================
// Types
// ================================================================

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
    id: string;
    type: ToastType;
    message: string;
    duration?: number;
}

interface ToastState {
    toasts: Toast[];
    showToast: (type: ToastType, message: string, duration?: number) => void;
    hideToast: (id: string) => void;
    success: (message: string, duration?: number) => void;
    error: (message: string, duration?: number) => void;
    warning: (message: string, duration?: number) => void;
    info: (message: string, duration?: number) => void;
}

// ================================================================
// Store
// ================================================================

export const useToastStore = create<ToastState>((set, get) => ({
    toasts: [],

    showToast: (type: ToastType, message: string, duration: number = 5000) => {
        const id = Math.random().toString(36).substring(7);

        const newToast: Toast = {
            id,
            type,
            message,
            duration,
        };

        set((state) => ({
            toasts: [...state.toasts, newToast],
        }));

        // Auto remove after duration
        if (duration > 0) {
            setTimeout(() => {
                get().hideToast(id);
            }, duration);
        }
    },

    hideToast: (id: string) => {
        set((state) => ({
            toasts: state.toasts.filter((toast) => toast.id !== id),
        }));
    },

    success: (message: string, duration?: number) => {
        get().showToast('success', message, duration);
    },

    error: (message: string, duration?: number) => {
        get().showToast('error', message, duration);
    },

    warning: (message: string, duration?: number) => {
        get().showToast('warning', message, duration);
    },

    info: (message: string, duration?: number) => {
        get().showToast('info', message, duration);
    },
}));
