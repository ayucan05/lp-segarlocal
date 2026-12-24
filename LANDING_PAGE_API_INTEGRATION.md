# Dokumentasi Integrasi API — Landing Page SegarLokal.id

Dokumen ini menjadi panduan integrasi resmi bagi Frontend Landing Page (`https://lp-segarlocal.vercel.app`) untuk mengonsumsi API publik dari Backend **SegarLokal.id**.

Semua endpoint di bawah ini bersifat **publik (tanpa token/login)** dan hanya menggunakan method `GET`.

---

## 1. Konfigurasi Base URL & Asset

Siapkan environment variable di project Frontend Landing Page (`.env.local` & Vercel Environment Variables):

```env
# Production (cPanel Backend)
NEXT_PUBLIC_API_URL=https://planner.hsgalfath.com/api

# Local Development (jika testing ke backend lokal)
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Aturan URL Gambar / Asset
Field `store_logo_url`, `logo_url`, dan `image_url` dari backend dapat berupa **path relatif** (contoh: `/uploads/store/logo-123.png` atau `/uploads/logos/mitra-1.png`) atau URL absolut (`https://...`).

Gunakan helper berikut agar gambar selalu tampil dengan benar:

```ts
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

export function resolveAssetUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${BACKEND_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}
```

---

## 2. Pemetaan Endpoint per Section Landing Page

| Section di Landing Page | Method & Endpoint | Kegunaan |
| :--- | :--- | :--- |
| **Navbar, Footer & Semua Tombol WhatsApp** | `GET /api/store/branding` | Logo resmi toko, nama brand, nomor WA, email, dan alamat toko. |
| **Katalog — Tab Filter Kategori** | `GET /api/categories` | Daftar kategori aktif beserta `product_count` untuk badge angka di tab. |
| **Katalog — Grid "Pilihan Produk Segar"** | `GET /api/products` | Daftar produk aktif (nama, deskripsi, harga, satuan, foto, badge `Pilihan Favorit`). |
| **Detail Produk** *(opsional/modal)* | `GET /api/products/:slug` | Detail lengkap 1 produk berdasarkan `slug`. |
| **Brand Kuliner & Mitra Kami** | `GET /api/partners/logos` | Daftar logo mitra B2B yang diinput dari menu *Pelanggan* di Admin Panel. |

---

## 3. Spesifikasi Detail Endpoint

### 3.1. Branding & Kontak Toko
Mengambil identitas, logo, dan kontak resmi yang diatur pada menu **Pengaturan Toko** di Admin Panel.

- **Endpoint**: `GET /api/store/branding`
- **Auth**: Tidak perlu

**Contoh Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Branding toko",
  "data": {
    "store_name": "SegarLokal.id",
    "store_logo_url": "/uploads/store/store_logo-1798017600000.png",
    "store_contact_phone": "082111695640",
    "store_contact_email": "segarlokal.id@gmail.com",
    "store_address": "Almira Andalusia No.25, Kec. Ciomas, Kab. Bogor, Jawa Barat 16610"
  }
}
```

**Catatan Penggunaan:**
- Gunakan `resolveAssetUrl(data.store_logo_url)` untuk logo di **Navbar** & **Footer** (fallback ke logo lokal `/segar-lokal.jpeg` jika `null`).
- Gunakan `data.store_contact_phone` untuk semua tombol CTA WhatsApp (*Hubungi Kami*, *Tanya Produk*, *Mulai Bertanya*, *Diskusikan Kemitraan*, *Ajukan Kemitraan*, *Mulai Konsultasi*).
- Gunakan `data.store_contact_email` dan `data.store_contact_phone` pada bagian **Kontak di Footer**.

---

### 3.2. Daftar Kategori Produk
Mengambil seluruh kategori aktif beserta jumlah produk aktif di masing-masing kategori.

- **Endpoint**: `GET /api/categories`
- **Auth**: Tidak perlu

**Contoh Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Daftar kategori",
  "data": [
    {
      "id": 1,
      "name": "Sayuran Daun",
      "slug": "sayuran-daun",
      "description": "Aneka sayuran hijau segar",
      "image_url": null,
      "sort_order": 1,
      "product_count": 2
    },
    {
      "id": 2,
      "name": "Sayuran Buah",
      "slug": "sayuran-buah",
      "description": null,
      "image_url": null,
      "sort_order": 2,
      "product_count": 3
    }
  ]
}
```

