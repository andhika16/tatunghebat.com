// ================================================================
// API Response Types
// ================================================================

export interface ApiSuccessResponse<T = any> {
    success: true;
    data: T;
    message?: string;
    timestamp: string;
}

export interface ApiErrorResponse {
    success: false;
    error: string;
    details?: any;
    timestamp: string;
}

export type ApiResponse<T = any> = ApiSuccessResponse<T> | ApiErrorResponse;

// ================================================================
// Entity Types
// ================================================================

export enum JenisKelamin {
    LAKI_LAKI = 'LAKI_LAKI',
    PEREMPUAN = 'PEREMPUAN',
}

export enum Role {
    ADMIN = 'ADMIN',
    SUPER_ADMIN = 'SUPER_ADMIN',
}

export enum JenisLayanan {
    SURAT_KETERANGAN_DOMISILI = 'SURAT_KETERANGAN_DOMISILI',
    SURAT_KETERANGAN_TIDAK_MAMPU = 'SURAT_KETERANGAN_TIDAK_MAMPU',
    SURAT_PENGANTAR_NIKAH = 'SURAT_PENGANTAR_NIKAH',
    SURAT_KETERANGAN_KELAHIRAN = 'SURAT_KETERANGAN_KELAHIRAN',
    SURAT_KETERANGAN_KEMATIAN = 'SURAT_KETERANGAN_KEMATIAN',
    SURAT_PINDAH_DOMISILI = 'SURAT_PINDAH_DOMISILI',
}

export enum StatusLayanan {
    MENUNGGU = 'MENUNGGU',
    DIPROSES = 'DIPROSES',
    SELESAI = 'SELESAI',
}

// ================================================================
// Penduduk
// ================================================================

export interface Penduduk {
    id: number;
    nik: string;
    nama: string;
    tempatLahir: string;
    tanggalLahir: string; // ISO date string
    jenisKelamin: JenisKelamin;
    alamat: string;
    email: string;
    tanggalDaftar: string; // ISO date string
    layanan?: Layanan[];
}

export interface PendudukInput {
    nik: string;
    nama: string;
    tempatLahir: string;
    tanggalLahir: string;
    jenisKelamin: JenisKelamin;
    alamat: string;
    email: string;
    password: string;
}

export interface PendudukUpdate {
    nik?: string;
    nama?: string;
    tempatLahir?: string;
    tanggalLahir?: string;
    jenisKelamin?: JenisKelamin;
    alamat?: string;
    email?: string;
    password?: string;
}

// ================================================================
// Admin
// ================================================================

export interface Admin {
    id: number;
    nama_user: string;
    role: Role;
    createdAt: string; // ISO date string
    password?: string;
    artikel?: Artikel[];
}

export interface AdminInput {
    nama_user: string;
    password: string;
    role: Role;
}

export interface AdminUpdate {
    nama_user?: string;
    password?: string;
    role?: Role;
}

// ================================================================
// Artikel
// ================================================================

export interface Artikel {
    id: number;
    judul: string;
    slug: string;
    isi: string;
    gambar?: string | null;
    penulis?: string | null;
    tanggalBuat: string; // ISO date string
    tanggalUbah: string; // ISO date string
    diterbitkan: boolean;
    adminId?: number | null;
    admin?: Admin;
}

export interface ArtikelInput {
    judul: string;
    isi: string;
    penulis: string;
    diterbitkan: boolean;
    adminId: number;
    gambar?: File | null;
}

export interface ArtikelUpdate {
    judul?: string;
    isi?: string;
    penulis?: string;
    diterbitkan?: boolean;
    gambar?: File | null;
}

// ================================================================
// Layanan
// ================================================================

export interface Layanan {
    id: number;
    jenisLayanan: JenisLayanan;
    keterangan?: string | null;
    status: StatusLayanan;
    fileLampiran?: string | null;
    tanggalPengajuan: string; // ISO date string
    tanggalProses?: string | null; // ISO date string
    tanggalSelesai?: string | null; // ISO date string
    pendudukId: number;
    adminId?: number | null;
    penduduk?: Penduduk;
    admin?: Admin | null;
}

export interface LayananInput {
    jenisLayanan: JenisLayanan;
    keterangan?: string;
    pendudukId: number;
    fileLampiran?: File | null;
}

export interface LayananStatusUpdate {
    status: StatusLayanan;
    adminId: number;
}

// ================================================================
// Authentication
// ================================================================

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: Penduduk;
    token?: string; // If you implement JWT
}

export interface AdminLoginResponse {
    user: Admin;
    token?: string;
}

// ================================================================
// Pagination & Filters
// ================================================================

export interface PaginationParams {
    page?: number;
    limit?: number;
}

export interface LayananFilterParams extends PaginationParams {
    status?: StatusLayanan;
    pendudukId?: number;
}

export interface ArtikelFilterParams extends PaginationParams {
    diterbitkan?: boolean;
}

// ================================================================
// Pengumuman
// ================================================================

export interface Pengumuman {
    id: number;
    judul: string;
    isi: string;
    kategori?: string | null;
    tanggal?: string | null; // ISO date string
    waktu?: string | null;
    lokasi?: string | null;
    penting: boolean;
    penulis?: string | null;
    tanggalBuat: string; // ISO date string
    tanggalUbah: string; // ISO date string
    adminId?: number | null;
    admin?: Admin;
}

export interface PengumumanInput {
    judul: string;
    isi: string;
    kategori?: string;
    tanggal?: string;
    waktu?: string;
    lokasi?: string;
    penting: boolean;
    penulis?: string;
    adminId: number;
}

export interface PengumumanUpdate {
    judul?: string;
    isi?: string;
    kategori?: string;
    tanggal?: string;
    waktu?: string;
    lokasi?: string;
    penting?: boolean;
    penulis?: string;
}
