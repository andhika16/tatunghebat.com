'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { apiClient } from '@/src/lib/api-client';
import type { Admin } from '@/src/types/api';

// ================================================================
// Types
// ================================================================

export interface AdminLoginCredentials {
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
  token: string | null;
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

  // UI Methods
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  incrementNotifications: () => void;
  clearNotifications: () => void;
}

// ================================================================
// Store
// ================================================================

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      // Initial State
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,
      sidebarOpen: false,
      notifications: 0,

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

          // Update state with user and token
          set({
            user: response.user,
            token: response.token || null,
            isAuthenticated: true,
          });

          // Set token in API client for future requests
          if (response.token) {
            apiClient.setAuthToken(response.token);
          }
        } catch (error: any) {
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      // Logout admin
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          notifications: 0,
        });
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
      name: 'admin-auth-storage',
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

export const useAdminUser = () => useAdminStore((state) => state.user);
export const useAdminAuth = () => useAdminStore((state) => ({
  isAuthenticated: state.isAuthenticated,
  isLoading: state.isLoading,
}));
export const useAdminSidebar = () => useAdminStore((state) => ({
  sidebarOpen: state.sidebarOpen,
  toggleSidebar: state.toggleSidebar,
  setSidebarOpen: state.setSidebarOpen,
}));
