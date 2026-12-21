# Segar Lokal.id — Landing Page

Next.js 13.5 (App Router) + TypeScript + Tailwind CSS. Spesifikasi lengkap: [design.md](./design.md).

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build produksi
npm start          # jalankan hasil build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

> Next.js 13.5 dipilih karena Node.js yang terpasang v18.8. Jika Node.js diperbarui ke ≥ 18.18, project dapat di-upgrade ke Next.js 14/15.

## ⚠️ Data dummy yang wajib diganti sebelum publikasi

| Data | Lokasi |
| --- | --- |
| Nomor WhatsApp `6281234567890` | `src/data/site.ts` → `siteConfig.whatsappNumber` |
| Email `halo@segarlokal.id` | `src/data/site.ts` → `siteConfig.email` |
| Tautan sosial (saat ini nonaktif) | `src/data/site.ts` → `socialLinks` |
| Testimoni contoh | `src/data/site.ts` → `testimonials` (sembunyikan: `showTestimonials = false`) |
| Logo pelanggan & brand kuliner mitra contoh | `src/data/site.ts` → `partnerBrands` & `public/images/partners/` (sembunyikan: `showPartnerShowcase = false`) |
| Draf contoh Visi & Misi | `src/data/site.ts` → `visionMission` |
| Produk & harga contoh | `src/data/products.ts` |
| Foto hero & produk (gambar AI contoh) | `public/images/` |
| Domain untuk metadata SEO | `src/app/layout.tsx` → `metadataBase` |

## Fallback gambar

Semua gambar memakai `ImageWithFallback`. Ketersediaan file dicek di server (`src/lib/assets.ts`).
Jika file tidak ada atau gagal dimuat, yang tampil adalah visual pengganti (ikon + nama produk, kolase, atau wordmark logo), bukan gambar rusak.
