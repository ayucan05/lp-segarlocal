export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://planner.hsgalfath.com/api";

export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export function resolveAssetUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${BACKEND_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Mengubah nomor 08xxx / +628xxx menjadi link https://wa.me/628xxx?text=...
 */
export function buildWhatsAppUrl(phone?: string | null, message?: string): string {
  const digits = String(phone || "6282111695640").replace(/\D/g, "");
  const normalized = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits.startsWith("62")
      ? digits
      : `62${digits}`;

  const query = message ? `?text=${encodeURIComponent(message)}` : "";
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
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`API Error ${res.status}: ${endpoint}`);
  }
  return res.json();
}

export async function getStoreBranding(): Promise<StoreBranding> {
  const res = await fetchApi<StoreBranding>("/store/branding");
  return res.data;
}

export async function getPublicCategories(): Promise<PublicCategory[]> {
  const res = await fetchApi<PublicCategory[]>("/categories");
  return res.data;
}

export async function getPublicProducts(params?: {
  category?: string;
  q?: string;
  featured?: boolean;
  sort?: "newest" | "price_asc" | "price_desc" | "name_asc";
  page?: number;
  limit?: number;
}): Promise<ApiResponse<PublicProduct[]>> {
  const qs = new URLSearchParams();
  if (params?.category) qs.set("category", params.category);
  if (params?.q) qs.set("q", params.q);
  if (params?.featured) qs.set("featured", "true");
  if (params?.sort) qs.set("sort", params.sort);
  if (params?.page) qs.set("page", String(params.page));
  if (params?.limit) qs.set("limit", String(params.limit));

  const query = qs.toString() ? `?${qs.toString()}` : "";
  return fetchApi<PublicProduct[]>(`/products${query}`);
}

export async function getPublicProductBySlug(slug: string): Promise<PublicProduct> {
  const res = await fetchApi<PublicProduct>(`/products/${encodeURIComponent(slug)}`);
  return res.data;
}

export async function getPartnerLogos(): Promise<PartnerLogo[]> {
  const res = await fetchApi<PartnerLogo[]>("/partners/logos");
  return res.data;
}
