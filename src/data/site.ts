/**
 * KONFIGURASI SITUS
 * ⚠️ Nomor WhatsApp, email, tautan sosial, dan testimoni di bawah adalah
 * DATA DUMMY. Ganti dengan data asli sebelum website dipublikasikan.
 */

export type NavItem = { label: string; href: string };

export const siteConfig = {
  name: "Segar Lokal.id",
  tagline: "Pilihan Segar dari Lokal",
  description:
    "Pilihan sayuran dan hasil pangan lokal untuk kebutuhan rumah dan usaha kuliner.",
  whatsappNumber: "6281234567890", // DUMMY — ganti sebelum publikasi
  whatsappMessage:
    "Halo Segar Lokal.id, saya ingin bertanya mengenai produk dan ketersediaannya.",
  email: "halo@segarlokal.id", // DUMMY — ganti sebelum publikasi
  logo: "/images/segarlokal-logo.jpg",
  announcement:
    "Temukan pilihan hasil pangan lokal yang segar untuk kebutuhan harianmu.",
  navigation: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Produk", href: "#produk" },
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Kemitraan", href: "#kemitraan" },
    { label: "Kontak", href: "#kontak" },
  ] satisfies NavItem[],
};

/** Draf contoh Visi & Misi — sesuaikan dengan rumusan resmi sebelum publikasi. */
export const visionMission = {
  vision:
    "Menjadi pilihan terpercaya yang mendekatkan hasil pangan segar lokal ke setiap dapur rumah maupun usaha kuliner.",
  missions: [
    "Menghadirkan pilihan sayuran dan hasil pangan lokal yang beragam untuk kebutuhan sehari-hari.",
    "Membangun komunikasi yang ramah, transparan, dan mudah dijangkau bagi setiap pelanggan.",
    "Mendorong kolaborasi yang saling mendukung bersama petani, pelaku lokal, dan usaha kuliner.",
  ],
};

export type BenefitIcon = "sprout" | "carrot" | "message-circle" | "heart-handshake";

export const benefits: { title: string; description: string; icon: BenefitIcon }[] = [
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

export const howItWorks = [
  {
    title: "Pilih Produk",
    description: "Jelajahi contoh katalog dan tentukan kebutuhan.",
  },
  {
    title: "Kirim Pertanyaan",
    description:
      "Hubungi tim melalui WhatsApp untuk menanyakan ketersediaan dan harga terbaru.",
  },
  {
    title: "Konfirmasi Pesanan",
    description: "Lanjutkan detail pesanan langsung bersama tim.",
  },
];

export type PartnershipIcon = "sprout" | "store" | "users";

/**
 * DATA CONTOH KEMITRAAN — skema dan detail kerja sama dibahas langsung bersama tim.
 * Tidak mencantumkan klaim kapasitas, jumlah mitra, atau minimum order.
 */
export const partnerships: {
  title: string;
  description: string;
  icon: PartnershipIcon;
}[] = [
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

export type PartnerBrandIcon = "utensils" | "coffee" | "chef-hat" | "store" | "sprout" | "users";

/**
 * DATA DUMMY PELANGGAN & BRAND KULINER MITRA — bukan daftar mitra nyata.
 * Set `showPartnerShowcase` ke `false` untuk menyembunyikan sub-bagian ini
 * pada versi publik, atau ganti dengan nama/logo mitra asli.
 */
export const showPartnerShowcase = true;

export const partnerBrands: {
  name: string;
  category: string;
  icon: PartnerBrandIcon;
}[] = [
  { name: "Dapur Nusantara Contoh", category: "Restoran", icon: "utensils" },
  { name: "Kopi & Bistro Contoh", category: "Kafe", icon: "coffee" },
  { name: "Katering Sehat Contoh", category: "Katering", icon: "chef-hat" },
  { name: "Warung Segar Contoh", category: "Usaha Kuliner", icon: "store" },
  { name: "Kelompok Tani Contoh", category: "Mitra Petani", icon: "sprout" },
  { name: "Komunitas Dapur Contoh", category: "Komunitas", icon: "users" },
];

/**
 * TESTIMONI DUMMY — bukan ulasan pelanggan nyata.
 * Set `showTestimonials` ke `false` untuk menyembunyikan section ini
 * pada versi publik.
 */
export const showTestimonials = true;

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

/**
 * Tautan sosial PLACEHOLDER — belum ada akun aktif.
 * Isi `href` dengan URL asli; selama `href` null, tautan ditampilkan
 * dalam keadaan nonaktif.
 */
export const socialLinks: { label: "Instagram" | "Facebook"; href: string | null }[] = [
  { label: "Instagram", href: null },
  { label: "Facebook", href: null },
];
