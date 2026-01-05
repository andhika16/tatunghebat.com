'use client';

/**
 * @deprecated This auth store is deprecated. Use the specific stores instead:
 * - For admin authentication: use `useAdminStore` from '@/src/stores/adminStore'
 * - For penduduk authentication: use `usePendudukStore` from '@/src/stores/pendudukStore'
 * 
 * This file is kept for backwards compatibility only.
 */

import { usePendudukStore } from './pendudukStore';

// Re-export pendudukStore as authStore for backwards compatibility
export const useAuthStore = usePendudukStore;

console.warn(
    'useAuthStore is deprecated. Please use usePendudukStore from "@/src/stores/pendudukStore" instead.'
);
