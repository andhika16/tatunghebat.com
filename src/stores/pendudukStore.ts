'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { apiClient } from '@/src/lib/api-client';
import type { Penduduk } from '@/src/types/api';

// ================================================================
// Types
// ================================================================

interface PendudukLoginCredentials {
    email: string;
    password: string;
}

interface PendudukLoginResponse {
    user: Penduduk;
    token?: string;
}

interface PendudukState {
    // Authentication
    user: Penduduk | null;
    isLoading: boolean;
    isAuthenticated: boolean;

    // Auth Methods
    login: (credentials: PendudukLoginCredentials) => Promise<void>;
    logout: () => void;
    setUser: (user: Penduduk | null) => void;
    setLoading: (loading: boolean) => void;
    initializeAuth: () => void;
}

// ================================================================
// Storage Keys
// ================================================================

const PENDUDUK_USER_STORAGE_KEY = 'desa_digital_penduduk_user';
const PENDUDUK_TOKEN_STORAGE_KEY = 'desa_digital_penduduk_token';

// ================================================================
// Store
// ================================================================

export const usePendudukStore = create<PendudukState>()(
    persist(
        (set) => ({
            // Initial State
            user: null,
            isLoading: true,
            isAuthenticated: false,

            // Initialize authentication from localStorage
            initializeAuth: () => {
                try {
                    const storedUser = localStorage.getItem(PENDUDUK_USER_STORAGE_KEY);
                    const storedToken = localStorage.getItem(PENDUDUK_TOKEN_STORAGE_KEY);

                    if (storedUser && storedToken) {
                        set({
                            user: JSON.parse(storedUser),
                            isAuthenticated: true,
                        });
                        apiClient.setAuthToken(storedToken);
                    }
                } catch (error) {
                    console.error('Failed to load penduduk from storage:', error);
                    localStorage.removeItem(PENDUDUK_USER_STORAGE_KEY);
                    localStorage.removeItem(PENDUDUK_TOKEN_STORAGE_KEY);
                } finally {
                    set({ isLoading: false });
                }
            },

            // Set user
            setUser: (user: Penduduk | null) => {
                set({
                    user,
                    isAuthenticated: !!user,
                });
            },

            // Set loading state
            setLoading: (loading: boolean) => {
                set({ isLoading: loading });
            },

            // Login penduduk
            login: async (credentials: PendudukLoginCredentials) => {
                try {
                    set({ isLoading: true });

                    const response = await apiClient.post<PendudukLoginResponse>(
                        '/api/auth/penduduk/login',
                        credentials
                    );

                    set({
                        user: response.user,
                        isAuthenticated: true,
                    });

                    localStorage.setItem(PENDUDUK_USER_STORAGE_KEY, JSON.stringify(response.user));

                    if (response.token) {
                        localStorage.setItem(PENDUDUK_TOKEN_STORAGE_KEY, response.token);
                        apiClient.setAuthToken(response.token);
                    }
                } finally {
                    set({ isLoading: false });
                }
            },

            // Logout penduduk
            logout: () => {
                set({
                    user: null,
                    isAuthenticated: false,
                });
                localStorage.removeItem(PENDUDUK_USER_STORAGE_KEY);
                localStorage.removeItem(PENDUDUK_TOKEN_STORAGE_KEY);
                apiClient.setAuthToken(null);
            },
        }),
        {
            name: 'penduduk-storage',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
            }),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    state.isLoading = false;
                }
            },
        }
    )
);
