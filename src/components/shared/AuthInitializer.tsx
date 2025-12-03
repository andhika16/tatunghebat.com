'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/src/stores/authStore';

/**
 * AuthInitializer - Component to initialize auth state from localStorage
 * This component should be mounted once in the root layout
 */
export default function AuthInitializer() {
    const initializeAuth = useAuthStore((state) => state.initializeAuth);

    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    return null;
}
