'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminStore } from '@/src/stores/adminStore';

/**
 * AdminAuthGuard - Component to protect admin routes
 * Redirects to login page if admin is not authenticated
 */
export default function AdminAuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const { isAuthenticated } = useAdminStore();
    const [isHydrated, setIsHydrated] = useState(false);

    // Wait for zustand persist to hydrate
    useEffect(() => {
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        // Only check authentication after hydration is complete
        if (isHydrated && !isAuthenticated) {
            router.replace('/admin-login');
        }
    }, [isAuthenticated, isHydrated, router]);

    // Show loading state while hydrating
    if (!isHydrated) {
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
