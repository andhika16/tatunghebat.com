# Struktur Folder Proyek Sistem Informasi Desa

Dokumen ini menjelaskan struktur folder dan konvensi penamaan file untuk proyek Sistem Informasi Desa (Next.js App Router + Prisma).

## Root Directory

```
/
├── public/                 # Aset statis (gambar, favicon, dll)
├── src/                    # Source code aplikasi
├── prisma/                 # Schema database dan seeders
├── .env                    # Environment variables
├── next.config.ts          # Konfigurasi Next.js
└── package.json            # Dependencies dan scripts
```

## Source Directory (`src/`)

Struktur utama kode aplikasi berada di dalam folder `src`.

### 1. `app/` (Next.js App Router)
Menangani routing halaman dan API endpoints.

```
src/app/
├── (public)/               # Route Group untuk halaman publik (Warga)
│   ├── page.tsx            # Homepage
│   ├── artikel/            # Halaman berita/artikel
│   ├── layanan/            # Halaman pengajuan layanan
│   ├── profil-desa/        # Halaman profil desa
│   └── layout.tsx          # Layout umum (Navbar, Footer)
│
├── admin/                  # Halaman Dashboard Admin (Perangkat Desa)
│   ├── dashboard/          # Overview
│   ├── penduduk/           # Manajemen data penduduk
│   ├── layanan/            # Verifikasi layanan surat
│   ├── artikel/            # CMS Artikel
│   └── layout.tsx          # Layout admin (Sidebar, Header)
│
├── api/                    # Backend API Routes
│   ├── auth/               # Endpoint autentikasi
│   ├── penduduk/           # Endpoint CRUD penduduk
│   ├── layanan/            # Endpoint proses layanan
│   └── ...
│
├── globals.css             # Global styles (Tailwind imports)
└── layout.tsx              # Root layout
```

### 2. `components/` (React Components)
Komponen UI yang digunakan di halaman.

```
src/components/
├── public/                 # Komponen khusus halaman publik
│   ├── Header.tsx          # Navbar publik
│   ├── Footer.tsx          # Footer publik
│   ├── HeroSection.tsx     # Banner utama
│   └── ...
│
├── admin/                  # Komponen khusus dashboard admin
│   ├── Sidebar.tsx         # Navigasi samping
│   ├── Topbar.tsx          # Header admin
│   ├── DashboardStats.tsx  # Widget statistik
│   └── ...
│
└── shared/                 # Komponen reusable (UI Kit)
    ├── ui/                 # Base components (Button, Input, Card, Modal)
    ├── icons/              # Ikon khusus
    └── ...
```

### 3. `modules/` (Domain Logic)
Pemisahan logika bisnis berdasarkan fitur (Domain Driven Design). Setiap folder mewakili satu entitas bisnis.

```
src/modules/
├── artikel/
│   ├── artikel.service.ts    # Logika database (Prisma)
│   ├── artikel.validation.ts # Validasi input (Zod)
│   └── artikel.types.ts      # Tipe data spesifik
│
├── penduduk/
│   ├── penduduk.service.ts
│   ├── penduduk.validation.ts
│   └── ...
│
├── layanan/
│   ├── layanan.service.ts
│   └── ...
│
└── admin/                  # Logika autentikasi admin
```

### 4. `lib/` (Utilities & Config)
Fungsi bantuan global dan konfigurasi library pihak ketiga.

```
src/lib/
├── prisma.ts               # Instance Prisma Client (Singleton)
├── utils.ts                # Helper functions (cn, formatter, dll)
├── auth.ts                 # Konfigurasi Auth (Session/JWT)
└── constants.ts            # Konstanta global
```

### 5. `types/` (Global Types)
Definisi tipe TypeScript yang digunakan secara global.

```
src/types/
├── index.ts                # Tipe umum
└── api.ts                  # Tipe respons API standar
```

## Alur Pengembangan (Workflow)

1.  **Database**: Edit `prisma/schema.prisma` -> `npx prisma db push`
2.  **Backend Logic**: Buat/Update `src/modules/[fitur]/[fitur].service.ts`
3.  **API Route**: Buat endpoint di `src/app/api/[fitur]/route.ts` yang memanggil *service*.
4.  **Frontend**: Buat halaman di `src/app/` dan komponen di `src/components/`.

---
*Dokumen ini dibuat otomatis sebagai referensi pengembangan.*