**Catatan Penggunaan:**
- Cocok langsung dipakai untuk tombol filter tab kategori di atas grid **Pilihan Produk Segar**.
- Total angka untuk tab **Semua** dapat dihitung dari penjumlahan `product_count` seluruh kategori (atau dari `meta.total` pada `GET /api/products`).

---

### 3.3. Daftar Katalog Produk
Mengambil daftar produk aktif dengan dukungan filter kategori, pencarian, produk favorit, sorting, dan pagination.

- **Endpoint**: `GET /api/products`
- **Auth**: Tidak perlu

**Query Parameters (semua opsional):**

| Parameter | Tipe | Default | Keterangan |
| :--- | :--- | :--- | :--- |
| `category` | `string` | — | Filter berdasarkan `slug` kategori (contoh: `sayuran-daun`). |
| `q` | `string` | — | Pencarian kata kunci pada nama atau deskripsi produk. |
| `featured` | `true` / `1` | — | Hanya menampilkan produk dengan `is_featured = true`. |
| `sort` | `string` | `newest` | Pilihan: `newest`, `price_asc`, `price_desc`, `name_asc`. |
| `page` | `number` | `1` | Nomor halaman. |
| `limit` | `number` | `12` | Jumlah produk per halaman (maksimal `48`). |

**Contoh Request:**
```http
GET /api/products?category=sayuran-daun&limit=12&page=1
```

**Contoh Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Daftar produk",
  "data": [
    {
      "id": 10,
      "category_id": 1,
      "name": "Selada Keriting",
      "slug": "selada-keriting",
      "sku": "SYR-001",
      "unit": "kg",
      "description": "Daun segar untuk kebutuhan harian dan pelengkap hidangan.",
      "image_url": "https://...",
      "price": 18000,
      "stock": 45,
      "is_featured": true,
      "created_at": "2026-12-20T08:00:00.000Z",
      "category_name": "Sayuran Daun",
      "category_slug": "sayuran-daun"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 12,
    "total": 8,
    "total_pages": 1
  }
}
```

**Catatan Penggunaan:**
- Tampilkan badge **"Pilihan Favorit"** jika `item.is_featured === true`.
- Format harga: `Rp${item.price.toLocaleString('id-ID')}/${item.unit || 'kg'}`.
- Tombol **"Tanya Produk"** diarahkan ke WhatsApp dengan pesan otomatis berisi nama produk (lihat helper di Bagian 4).

---

### 3.4. Detail Produk *(Opsional)*
Digunakan jika landing page memiliki modal atau halaman detail produk.

- **Endpoint**: `GET /api/products/:slug`
- **Auth**: Tidak perlu

**Contoh Request:**
```http
GET /api/products/selada-keriting
```

**Contoh Response (`200 OK`):**
Mengembalikan 1 object produk dengan struktur field yang sama dengan item pada `GET /api/products`. Jika tidak ditemukan atau nonaktif, mengembalikan `404 Not Found`.

---

### 3.5. Logo Mitra B2B ("Brand Kuliner & Mitra Kami")
Mengambil seluruh pelanggan/mitra aktif yang memiliki logo terunggah di menu **Pelanggan** Admin Panel.

- **Endpoint**: `GET /api/partners/logos`
- **Auth**: Tidak perlu

**Contoh Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Daftar logo mitra B2B",
  "data": [
    {
      "id": 1,
      "customer_code": "PLG-0001",
      "name": "Resto Nusantara",
      "alias_name": "Nusantara Kitchen",
      "logo_url": "/uploads/logos/logo-1797845000000.png"
    }
  ]
}
```

