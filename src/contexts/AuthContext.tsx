'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi } from '@/src/lib/api';
import type { LoginCredentials, Penduduk } from '@/src/types/api';

// ================================================================
// Types
// ================================================================

interface AuthContextType {
    user: Penduduk | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

// ================================================================
// Context
// ================================================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ================================================================
// Storage Keys
// ================================================================

const USER_STORAGE_KEY = 'desa_digital_user';
const TOKEN_STORAGE_KEY = 'desa_digital_token';

// ================================================================
// Provider Component
// ================================================================

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<Penduduk | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const loadUser = () => {
            try {
                const storedUser = localStorage.getItem(USER_STORAGE_KEY);
                const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);

                if (storedUser && storedToken) {
                    setUser(JSON.parse(storedUser));
                    // Set token in API client if you have that functionality
                    // apiClient.setAuthToken(storedToken);
                }
            } catch (error) {
                console.error('Failed to load user from storage:', error);
                // Clear corrupted data
                localStorage.removeItem(USER_STORAGE_KEY);
                localStorage.removeItem(TOKEN_STORAGE_KEY);
            } finally {
                setIsLoading(false);
            }
        };

        loadUser();
    }, []);

    /**
     * Login function
     */
    const login = async (credentials: LoginCredentials) => {
        try {
            setIsLoading(true);
            const response = await authApi.login(credentials);

            // Save user to state and localStorage
            setUser(response.user);
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(response.user));

            // Save token if available
            if (response.token) {
                localStorage.setItem(TOKEN_STORAGE_KEY, response.token);
                // apiClient.setAuthToken(response.token);
            }
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Logout function
     */
    const logout = () => {
        setUser(null);
        localStorage.removeItem(USER_STORAGE_KEY);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        // apiClient.setAuthToken(null);
    };

    /**
     * Refresh user data
     */
    const refreshUser = async () => {
        // If you have a /api/auth/me endpoint
        // const userData = await authApi.getCurrentUser();
        // setUser(userData);
        // localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    };

    const value: AuthContextType = {
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ================================================================
// Hook
// ================================================================

export function useAuth() {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
