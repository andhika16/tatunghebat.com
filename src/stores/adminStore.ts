'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { apiClient, ApiError } from '@/src/lib/api-client';
import type { Admin } from '@/src/types/api';

// ================================================================
// Types
// ================================================================

interface AdminLoginCredentials {
  nama_user: string;
  password: string;
}

interface AdminLoginResponse {
  user: Admin;
  token?: string;
}

interface AdminState {
  // Authentication
  user: Admin | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // UI State
  sidebarOpen: boolean;
  notifications: number;

  // Auth Methods
  login: (credentials: AdminLoginCredentials) => Promise<void>;
  logout: () => void;
  setUser: (user: Admin | null) => void;
  setLoading: (loading: boolean) => void;
  initializeAuth: () => void;

  // UI Methods
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  incrementNotifications: () => void;
  clearNotifications: () => void;
}

// ================================================================
// Storage Keys
// ================================================================

const ADMIN_USER_STORAGE_KEY = 'desa_digital_admin_user';
const ADMIN_TOKEN_STORAGE_KEY = 'desa_digital_admin_token';

// ================================================================
// Store
// ================================================================

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      isLoading: true,
      isAuthenticated: false,
      sidebarOpen: false,
      notifications: 0,

      // Initialize authentication from localStorage
      initializeAuth: () => {
        try {
          const storedUser = localStorage.getItem(ADMIN_USER_STORAGE_KEY);
          const storedToken = localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY);

          if (storedUser && storedToken) {
            set({
              user: JSON.parse(storedUser),
              isAuthenticated: true,
            });
            // Set token in API client if needed
            apiClient.setAuthToken(storedToken);
          }
        } catch (error) {
          console.error('Failed to load admin from storage:', error);
          // Clear corrupted data
          localStorage.removeItem(ADMIN_USER_STORAGE_KEY);
          localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
        } finally {
          set({ isLoading: false });
        }
      },

      // Set user
      setUser: (user: Admin | null) => {
        set({
          user,
          isAuthenticated: !!user,
        });
      },

      // Set loading state
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      // Login admin
      login: async (credentials: AdminLoginCredentials) => {
        try {
          set({ isLoading: true });

          // Call admin login API
          const response = await apiClient.post<AdminLoginResponse>(
            '/api/auth/admin/login',
            credentials
          );

          // Save admin to state
          set({
            user: response.user,
            isAuthenticated: true,
          });

          // Save admin to localStorage
          localStorage.setItem(ADMIN_USER_STORAGE_KEY, JSON.stringify(response.user));

          // Save token if available
          if (response.token) {
            localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, response.token);
            apiClient.setAuthToken(response.token);
          }
        } finally {
          set({ isLoading: false });
        }
      },

      // Logout admin
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          notifications: 0,
        });
        localStorage.removeItem(ADMIN_USER_STORAGE_KEY);
        localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
        apiClient.setAuthToken(null);
      },

      // Toggle sidebar
      toggleSidebar: () => {
        set({ sidebarOpen: !get().sidebarOpen });
      },

      // Set sidebar state
      setSidebarOpen: (open: boolean) => {
        set({ sidebarOpen: open });
      },

      // Increment notifications
      incrementNotifications: () => {
        set((state) => ({ notifications: state.notifications + 1 }));
      },

      // Clear notifications
      clearNotifications: () => {
        set({ notifications: 0 });
      },
    }),
    {
      name: 'admin-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        // After rehydration, set loading to false
        if (state) {
          state.isLoading = false;
        }
      },
    }
  )
);

