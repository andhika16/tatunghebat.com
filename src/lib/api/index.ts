import { apiClient, createFormData } from '@/src/lib/api-client';
import type {
    LoginCredentials,
    LoginResponse,
    Penduduk,
    PendudukInput,
    PendudukUpdate,
    Admin,
    AdminInput,
    AdminUpdate,
    Artikel,
    ArtikelInput,
    ArtikelUpdate,
    Layanan,
    LayananInput,
    LayananStatusUpdate,
    LayananFilterParams,
    Pengumuman,
    PengumumanInput,
    PengumumanUpdate,
} from '@/src/types/api';

// ================================================================
// Authentication API
// ================================================================

export const authApi = {
    /**
     * Login penduduk
     */
    login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
        return apiClient.post<LoginResponse>('/api/auth/login', credentials);
    },

    /**
     * Register penduduk (same as creating penduduk)
     */
    register: async (data: PendudukInput): Promise<Penduduk> => {
        return apiClient.post<Penduduk>('/api/penduduk', data);
    },
};

// ================================================================
// Admin Authentication API
// ================================================================

interface AdminLoginCredentials {
    nama_user: string;
    password: string;
}

interface AdminLoginResponse {
    user: Admin;
    token?: string;
}

export const adminAuthApi = {
    /**
     * Login admin
     */
    login: async (credentials: AdminLoginCredentials): Promise<AdminLoginResponse> => {
        return apiClient.post<AdminLoginResponse>('/api/auth/admin/login', credentials);
    },
};


// ================================================================
// Penduduk API
// ================================================================

export const pendudukApi = {
    /**
     * Get all penduduk
     */
    getAll: async (): Promise<Penduduk[]> => {
        return apiClient.get<Penduduk[]>('/api/penduduk');
    },

    /**
     * Get penduduk by ID
     */
    getById: async (id: number): Promise<Penduduk> => {
        return apiClient.get<Penduduk>(`/api/penduduk/${id}`);
    },

    /**
     * Create new penduduk
     */
    create: async (data: PendudukInput): Promise<Penduduk> => {
        return apiClient.post<Penduduk>('/api/penduduk', data);
    },

    /**
     * Update penduduk
     */
    update: async (id: number, data: PendudukUpdate): Promise<Penduduk> => {
        return apiClient.put<Penduduk>(`/api/penduduk/${id}`, data);
    },

    /**
     * Delete penduduk
     */
    delete: async (id: number): Promise<void> => {
        return apiClient.delete<void>(`/api/penduduk/${id}`);
    },
};

// ================================================================
// Admin API
// ================================================================

export const adminApi = {
    /**
     * Get all admins
     */
    getAll: async (): Promise<Admin[]> => {
        return apiClient.get<Admin[]>('/api/admin');
    },

    /**
     * Get admin by ID
     */
    getById: async (id: number): Promise<Admin> => {
        return apiClient.get<Admin>(`/api/admin/${id}`);
    },

    /**
     * Create new admin
     */
    create: async (data: AdminInput): Promise<Admin> => {
        return apiClient.post<Admin>('/api/admin', data);
    },

    /**
     * Update admin
     */
    update: async (id: number, data: AdminUpdate): Promise<Admin> => {
        return apiClient.put<Admin>(`/api/admin/${id}`, data);
    },

    /**
     * Delete admin
     */
    delete: async (id: number): Promise<void> => {
        return apiClient.delete<void>(`/api/admin/${id}`);
    },
};

// ================================================================
// Artikel API
// ================================================================

