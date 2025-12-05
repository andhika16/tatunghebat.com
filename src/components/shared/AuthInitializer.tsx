'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/src/stores/authStore';
import { useAdminStore } from '@/src/stores/adminStore';

/**
 * AuthInitializer - Component to initialize auth state from localStorage
 * This component should be mounted once in the root layout
 * Initializes both public user auth and admin auth
 */
export default function AuthInitializer() {
    const initializeUserAuth = useAuthStore((state) => state.initializeAuth);
    const initializeAdminAuth = useAdminStore((state) => state.initializeAuth);

    useEffect(() => {
        // Initialize both auth stores
        initializeUserAuth();
        initializeAdminAuth();
    }, [initializeUserAuth, initializeAdminAuth]);

    return null;
}
