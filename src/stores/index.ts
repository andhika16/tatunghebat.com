// Re-export all stores for convenient importing
export { useAdminStore, useAdminUser, useAdminAuth, useAdminSidebar } from './adminStore';
export type { AdminLoginCredentials } from './adminStore';

export { usePendudukStore, usePendudukUser, usePendudukAuth } from './pendudukStore';
export type { PendudukLoginCredentials } from './pendudukStore';

export { useToastStore } from './toastStore';

// Deprecated - use specific stores instead
export { useAuthStore } from './authStore';