export const artikelApi = {
    /**
     * Get all artikel
     */
    getAll: async (): Promise<Artikel[]> => {
        return apiClient.get<Artikel[]>('/api/artikel');
    },

    /**
     * Get artikel by slug
     */
    getBySlug: async (slug: string): Promise<Artikel> => {
        return apiClient.get<Artikel>(`/api/artikel/${slug}`);
    },

    /**
     * Get artikel by ID (for admin editing)
     */
    getById: async (id: number): Promise<Artikel> => {
        return apiClient.get<Artikel>(`/api/artikel/${id}`);
    },

    /**
     * Create new artikel with image upload
     */
    create: async (data: ArtikelInput): Promise<Artikel> => {
        const formData = createFormData({
            judul: data.judul,
            isi: data.isi,
            penulis: data.penulis,
            diterbitkan: data.diterbitkan,
            adminId: data.adminId,
        });

        if (data.gambar) {
            formData.append('gambar', data.gambar);
        }

        return apiClient.postFormData<Artikel>('/api/artikel', formData);
    },

    /**
     * Update artikel
     */
    update: async (id: number, data: ArtikelUpdate): Promise<Artikel> => {
        // If there's an image, use FormData
        if (data.gambar instanceof File) {
            const formData = createFormData({
                ...(data.judul && { judul: data.judul }),
                ...(data.isi && { isi: data.isi }),
                ...(data.penulis && { penulis: data.penulis }),
                ...(data.diterbitkan !== undefined && { diterbitkan: data.diterbitkan }),
            });

            formData.append('gambar', data.gambar);
            return apiClient.postFormData<Artikel>(`/api/artikel/${id}`, formData);
        }

        // Otherwise, use JSON
        return apiClient.put<Artikel>(`/api/artikel/${id}`, data);
    },

    /**
     * Delete artikel
     */
    delete: async (id: number): Promise<void> => {
        return apiClient.delete<void>(`/api/artikel/${id}`);
    },
};

// ================================================================
// Layanan API
// ================================================================

export const layananApi = {
    /**
     * Get all layanan with optional filters
     */
    getAll: async (params?: LayananFilterParams): Promise<Layanan[]> => {
        return apiClient.get<Layanan[]>('/api/layanan', params);
    },

    /**
     * Get layanan by ID
     */
    getById: async (id: number): Promise<Layanan> => {
        return apiClient.get<Layanan>(`/api/layanan/${id}`);
    },

    /**
     * Create new layanan with file upload
     */
    create: async (data: LayananInput): Promise<Layanan> => {
        const formData = createFormData({
            jenisLayanan: data.jenisLayanan,
            pendudukId: data.pendudukId,
            ...(data.keterangan && { keterangan: data.keterangan }),
        });

        if (data.fileLampiran) {
            formData.append('fileLampiran', data.fileLampiran);
        }

        return apiClient.postFormData<Layanan>('/api/layanan', formData);
    },

    /**
     * Update layanan status
     */
    updateStatus: async (id: number, data: LayananStatusUpdate): Promise<Layanan> => {
        return apiClient.patch<Layanan>(`/api/layanan/${id}/status`, data);
    },

    /**
     * Delete layanan
     */
    delete: async (id: number): Promise<void> => {
        return apiClient.delete<void>(`/api/layanan/${id}`);
    },
};

// ================================================================
// Pengumuman API
// ================================================================

export const pengumumanApi = {
    /**
     * Get all pengumuman
     */
    getAll: async (): Promise<Pengumuman[]> => {
        return apiClient.get<Pengumuman[]>('/api/pengumuman');
    },

    /**
     * Get pengumuman by ID
     */
    getById: async (id: number): Promise<Pengumuman> => {
        return apiClient.get<Pengumuman>(`/api/pengumuman/${id}`);
    },

    /**
     * Create new pengumuman
     */
    create: async (data: PengumumanInput): Promise<Pengumuman> => {
        return apiClient.post<Pengumuman>('/api/pengumuman', data);
    },

    /**
     * Update pengumuman
     */
    update: async (id: number, data: PengumumanUpdate): Promise<Pengumuman> => {
        return apiClient.put<Pengumuman>(`/api/pengumuman/${id}`, data);
    },

    /**
     * Delete pengumuman
     */
    delete: async (id: number): Promise<void> => {
        return apiClient.delete<void>(`/api/pengumuman/${id}`);
    },
};
