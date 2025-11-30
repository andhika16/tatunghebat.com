# 📋 Rencana Refactor Frontend - Village Information System

## 🎯 Tujuan
Mengembangkan dan merefactor frontend agar sesuai dengan API routes yang telah dibuat dan direfactor pada backend.

## 📊 Status Backend API (Dari example.http)

### ✅ API Endpoints yang Tersedia:

1. **Authentication** (`/api/auth`)
   - `POST /api/auth/login` - Login penduduk

2. **Admin Management** (`/api/admin`)
   - `GET /api/admin` - Get all admins
   - `POST /api/admin` - Create admin
   - `GET /api/admin/[id]` - Get admin by ID
   - `PUT /api/admin/[id]` - Update admin
   - `DELETE /api/admin/[id]` - Delete admin

3. **Penduduk Management** (`/api/penduduk`)
   - `GET /api/penduduk` - Get all penduduk
   - `POST /api/penduduk` - Registration (create penduduk)
   - `GET /api/penduduk/[id]` - Get penduduk by ID
   - `PUT /api/penduduk/[id]` - Update penduduk
   - `DELETE /api/penduduk/[id]` - Delete penduduk

4. **Artikel Management** (`/api/artikel`)
   - `GET /api/artikel` - Get all artikel
   - `POST /api/artikel` - Create artikel (multipart/form-data with image)
   - `GET /api/artikel/[slug]` - Get artikel by slug
   - `PUT /api/artikel/[id]` - Update artikel
   - `DELETE /api/artikel/[id]` - Delete artikel

5. **Layanan Management** (`/api/layanan`)
   - `GET /api/layanan` - Get all layanan
   - `GET /api/layanan?status=MENUNGGU|DIPROSES|SELESAI` - Filter by status
   - `POST /api/layanan` - Create layanan (multipart/form-data)
   - `GET /api/layanan/[id]` - Get layanan by ID
   - `PATCH /api/layanan/[id]` - Update status
   - `PATCH /api/layanan/[id]/status` - Update status (alternative)
   - `DELETE /api/layanan/[id]` - Delete layanan

### 📝 Response Format Baru:
```typescript
// Success Response
{
  success: true,
  data: {...},
  message: "...",
  timestamp: "2025-11-30T..."
}

// Error Response
{
  success: false,
  error: "Error message",
  details: {...}, // optional
  timestamp: "2025-11-30T..."
}
```

### 🔐 Security Features:
- Password tidak pernah dikembalikan dalam response
- File upload validation (type & size)
- Proper error messages

## 🎨 Struktur Frontend yang Ada

### Public Pages (`/src/app/(public)`)
- ✅ `/` - Homepage (sudah ada, mock data)
- ❌ `/artikel` - Daftar artikel (belum ada)
- ❌ `/artikel/[slug]` - Detail artikel (belum ada)
- ❌ `/layanan` - Form pengajuan layanan (belum ada)
- ❌ `/profil-desa` - Profil desa (belum ada)

### Admin Pages (`/src/app/admin`)
- ✅ `/admin` - Dashboard (sudah ada, mock data)
- ❌ `/admin/penduduk` - Manajemen penduduk (kosong)
- ❌ `/admin/artikel` - Manajemen artikel (kosong)
- ❌ `/admin/layanan` - Manajemen layanan (kosong)

## 🚀 Rencana Implementasi

### Phase 1: Setup & Utilities (PRIORITAS TINGGI)

#### 1.1 API Client & Types
**File Baru:**
- `src/lib/api-client.ts` - Wrapper untuk fetch API calls
- `src/types/api.ts` - TypeScript interfaces untuk API responses
- `src/types/entities.ts` - TypeScript interfaces untuk entities (Admin, Penduduk, Artikel, Layanan)

**Fitur:**
- Centralized error handling
- Base URL configuration
- Authentication token handling
- TypeScript types untuk semua responses

#### 1.2 Custom Hooks
**File Baru:**
- `src/hooks/useApi.ts` - Generic hook untuk API calls
- `src/hooks/useAuth.ts` - Authentication state management
- `src/hooks/usePenduduk.ts` - Penduduk data management
- `src/hooks/useArtikel.ts` - Artikel data management
- `src/hooks/useLayanan.ts` - Layanan data management

#### 1.3 Context Providers
**File Baru:**
- `src/contexts/AuthContext.tsx` - Authentication context
- `src/contexts/ToastContext.tsx` - Notifications/Toast context

### Phase 2: Public Pages (PRIORITAS TINGGI)

#### 2.1 Authentication Pages
**File Baru:**
- `src/app/(public)/login/page.tsx` - Login penduduk
- `src/app/(public)/register/page.tsx` - Registrasi penduduk

**API Integration:**
- `POST /api/auth/login`
- `POST /api/penduduk` (registration)

#### 2.2 Artikel Pages
**File yang Perlu Dibuat:**
- `src/app/(public)/artikel/page.tsx` - Daftar artikel (replace mock)
- `src/app/(public)/artikel/[slug]/page.tsx` - Detail artikel

