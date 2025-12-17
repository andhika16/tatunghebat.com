'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminStore } from '@/src/stores/adminStore';

/**
 * AdminAuthGuard - Component to protect admin routes
 * Redirects to login page if admin is not authenticated
 */
export default function AdminAuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const { isAuthenticated, isLoading, initializeAuth } = useAdminStore();

    useEffect(() => {
        // Initialize auth state from localStorage on mount
        initializeAuth();
    }, [initializeAuth]);

    useEffect(() => {
        // Only check authentication after loading is complete
        if (!isLoading && !isAuthenticated) {
            router.replace('/admin-login');
        }
    }, [isAuthenticated, isLoading, router]);

    // Show loading state while checking authentication
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
                    <p className="mt-4 text-slate-600 font-medium">Memuat...</p>
                </div>
            </div>
        );
    }

    // Don't render children if not authenticated
    if (!isAuthenticated) {
        return null;
    }

    // Render protected content
    return <>{children}</>;
}
