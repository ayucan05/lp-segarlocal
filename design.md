# DESIGN.md --- Segar Lokal.id

> Dokumen spesifikasi desain dan implementasi untuk AI coding agent.
> Gunakan dokumen ini sebagai sumber utama saat membangun landing page
> **Segar Lokal.id**.
>
> **Stack wajib:** Next.js (App Router) + TypeScript + Tailwind CSS.\
> **Mode data:** seluruh konten menggunakan data dummy lokal; tidak
> perlu backend, database, autentikasi, atau API eksternal.

------------------------------------------------------------------------

## 1. Ringkasan proyek

Bangun landing page modern untuk **Segar Lokal.id**, brand
pemasok/kurator sayuran dan hasil pangan segar lokal. Website ditujukan
untuk calon pelanggan rumah tangga maupun bisnis kuliner yang ingin
mengenal brand, melihat pilihan produk, dan menghubungi tim melalui
WhatsApp.

Karakter brand: - Segar, lokal, ramah, terpercaya, dan dekat dengan
petani. - Mengutamakan kesan alami dan kualitas produk. - Visual cerah
dengan kombinasi kuning panen dan hijau daun. - Komunikasi sederhana,
hangat, dan tidak terlalu korporat.

**Tujuan utama halaman:** 1. Menjelaskan nilai dan keunggulan Segar
Lokal.id. 2. Menampilkan katalog produk contoh. 3. Mengarahkan
pengunjung untuk bertanya atau memesan melalui WhatsApp. 4. Membangun
kepercayaan melalui cerita proses, manfaat, dan testimoni dummy. 5.
Membuka ruang kolaborasi dan kemitraan bersama petani lokal, usaha
kuliner, maupun komunitas.

Jangan mengklaim sertifikasi, kapasitas pasokan, jumlah mitra, jangkauan
pengiriman, atau fakta operasional yang belum diberikan. Gunakan copy
generik dan tandai data contoh sebagai dummy di kode.

------------------------------------------------------------------------

## 2. Identitas visual dan logo

Gunakan logo yang diberikan pengguna sebagai identitas utama. File
sumber yang diberikan adalah gambar logo **Segar Lokal.id** berbentuk
emblem lingkaran kuning dengan tulisan hijau dan ilustrasi daun.

### Penanganan aset logo

-   Simpan salinan logo pada `public/images/segarlokal-logo.jpg` (atau
    format hasil optimasi yang tetap menjaga kualitas).
-   Gunakan logo dengan `next/image`.
-   Jangan menggambar ulang, mengubah tulisan, atau mengubah proporsi
    logo.
-   Untuk header, gunakan versi logo yang cukup kecil tetapi tetap
    terbaca.
-   Untuk footer atau bagian cerita brand, boleh gunakan versi lebih
    besar.
-   Background putih pada file logo dapat tetap terlihat; jangan
    memaksakan transparansi jika file sumber tidak memilikinya.

### Palet warna

Gunakan token berikut sebagai titik awal. Warna dapat disesuaikan
sedikit untuk aksesibilitas, tetapi pertahankan karakter kuning-hijau
dari logo.

  Token              Hex         Penggunaan
  ------------------ ----------- ---------------------------------
  `brand-green`      `#237A24`   Tombol utama, judul aksen, ikon
  `deep-green`       `#18551F`   Teks kuat, footer, hover
  `leaf-green`       `#58B947`   Aksen daun, label
  `harvest-yellow`   `#F7D64A`   Aksen utama, highlight, badge
  `soft-yellow`      `#FFF6CC`   Latar section lembut
  `cream`            `#FFFDF5`   Background halaman
  `surface`          `#FFFFFF`   Kartu dan panel
  `text-primary`     `#243124`   Teks utama
  `text-muted`       `#667366`   Deskripsi dan metadata
  `border`           `#E7EBDD`   Border dan divider

### Tipografi

-   Gunakan `Plus Jakarta Sans` atau `Nunito Sans` dari
    `next/font/google`.
-   Heading: tebal, ramah, dengan line-height rapat.
-   Body: mudah dibaca, ukuran dasar 16px dan line-height sekitar 1.6.
-   Hindari terlalu banyak variasi font weight.

### Bentuk dan gaya komponen

