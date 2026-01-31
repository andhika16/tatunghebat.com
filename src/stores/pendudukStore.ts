'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { apiClient } from '@/src/lib/api-client';
import type { Penduduk } from '@/src/types/api';

// ================================================================
// Types
// ================================================================

export interface PendudukLoginCredentials {
    nik: string;
    password: string;
}

interface PendudukLoginResponse {
    user: Penduduk;
    token?: string;
}

interface PendudukState {
    // Authentication
    user: Penduduk | null;
    token: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;

    // Auth Methods
    login: (credentials: PendudukLoginCredentials) => Promise<void>;
    logout: () => void;
    setUser: (user: Penduduk | null) => void;
    setLoading: (loading: boolean) => void;
}

// ================================================================
// Store
// ================================================================

export const usePendudukStore = create<PendudukState>()(
    persist(
        (set) => ({
            // Initial State
            user: null,
            token: null,
            isLoading: false,
            isAuthenticated: false,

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
                        token: response.token || null,
                        isAuthenticated: true,
                    });

                    if (response.token) {
                        apiClient.setAuthToken(response.token);
                    }
                } catch (error: any) {
                    throw error;
                } finally {
                    set({ isLoading: false });
                }
            },

            // Logout penduduk
            logout: () => {
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                });
                apiClient.setAuthToken(null);
            },
        }),
        {
            name: 'penduduk-auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
            onRehydrateStorage: () => (state) => {
                // Restore token to API client after rehydration
                if (state?.token) {
                    apiClient.setAuthToken(state.token);
                }
            },
        }
    )
);

// ================================================================
// Selector Hooks for Performance
// ================================================================

export const usePendudukUser = () => usePendudukStore((state) => state.user);
export const usePendudukAuth = () => usePendudukStore((state) => ({
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
}));
