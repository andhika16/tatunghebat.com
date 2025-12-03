'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi } from '@/src/lib/api';
import type { LoginCredentials, Penduduk } from '@/src/types/api';

// ================================================================
// Types
// ================================================================

interface AuthState {
    user: Penduduk | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
    setUser: (user: Penduduk | null) => void;
    setLoading: (loading: boolean) => void;
    initializeAuth: () => void;
}

// ================================================================
// Storage Keys
// ================================================================

const USER_STORAGE_KEY = 'desa_digital_user';
const TOKEN_STORAGE_KEY = 'desa_digital_token';

// ================================================================
// Store
// ================================================================

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isLoading: true,
            isAuthenticated: false,

            initializeAuth: () => {
                // Load user from localStorage on first mount
                try {
                    const storedUser = localStorage.getItem(USER_STORAGE_KEY);
                    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);

                    if (storedUser && storedToken) {
                        set({
                            user: JSON.parse(storedUser),
                            isAuthenticated: true,
                        });
                        // Set token in API client if you have that functionality
                        // apiClient.setAuthToken(storedToken);
                    }
                } catch (error) {
                    console.error('Failed to load user from storage:', error);
                    // Clear corrupted data
                    localStorage.removeItem(USER_STORAGE_KEY);
                    localStorage.removeItem(TOKEN_STORAGE_KEY);
                } finally {
                    set({ isLoading: false });
                }
            },

            setUser: (user: Penduduk | null) => {
                set({
                    user,
                    isAuthenticated: !!user,
                });
            },

            setLoading: (loading: boolean) => {
                set({ isLoading: loading });
            },

            login: async (credentials: LoginCredentials) => {
                try {
                    set({ isLoading: true });
                    const response = await authApi.login(credentials);

                    // Save user to state
                    set({
                        user: response.user,
                        isAuthenticated: true,
                    });

                    // Save user to localStorage
                    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(response.user));

                    // Save token if available
                    if (response.token) {
                        localStorage.setItem(TOKEN_STORAGE_KEY, response.token);
                        // apiClient.setAuthToken(response.token);
                    }
                } finally {
                    set({ isLoading: false });
                }
            },

            logout: () => {
                set({
                    user: null,
                    isAuthenticated: false,
                });
                localStorage.removeItem(USER_STORAGE_KEY);
                localStorage.removeItem(TOKEN_STORAGE_KEY);
                // apiClient.setAuthToken(null);
            },

            refreshUser: async () => {
                // If you have a /api/auth/me endpoint
                // const userData = await authApi.getCurrentUser();
                // set({ user: userData });
                // localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
            }),
        }
    )
);