**API Integration:**
- `GET /api/artikel` - Fetch all artikel
- `GET /api/artikel/[slug]` - Fetch artikel by slug

**Komponen yang Perlu Dibuat:**
- `src/components/public/ArtikelCard.tsx` - Card untuk list artikel
- `src/components/public/ArtikelDetail.tsx` - Detail artikel dengan gambar

#### 2.3 Layanan Pages
**File yang Perlu Dibuat:**
- `src/app/(public)/layanan/page.tsx` - Form pengajuan layanan
- `src/app/(public)/layanan/status/page.tsx` - Cek status layanan

**API Integration:**
- `POST /api/layanan` - Buat pengajuan layanan (multipart/form-data)
- `GET /api/layanan?pendudukId=X` - Cek status layanan user

**Komponen yang Perlu Dibuat:**
- `src/components/public/LayananForm.tsx` - Form pengajuan layanan
- `src/components/public/LayananStatusCard.tsx` - Status card

**Jenis Layanan (Enum):**
- SURAT_KETERANGAN_DOMISILI
- SURAT_KETERANGAN_TIDAK_MAMPU
- SURAT_PENGANTAR_NIKAH
- SURAT_KETERANGAN_KELAHIRAN
- SURAT_KETERANGAN_KEMATIAN
- SURAT_PINDAH_DOMISILI

#### 2.4 Profil Desa Page
**File yang Perlu Dibuat:**
- `src/app/(public)/profil-desa/page.tsx` - Informasi profil desa

### Phase 3: Admin Pages (PRIORITAS TINGGI)

#### 3.1 Dashboard Updates
**File yang Perlu Diupdate:**
- `src/app/admin/page.tsx` - Replace mock data dengan real API

**API Integration:**
- `GET /api/penduduk` - Count total penduduk
- `GET /api/layanan?status=MENUNGGU` - Count pending layanan
- `GET /api/layanan?status=SELESAI` - Count completed layanan
- `GET /api/artikel` - Count published artikel

#### 3.2 Penduduk Management
**File yang Perlu Dibuat:**
- `src/app/admin/penduduk/page.tsx` - List & manage penduduk
- `src/components/admin/PendudukTable.tsx` - Table komponen
- `src/components/admin/PendudukForm.tsx` - Form create/edit

**API Integration:**
- `GET /api/penduduk` - List all
- `POST /api/penduduk` - Create
- `PUT /api/penduduk/[id]` - Update
- `DELETE /api/penduduk/[id]` - Delete

**Fitur:**
- Tabel dengan pagination
- Search by nama/NIK
- Create modal
- Edit modal
- Delete confirmation
- View detail

#### 3.3 Artikel Management
**File yang Perlu Dibuat:**
- `src/app/admin/artikel/page.tsx` - List & manage artikel
- `src/app/admin/artikel/create/page.tsx` - Create artikel
- `src/app/admin/artikel/[id]/edit/page.tsx` - Edit artikel
- `src/components/admin/ArtikelTable.tsx` - Table komponen
- `src/components/admin/ArtikelForm.tsx` - Form dengan image upload
- `src/components/admin/ImageUpload.tsx` - Reusable image upload

**API Integration:**
- `GET /api/artikel` - List all
- `POST /api/artikel` - Create (multipart/form-data)
- `PUT /api/artikel/[id]` - Update
- `DELETE /api/artikel/[id]` - Delete

**Fitur:**
- Rich text editor untuk isi artikel
- Image preview
- Slug auto-generate dari judul
- Publish/unpublish toggle
- Preview artikel

#### 3.4 Layanan Management
**File yang Perlu Dibuat:**
- `src/app/admin/layanan/page.tsx` - List & manage layanan
- `src/components/admin/LayananTable.tsx` - Table komponen
- `src/components/admin/LayananDetail.tsx` - Detail modal
- `src/components/admin/StatusUpdateForm.tsx` - Update status form

**API Integration:**
- `GET /api/layanan` - List all
- `GET /api/layanan?status=XXX` - Filter by status
- `GET /api/layanan/[id]` - Get detail
- `PATCH /api/layanan/[id]/status` - Update status
- `DELETE /api/layanan/[id]` - Delete

**Fitur:**
- Filter by status (MENUNGGU, DIPROSES, SELESAI)
- View detail pengajuan + lampiran
- Update status layanan
- Track tanggalProses & tanggalSelesai
- Download lampiran (if any)

### Phase 4: Components & UI (PRIORITAS SEDANG)

#### 4.1 Shared Components
**File yang Perlu Dibuat:**
- `src/components/shared/Button.tsx` - Reusable button
- `src/components/shared/Input.tsx` - Form input
- `src/components/shared/Select.tsx` - Select dropdown
- `src/components/shared/Modal.tsx` - Modal dialog
- `src/components/shared/Table.tsx` - Reusable table
- `src/components/shared/Pagination.tsx` - Pagination
- `src/components/shared/Loading.tsx` - Loading spinner
- `src/components/shared/Badge.tsx` - Status badge
- `src/components/shared/Alert.tsx` - Alert/notification
- `src/components/shared/FileUpload.tsx` - File upload component