**Catatan Penggunaan:**
- Render gambar menggunakan `resolveAssetUrl(partner.logo_url)` dengan atribut `alt={partner.alias_name || partner.name}` dan `loading="lazy"`.
- Jika array `data` masih kosong (`[]`), tampilkan placeholder/sembunyikan section secara elegan.

---

## 4. Contoh Kode Integrasi (TypeScript / Next.js)

File berikut dapat langsung disalin ke `src/lib/segarlokalApi.ts` di project Landing Page:

```ts
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

export function resolveAssetUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${BACKEND_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Mengubah nomor 08xxx / +628xxx menjadi link https://wa.me/628xxx?text=...
 */
export function buildWhatsAppUrl(phone?: string | null, message?: string): string {
  const digits = String(phone || '6282111695640').replace(/\D/g, '');
  const normalized = digits.startsWith('0')
    ? `62${digits.slice(1)}`
    : digits.startsWith('62')
      ? digits
      : `62${digits}`;

  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${normalized}${query}`;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}

export interface StoreBranding {
  store_name: string;
  store_logo_url: string | null;
  store_contact_phone: string | null;
  store_contact_email: string | null;
  store_address: string | null;
}

export interface PublicCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  product_count: number;
}

export interface PublicProduct {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  sku: string | null;
  unit: string | null;
  description: string | null;
  image_url: string | null;
  price: number;
  stock: number;
  is_featured: boolean;
  category_name: string;
  category_slug: string;
}

export interface PartnerLogo {
  id: number;
  customer_code: string | null;
  name: string;
  alias_name: string | null;
  logo_url: string;
}

async function fetchApi<T>(endpoint: string): Promise<ApiResponse<T>> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 60 }, // opsional untuk Next.js ISR (60 detik)
  });

  if (!res.ok) {
    throw new Error(`API Error ${res.status}: ${endpoint}`);
  }
  return res.json();
}

export async function getStoreBranding() {
  const res = await fetchApi<StoreBranding>('/store/branding');
  return res.data;
}

export async function getPublicCategories() {
  const res = await fetchApi<PublicCategory[]>('/categories');
  return res.data;
}

export async function getPublicProducts(params?: {
  category?: string;
  q?: string;
  featured?: boolean;
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'name_asc';
  page?: number;
  limit?: number;
}) {
  const qs = new URLSearchParams();
  if (params?.category) qs.set('category', params.category);
  if (params?.q) qs.set('q', params.q);
  if (params?.featured) qs.set('featured', 'true');
  if (params?.sort) qs.set('sort', params.sort);
  if (params?.page) qs.set('page', String(params.page));
  if (params?.limit) qs.set('limit', String(params.limit));

  const query = qs.toString() ? `?${qs.toString()}` : '';
  return fetchApi<PublicProduct[]>(`/products${query}`);
}

export async function getPartnerLogos() {
  const res = await fetchApi<PartnerLogo[]>('/partners/logos');
  return res.data;
}
```

### Contoh Penggunaan Tombol "Tanya Produk"
```ts
const waLink = buildWhatsAppUrl(
  branding.store_contact_phone,
  `Halo SegarLokal.id, saya ingin menanyakan ketersediaan dan harga terbaru untuk produk *${product.name}*.`
);
```

---

## 5. Format Error & Catatan CORS

### Format Error Standar
```json
{
  "success": false,
  "message": "Produk tidak ditemukan atau sedang tidak tersedia",
  "errors": null
}
```

### Pengaturan CORS di Backend
Pastikan domain Landing Page & local development terdaftar pada `FRONTEND_URL` di `.env` backend (dipisahkan koma tanpa slash `/` di akhir):
```env
FRONTEND_URL=http://localhost:3000,https://erp-segarlocal.vercel.app,https://lp-segarlocal.vercel.app
```
Jika FE Landing Page melakukan testing di laptop lain menggunakan port berbeda (misal `http://localhost:3001` atau `http://localhost:5173`), tambahkan origin tersebut ke `FRONTEND_URL` lalu restart server backend.