-   Kartu: radius 16--24px, border tipis, shadow sangat halus.
-   Tombol: radius pill atau 12px, tinggi minimal 44px.
-   Ikon: gunakan Lucide (`lucide-react`) dengan gaya outline.
-   Spasi: lapang, konsisten, dan tidak terlalu padat.
-   Gunakan pola garis/anyaman dari logo sebagai aksen dekoratif yang
    sangat halus pada beberapa background. Jangan sampai mengganggu
    keterbacaan.

------------------------------------------------------------------------

## 3. Arah desain dan pengalaman pengguna

Buat desain **fresh, editorial, dan approachable**. Hindari tampilan
dashboard atau marketplace yang terlalu ramai.

### Layout

-   Container maksimal sekitar `1200px`.
-   Desktop: grid 12 kolom atau layout fleksibel.
-   Tablet: 2 kolom untuk katalog.
-   Mobile: 1 kolom, navigasi ringkas, CTA mudah dijangkau.
-   Gunakan whitespace yang cukup di antara section.

### Responsive breakpoints

Ikuti breakpoint Tailwind: - Mobile: default, di bawah `640px`. -
Tablet: `sm` dan `md`. - Desktop: `lg` ke atas.

### Aksesibilitas

-   Kontras teks dan background harus memadai.
-   Semua tombol dan link dapat diakses dengan keyboard.
-   Gunakan elemen HTML semantik (`header`, `nav`, `main`, `section`,
    `footer`).
-   Semua gambar produk memiliki `alt` deskriptif.
-   State hover, focus, dan disabled harus terlihat.
-   Jangan menyampaikan informasi hanya melalui warna.

------------------------------------------------------------------------

## 4. Struktur halaman

Buat satu halaman utama di route `/` dengan urutan section berikut.

### A. Announcement bar (opsional)

Bar tipis di atas navbar dengan background `soft-yellow`.

Contoh copy: \> Temukan pilihan hasil pangan lokal yang segar untuk
kebutuhan harianmu.

Boleh dihilangkan pada mobile jika membuat header terlalu tinggi.

### B. Navbar

-   Logo Segar Lokal.id di kiri.
-   Menu: Beranda, Tentang Kami, Produk, Cara Kerja, Kemitraan, Kontak.
-   Tombol CTA: **Hubungi Kami**.
-   Navbar sticky di bagian atas dengan background putih semi-solid dan
    border bawah tipis saat halaman discroll.
-   Mobile: logo dan tombol menu hamburger; tampilkan menu
    dropdown/sheet yang sederhana.

Anchor: - Beranda → `#beranda` - Tentang Kami → `#tentang` - Produk →
`#produk` - Cara Kerja → `#cara-kerja` - Kemitraan → `#kemitraan` -
Kontak → `#kontak`

### C. Hero section

Gunakan layout dua kolom pada desktop: - Kiri: eyebrow, headline,
deskripsi, dua CTA. - Kanan: foto komposisi sayuran segar lokal dengan
bentuk organik/rounded; boleh ditambah badge kecil. - Mobile: teks lebih
dulu, visual setelah CTA.

Copy dummy: - Eyebrow: `SEGAR DARI SUMBER LOKAL` - Headline: **Pilihan
Segar dari Lokal, untuk Hidup yang Lebih Baik.** - Deskripsi:
`Segar Lokal.id menghadirkan pilihan sayuran dan hasil pangan lokal untuk menemani kebutuhan dapur sehari-hari maupun usaha kuliner.` -
CTA utama: `Jelajahi Produk` → `#produk` - CTA sekunder:
`Konsultasi via WhatsApp` → WhatsApp dummy.

Badge visual: - `Pilihan hasil lokal` - `Segar setiap hari` (gunakan
sebagai pesan brand, bukan klaim jaminan operasional).

### D. Value proposition / keunggulan

Tampilkan 3 atau 4 kartu ikon: 1. **Pilihan Lokal** --- Mengenalkan
produk dari sumber dan pelaku lokal. 2. **Pilihan Beragam** --- Beragam
jenis sayuran dan hasil pangan untuk kebutuhan berbeda. 3. **Praktis
Dipesan** --- Pengunjung dapat bertanya dan mengirim kebutuhan melalui
WhatsApp. 4. **Dekat dengan Konsumen** --- Komunikasi yang ramah dan
mudah.

Hindari angka statistik yang tidak tersedia.

### E. Tentang Segar Lokal

