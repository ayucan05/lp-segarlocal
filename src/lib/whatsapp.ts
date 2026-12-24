import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "./segarlokalApi";

/** Membuat URL wa.me dengan pesan dan nomor WA dari branding API (fallback ke siteConfig). */
export function getWhatsAppUrl(
  message: string = siteConfig.whatsappMessage,
  phone?: string | null,
): string {
  return buildWhatsAppUrl(phone || siteConfig.whatsappNumber, message);
}

export function getProductMessage(productName: string): string {
  return `Halo SegarLokal.id, saya ingin menanyakan ketersediaan dan harga terbaru untuk produk *${productName}*.`;
}

export function getPartnershipMessage(partnerType?: string): string {
  if (partnerType) {
    return `Halo Segar Lokal.id, saya tertarik menjalin kemitraan sebagai ${partnerType}. Boleh berdiskusi lebih lanjut?`;
  }
  return "Halo Segar Lokal.id, saya tertarik untuk menjalin kemitraan. Boleh berdiskusi lebih lanjut?";
}
