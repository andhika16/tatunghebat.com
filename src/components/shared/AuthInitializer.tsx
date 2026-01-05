'use client';

/**
 * AuthInitializer - Component placeholder for auth initialization
 * 
 * With zustand persist middleware, auth state is automatically hydrated
 * from localStorage. This component is no longer needed for manual
 * initialization but kept for backwards compatibility.
 * 
 * The zustand stores (adminStore, pendudukStore) now handle their own
 * persistence and rehydration automatically via the persist middleware.
 */
export default function AuthInitializer() {
    // Zustand persist handles hydration automatically
    // No manual initialization needed
    return null;
}