-   Layout foto kebun/panen di satu sisi, teks di sisi lain.
-   Judul: **Mengenal Segar Lokal.id**
-   Copy:
    `Kami percaya bahan pangan yang baik berawal dari pilihan yang tepat. Segar Lokal.id hadir untuk mendekatkan pilihan hasil lokal dengan orang-orang yang membutuhkannya, mulai dari dapur rumah hingga kebutuhan usaha kuliner.`
-   **Visi & Misi:** tampilkan dua kartu berdampingan (1 kolom pada
    mobile, 2 kolom pada tablet/desktop) di bawah pengenalan brand:
    -   **Visi:**
        `Menjadi pilihan terpercaya yang mendekatkan hasil pangan segar lokal ke setiap dapur rumah maupun usaha kuliner.`
    -   **Misi:**
        1.  `Menghadirkan pilihan sayuran dan hasil pangan lokal yang beragam untuk kebutuhan sehari-hari.`
        2.  `Membangun komunikasi yang ramah, transparan, dan mudah dijangkau bagi setiap pelanggan.`
        3.  `Mendorong kolaborasi yang saling mendukung bersama petani, pelaku lokal, dan usaha kuliner.`
-   Tambahkan CTA `Kenali Produk Kami`.

Jangan membuat sejarah perusahaan, alamat kebun, atau nama petani fiktif
seolah-olah nyata. Visi dan misi di atas merupakan draf contoh yang
dapat disesuaikan sebelum publikasi.

### F. Katalog produk

-   Judul: **Pilihan Produk Segar**
-   Deskripsi:
    `Lihat beberapa contoh produk yang dapat menjadi pilihan untuk kebutuhan dapurmu.`
-   Kategori filter: Semua, Sayuran Daun, Sayuran Buah, Umbi & Akar,
    Lainnya.
-   Grid produk 3 kolom desktop, 2 kolom tablet, 1--2 kolom mobile
    sesuai lebar.
-   Setiap kartu menampilkan gambar, nama, kategori, deskripsi singkat,
    harga dummy, dan tombol `Tanya Produk`.
-   Beri label kecil `Data contoh` di area katalog atau catatan di
    bawahnya.
-   Filter kategori harus berfungsi di sisi client.

### G. Cara kerja

Tampilkan 3 langkah: 1. **Pilih Produk** --- Jelajahi contoh katalog dan
tentukan kebutuhan. 2. **Kirim Pertanyaan** --- Hubungi tim melalui
WhatsApp untuk menanyakan ketersediaan dan harga terbaru. 3.
**Konfirmasi Pesanan** --- Lanjutkan detail pesanan langsung bersama
tim.

Jangan menyebut proses pembayaran, pengiriman, atau SLA tertentu sebagai
fakta yang sudah tersedia.

### H. Kemitraan

Section khusus (`#kemitraan`) untuk mengajak kolaborasi berbagai pihak
yang ingin tumbuh bersama Segar Lokal.id.

-   Eyebrow: `KEMITRAAN`
-   Judul: **Tumbuh Bersama Segar Lokal.id**
-   Deskripsi:
    `Kami terbuka untuk menjalin kerja sama yang saling mendukung bersama pelaku lokal, usaha kuliner, maupun komunitas.`
-   Tampilkan 3 kartu jenis kemitraan (contoh generik, tanpa klaim
    kapasitas atau syarat khusus):
    1.  **Petani & Produsen Lokal** --- Ruang kolaborasi bagi petani
        atau penghasil pangan lokal yang ingin mengenalkan hasil
        panennya lebih luas.
    2.  **Usaha Kuliner & Dapur Bisnis** --- Diskusikan kebutuhan bahan
        sayuran segar untuk restoran, kafe, katering, atau usaha kuliner
        lainnya.
    3.  **Komunitas & Reseller** --- Peluang kerja sama untuk
        menghadirkan pilihan hasil pangan lokal bagi anggota komunitas
        atau pelanggan sekitar.
-   Setiap kartu dilengkapi tombol CTA ringan (atau satu CTA utama di
    bawah grid) `Ajukan Kemitraan via WhatsApp` yang membuka WhatsApp
    dengan pesan khusus kemitraan.
