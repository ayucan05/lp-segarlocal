/**
 * DATA DUMMY — seluruh produk dan harga di file ini hanya contoh untuk
 * kebutuhan UI. Harga BUKAN penawaran aktual. Ganti sebelum publikasi.
 */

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
  price: number; // DUMMY — Rupiah
  unit: string;
  image: string; // path di folder /public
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

export type ProductFilter = (typeof productCategories)[number];