#### 4.2 Layout Updates
**File yang Perlu Diupdate:**
- `src/components/public/Header.tsx` - Add auth state, profile menu
- `src/components/public/Footer.tsx` - Update links
- `src/components/admin/SideBar.tsx` - Update menu items
- `src/components/admin/DashboardHeader.tsx` - Add admin info

### Phase 5: Authentication & Authorization (PRIORITAS TINGGI)

#### 5.1 Authentication Flow
**File yang Perlu Dibuat:**
- `src/middleware.ts` - Next.js middleware untuk protected routes
- `src/lib/auth.ts` - Auth utilities (token management, etc)

**Features:**
- Login/logout functionality
- Token storage (localStorage/cookies)
- Auto-redirect if not authenticated
- Protected admin routes
- Protected user routes

#### 5.2 Session Management
- Store user data in context
- Persist auth state
- Auto-logout on token expiration

### Phase 6: Form Validation (PRIORITAS SEDANG)

#### 6.1 Validation Library
Gunakan Zod untuk client-side validation yang konsisten dengan backend

**File yang Perlu Dibuat:**
- `src/lib/validation/penduduk.ts` - Penduduk validation schemas
- `src/lib/validation/layanan.ts` - Layanan validation schemas
- `src/lib/validation/artikel.ts` - Artikel validation schemas

### Phase 7: Error Handling & UX (PRIORITAS SEDANG)

#### 7.1 Error Handling
- Global error boundary
- API error handling
- User-friendly error messages
- Toast notifications

#### 7.2 Loading States
- Skeleton loaders
- Spinner components
- Progress indicators

#### 7.3 Empty States
- No data illustrations
- Empty state messages

## 📦 Dependencies yang Mungkin Perlu Ditambahkan

```json
{
  // Sudah ada
  "lucide-react": "^0.552.0", // Icons
  "zod": "^4.1.12", // Validation
  
  // Perlu ditambahkan (opsional, tergantung kebutuhan)
  // "react-hook-form": "^7.x.x", // Form management
  // "date-fns": "^3.x.x", // Date formatting
  // "react-quill": "^2.x.x", // Rich text editor untuk artikel
  // "react-dropzone": "^14.x.x" // File upload
}
```

## 🎯 Prioritas Implementasi

### MUST HAVE (Phase 1-3)
1. ✅ API Client & Types
2. ✅ Authentication (Login/Register)
3. ✅ Public: Artikel List & Detail
4. ✅ Public: Layanan Form
5. ✅ Admin: Penduduk Management
6. ✅ Admin: Layanan Management
7. ✅ Admin: Artikel Management
8. ✅ Admin Dashboard dengan Real Data

### SHOULD HAVE (Phase 4-5)
1. ✅ Shared Components
2. ✅ Middleware & Protected Routes
3. ✅ Form Validation
4. ✅ Error Handling

### NICE TO HAVE (Phase 6-7)
1. Preview artikel sebelum publish
2. Advanced filters
3. Export data
4. Analytics dashboard
5. Notifications system

## 🔧 Catatan Teknis

### File Upload
- Gunakan FormData untuk upload gambar (artikel)
- Gunakan FormData untuk upload dokumen (layanan)
- Validasi file type & size di client sebelum upload
- Show preview untuk gambar

### State Management
- Gunakan React Context untuk global state (Auth, Toast)
- useState untuk local component state
- Custom hooks untuk data fetching

### Routing
- Next.js App Router (sudah digunakan)
- Dynamic routes untuk detail pages
- Protected routes dengan middleware

### Styling
- Tailwind CSS (sudah ada)
- Lucide React untuk icons (sudah ada)
- Dark mode support (optional)

## 📋 Checklist Implementasi

### Setup
- [ ] Create API client (`src/lib/api-client.ts`)
- [ ] Create TypeScript types (`src/types/`)
- [ ] Create custom hooks (`src/hooks/`)
- [ ] Create context providers (`src/contexts/`)
- [ ] Create shared components (`src/components/shared/`)

### Public Pages
- [ ] Login page
- [ ] Register page
- [ ] Artikel list page (integrate API)
- [ ] Artikel detail page
- [ ] Layanan form page
- [ ] Profil desa page

### Admin Pages
- [ ] Dashboard (integrate real data)
- [ ] Penduduk management page
- [ ] Artikel management pages
- [ ] Layanan management page

### Features
- [ ] Authentication flow
- [ ] Protected routes middleware
- [ ] Form validation
- [ ] Error handling
- [ ] Loading states
- [ ] Toast notifications
- [ ] File upload functionality

## 🧪 Testing Plan

### Manual Testing
1. Test semua API endpoints dari frontend
2. Test form validation
3. Test file upload
4. Test authentication flow
5. Test protected routes
6. Test error handling

### Test Cases
- Login dengan credentials valid/invalid
- Create, read, update, delete untuk setiap entity
- File upload untuk artikel & layanan
- Status update untuk layanan
- Filter & search functionality

---

**Status:** 📋 PLANNING COMPLETE - Ready for Implementation
**Created:** 2025-11-30
**Last Updated:** 2025-11-30