-   **Sub-bagian Pelanggan & Brand Kuliner Mitra Kami:** tampilkan grid
    contoh pelanggan dan brand kuliner mitra (misalnya restoran, kafe,
    katering, usaha kuliner, kelompok tani, dan komunitas) di dalam
    section Kemitraan.
    -   Gunakan nama contoh/placeholder generik dan beri label
        `Data contoh` serta catatan singkat bahwa daftar ini merupakan
        placeholder sebelum diisi nama/logo mitra asli.
    -   Jangan mencantumkan nama brand, restoran, atau perusahaan nyata
        tanpa izin.
    -   Sediakan pengaturan data (misalnya `showPartnerShowcase`) agar
        sub-bagian ini mudah dinonaktifkan atau diganti dengan logo
        mitra asli.
-   Beri catatan kecil bahwa skema dan detail kerja sama dibahas
    langsung bersama tim. Jangan mencantumkan angka jumlah mitra, target
    pasokan, skema bagi hasil, atau minimum order tertentu.

### I. Section CTA

Background hijau dengan aksen kuning. - Headline: **Ada kebutuhan
sayuran untuk rumah atau usahamu?** - Deskripsi:
`Ceritakan kebutuhanmu. Kami siap membantu memberikan informasi produk dan penawaran.` -
Tombol: `Mulai Konsultasi`

### J. Testimoni

Buat 3 testimoni dummy yang jelas ditandai sebagai konten contoh. Jangan
menampilkan nama perusahaan atau orang nyata. Contoh: - "Pilihan
produknya mudah dipahami dan informasinya jelas." --- Pelanggan Contoh
01 - "Proses bertanya kebutuhan terasa praktis." --- Pelanggan Contoh
02 - "Tampilan katalog membantu kami mengenali pilihan produk." ---
Pelanggan Contoh 03

Jika ingin menghindari testimoni fiktif pada versi publik, siapkan
section ini sebagai komponen yang mudah dinonaktifkan melalui data.

### K. FAQ

Gunakan accordion sederhana: 1. Produk apa saja yang tersedia? 2.
Bagaimana cara menanyakan harga dan ketersediaan? 3. Apakah bisa untuk
kebutuhan usaha? 4. Bagaimana cara melakukan pemesanan?

Jawaban harus bersifat umum dan mengarahkan pengunjung untuk konfirmasi
langsung melalui WhatsApp. Jangan menjanjikan wilayah pengiriman atau
minimum order tertentu.

### L. Footer dan kontak

-   Logo.
-   Deskripsi satu kalimat.
-   Navigasi cepat.
-   Kontak dummy: WhatsApp `6281234567890`, email `halo@segarlokal.id`.
-   Tautan sosial dummy boleh disediakan sebagai placeholder, tetapi
    jangan mengarang akun aktif.
-   Copyright: `© 2026 Segar Lokal.id. Seluruh hak cipta dilindungi.`

------------------------------------------------------------------------

## 5. Data dummy

Semua data berikut hanya contoh untuk kebutuhan UI. Simpan dalam file
terpisah agar mudah diganti.

### `src/data/products.ts`

``` ts
export type ProductCategory =
  | "Sayuran Daun"
  | "Sayuran Buah"
  | "Umbi & Akar"
  | "Lainnya";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  unit: string;
  image: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "selada-keriting",
    name: "Selada Keriting",
    category: "Sayuran Daun",
    description: "Daun selada untuk salad dan pelengkap hidangan.",
    price: 18000,
    unit: "kg",
    image: "/images/products/selada.jpg",
    featured: true,
  },
  {
    id: "pakcoy",
    name: "Pakcoy",
    category: "Sayuran Daun",
    description: "Sayuran hijau untuk tumisan dan aneka menu.",
    price: 16000,
    unit: "kg",
    image: "/images/products/pakcoy.jpg",
  },
  {
    id: "tomat",
    name: "Tomat",
    category: "Sayuran Buah",
    description: "Tomat untuk masakan, saus, dan kebutuhan dapur.",
    price: 22000,
    unit: "kg",
    image: "/images/products/tomat.jpg",
    featured: true,
  },
  {
    id: "timun",
    name: "Timun",
    category: "Sayuran Buah",
    description: "Pilihan segar untuk lalapan dan olahan makanan.",
    price: 12000,
    unit: "kg",
    image: "/images/products/timun.jpg",
  },
  {
    id: "wortel",
    name: "Wortel",
    category: "Umbi & Akar",
    description: "Wortel untuk sup, tumisan, dan aneka olahan.",
    price: 17000,
    unit: "kg",
    image: "/images/products/wortel.jpg",
    featured: true,
  },
  {
    id: "kentang",
    name: "Kentang",
    category: "Umbi & Akar",
    description: "Bahan serbaguna untuk berbagai menu rumahan.",
    price: 19000,
    unit: "kg",
    image: "/images/products/kentang.jpg",
  },
  {
    id: "brokoli",
    name: "Brokoli",
    category: "Sayuran Daun",
    description: "Sayuran untuk tumisan, sup, dan menu sehat.",
    price: 28000,
    unit: "kg",
    image: "/images/products/brokoli.jpg",
  },
  {
    id: "cabai-merah",
    name: "Cabai Merah",
    category: "Sayuran Buah",
    description: "Pelengkap bumbu untuk berbagai masakan.",
    price: 35000,
    unit: "kg",
    image: "/images/products/cabai-merah.jpg",
  },
];

export const productCategories = [
  "Semua",
  "Sayuran Daun",
  "Sayuran Buah",
  "Umbi & Akar",
  "Lainnya",
] as const;
```

**Catatan:** harga di atas adalah angka dummy dalam Rupiah, bukan
penawaran harga aktual. Tampilkan format `Rp18.000/kg` dan beri
keterangan bahwa harga dapat berubah setelah konfirmasi.

### `src/data/site.ts`

``` ts
export const siteConfig = {
  name: "Segar Lokal.id",
  tagline: "Pilihan Segar dari Lokal",
  description:
    "Pilihan sayuran dan hasil pangan lokal untuk kebutuhan rumah dan usaha kuliner.",
  whatsappNumber: "6281234567890",
  whatsappMessage:
    "Halo Segar Lokal.id, saya ingin bertanya mengenai produk dan ketersediaannya.",
  email: "halo@segarlokal.id",
  navigation: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Produk", href: "#produk" },
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Kemitraan", href: "#kemitraan" },
    { label: "Kontak", href: "#kontak" },
  ],
};

// Draf contoh Visi & Misi (sesuaikan sebelum publikasi)
export const visionMission = {
  vision:
    "Menjadi pilihan terpercaya yang mendekatkan hasil pangan segar lokal ke setiap dapur rumah maupun usaha kuliner.",
  missions: [
    "Menghadirkan pilihan sayuran dan hasil pangan lokal yang beragam untuk kebutuhan sehari-hari.",
    "Membangun komunikasi yang ramah, transparan, dan mudah dijangkau bagi setiap pelanggan.",
    "Mendorong kolaborasi yang saling mendukung bersama petani, pelaku lokal, dan usaha kuliner.",
  ],
};

export const partnerships = [
  {
    title: "Petani & Produsen Lokal",
    description:
      "Ruang kolaborasi bagi petani atau penghasil pangan lokal yang ingin mengenalkan hasil panennya lebih luas.",
    icon: "sprout",
  },
  {
    title: "Usaha Kuliner & Dapur Bisnis",
    description:
      "Diskusikan kebutuhan bahan sayuran segar untuk restoran, kafe, katering, atau usaha kuliner lainnya.",
    icon: "store",
  },
  {
    title: "Komunitas & Reseller",
    description:
      "Peluang kerja sama untuk menghadirkan pilihan hasil pangan lokal bagi anggota komunitas atau pelanggan sekitar.",
    icon: "users",
  },
];

// Data contoh pelanggan & brand kuliner mitra (ganti sebelum publikasi)
export const showPartnerShowcase = true;

export const partnerBrands = [
  { name: "Dapur Nusantara Contoh", category: "Restoran" },
  { name: "Kopi & Bistro Contoh", category: "Kafe" },
  { name: "Katering Sehat Contoh", category: "Katering" },
  { name: "Warung Segar Contoh", category: "Usaha Kuliner" },
  { name: "Kelompok Tani Contoh", category: "Mitra Petani" },
  { name: "Komunitas Dapur Contoh", category: "Komunitas" },
];

export const benefits = [
  {
    title: "Pilihan Lokal",
    description: "Mengenalkan pilihan hasil pangan dari sumber lokal.",
    icon: "sprout",
  },
  {
    title: "Pilihan Beragam",
    description: "Contoh produk untuk berbagai kebutuhan dapur.",
    icon: "carrot",
  },
  {
    title: "Praktis Dipesan",
    description: "Tanyakan kebutuhan produk melalui WhatsApp.",
    icon: "message-circle",
  },
  {
    title: "Ramah dan Dekat",
    description: "Komunikasi yang sederhana dan mudah.",
    icon: "heart-handshake",
  },
];

export const testimonials = [
  {
    quote: "Pilihan produknya mudah dipahami dan informasinya jelas.",
    name: "Pelanggan Contoh 01",
    role: "Data testimoni dummy",
  },
  {
    quote: "Proses bertanya kebutuhan terasa praktis.",
    name: "Pelanggan Contoh 02",
    role: "Data testimoni dummy",
  },
  {
    quote: "Katalog membantu kami mengenali pilihan produk.",
    name: "Pelanggan Contoh 03",
    role: "Data testimoni dummy",
  },
];

export const faqs = [
  {
    question: "Produk apa saja yang tersedia?",
    answer:
      "Silakan lihat katalog contoh pada website. Untuk daftar produk yang tersedia saat ini, hubungi tim Segar Lokal.id.",
  },
  {
    question: "Bagaimana cara menanyakan harga dan ketersediaan?",
    answer:
      "Klik tombol WhatsApp dan kirim produk serta jumlah kebutuhan. Tim dapat membantu memberikan informasi lebih lanjut.",
  },
  {
    question: "Apakah bisa untuk kebutuhan usaha?",
    answer:
      "Silakan sampaikan jenis usaha dan kebutuhan produk melalui WhatsApp agar dapat didiskusikan lebih lanjut.",
  },
  {
    question: "Bagaimana cara melakukan pemesanan?",
    answer:
      "Mulai dengan menghubungi tim melalui WhatsApp untuk mengonfirmasi produk, harga, dan detail pesanan.",
  },
];
```

------------------------------------------------------------------------

## 6. Interaksi yang wajib berfungsi

1.  Navbar mengarah ke section yang benar dengan smooth scrolling.
2.  Menu mobile dapat dibuka dan ditutup.
3.  Filter kategori produk bekerja tanpa reload.
4.  Tombol `Tanya Produk` membuka WhatsApp dengan pesan yang sudah
    berisi nama produk.
5.  Tombol WhatsApp umum membuka chat dengan pesan default.
6.  FAQ accordion dapat dibuka dan ditutup.
7.  Tombol CTA mengarah ke section atau WhatsApp yang sesuai, termasuk
    CTA kemitraan dengan pesan WhatsApp khusus kemitraan.
8.  Semua link placeholder diberi `href` yang aman atau dinonaktifkan;
    jangan mengarah ke `#` tanpa tujuan.

Contoh helper WhatsApp:

``` ts
export function getWhatsAppUrl(message: string) {
  const phone = "6281234567890"; // nomor dummy, ganti sebelum publikasi
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
```

Untuk setiap produk:

``` ts
const message = `Halo Segar Lokal.id, saya ingin bertanya tentang ${product.name}. Berapa harga dan ketersediaannya?`;
```

------------------------------------------------------------------------

## 7. Struktur folder yang disarankan

``` text
segarlokal-landing/
├── public/
│   └── images/
│       ├── segarlokal-logo.jpg
│       ├── hero-vegetables.jpg
│       ├── local-farm.jpg
│       └── products/
│           ├── selada.jpg
│           ├── pakcoy.jpg
│           ├── tomat.jpg
│           ├── timun.jpg
│           ├── wortel.jpg
│           ├── kentang.jpg
│           ├── brokoli.jpg
│           └── cabai-merah.jpg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── BenefitsSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ProductSection.tsx
│   │   │   ├── HowItWorksSection.tsx
│   │   │   ├── PartnershipSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── FaqSection.tsx
│   │   │   └── ContactSection.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── ProductCard.tsx
│   │       └── WhatsAppButton.tsx
│   ├── data/
│   │   ├── products.ts
│   │   └── site.ts
│   └── lib/
│       ├── formatCurrency.ts
│       └── whatsapp.ts
├── DESIGN.md
├── package.json
└── ...
```

AI agent boleh menyesuaikan struktur minor selama pemisahan komponen,
data, dan utilitas tetap rapi.

------------------------------------------------------------------------

## 8. Ketentuan implementasi Next.js dan Tailwind

-   Gunakan Next.js App Router dan TypeScript.
-   Gunakan Tailwind CSS untuk styling; hindari membuat stylesheet besar
    yang mengulang utility Tailwind.
-   Gunakan Server Components secara default.
-   Tambahkan `"use client"` hanya pada komponen yang membutuhkan
    state/interaksi, seperti filter produk, menu mobile, dan FAQ.
-   Gunakan `next/image` untuk gambar lokal.
-   Gunakan `next/font` untuk font.
-   Gunakan `lucide-react` untuk ikon.
-   Jangan menambahkan backend atau database.
-   Jangan membuat autentikasi atau dashboard admin pada tahap ini.
-   Jangan memakai data eksternal atau API.
-   Pastikan tidak ada error TypeScript, lint, atau console error.
-   Tambahkan metadata SEO: title, description, Open Graph dasar.
-   Gunakan
    `Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })`
    untuk format harga.

### Contoh metadata

``` ts
export const metadata = {
  title: "Segar Lokal.id — Pilihan Segar dari Lokal",
  description:
    "Temukan pilihan sayuran dan hasil pangan lokal untuk kebutuhan rumah dan usaha kuliner.",
};
```

------------------------------------------------------------------------

## 9. Gambar dan aset sementara

Jika foto produk asli belum tersedia: - Gunakan placeholder lokal yang
konsisten atau gambar dummy yang dibuat untuk kebutuhan prototipe. -
Jangan mengambil gambar dari URL acak yang rawan rusak. - Pastikan
setiap path gambar yang dipakai benar-benar tersedia. - Jika belum ada
aset foto, buat fallback visual dengan background warna lembut, ikon
produk, dan nama produk. - Jangan menggunakan logo lain sebagai
pengganti logo Segar Lokal.id.

Logo dari pengguna harus dipasang pada
`public/images/segarlokal-logo.jpg`. AI agent perlu menyalin file logo
yang disediakan ke lokasi tersebut sebelum menjalankan aplikasi.

------------------------------------------------------------------------

## 10. Kriteria penerimaan (acceptance criteria)

Pekerjaan dianggap selesai jika:

-   [ ] Halaman utama selesai sesuai urutan section pada dokumen (termasuk Visi & Misi pada bagian Tentang Kami).
-   [ ] Logo Segar Lokal.id tampil dengan proporsi benar.
-   [ ] Palet kuning-hijau konsisten dengan identitas logo.
-   [ ] Tampilan responsif pada mobile, tablet, dan desktop.
-   [ ] Katalog membaca data dari `src/data/products.ts`.
-   [ ] Filter kategori produk berfungsi.
-   [ ] Harga tampil dalam format Rupiah dan diberi label data contoh.
-   [ ] CTA WhatsApp menggunakan nomor dummy dari konfigurasi.
-   [ ] Tombol Tanya Produk menyertakan nama produk pada pesan WhatsApp.
-   [ ] FAQ accordion berfungsi.
-   [ ] Section Kemitraan tampil dengan 3 jenis kolaborasi, sub-bagian contoh Pelanggan & Brand Kuliner Mitra (berlabel data contoh), dan CTA WhatsApp kemitraan.
-   [ ] Tidak ada link atau tombol utama yang mati.
-   [ ] Tidak ada klaim bisnis, testimoni, atau angka yang disajikan
    sebagai fakta.
-   [ ] Tidak ada error TypeScript, lint, atau runtime.
-   [ ] Metadata SEO tersedia.

------------------------------------------------------------------------

## 11. Instruksi akhir untuk AI coding agent

Implementasikan website secara menyeluruh berdasarkan dokumen ini. Mulai
dengan memeriksa struktur project yang sudah ada. Jika project belum
tersedia, buat project Next.js App Router dengan TypeScript dan Tailwind
CSS.

Prioritaskan hasil visual yang rapi dan konsisten, bukan sekadar
memenuhi daftar komponen. Pastikan hero section kuat, katalog produk
menarik, CTA WhatsApp mudah ditemukan, dan pengalaman mobile nyaman.

Setelah implementasi: 1. Jalankan development/build check yang tersedia.
2. Perbaiki error yang ditemukan. 3. Pastikan semua gambar memiliki
fallback. 4. Laporkan file penting yang dibuat dan cara menjalankan
project. 5. Tandai dengan jelas seluruh data dummy yang perlu diganti
sebelum website dipublikasikan.

**Jangan menganggap nomor WhatsApp, email, harga, testimoni, atau foto
contoh sebagai data produksi.**
