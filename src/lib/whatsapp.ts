import { siteConfig } from "@/data/site";

/** Membuat URL wa.me dengan pesan yang sudah terisi. Nomor dari siteConfig (DUMMY). */
export function getWhatsAppUrl(message: string = siteConfig.whatsappMessage): string {
  const phone = siteConfig.whatsappNumber; // nomor dummy, ganti sebelum publikasi
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getProductMessage(productName: string): string {
  return `Halo Segar Lokal.id, saya ingin bertanya tentang ${productName}. Berapa harga dan ketersediaannya?`;
}

export function getPartnershipMessage(partnerType?: string): string {
  if (partnerType) {
    return `Halo Segar Lokal.id, saya tertarik menjalin kemitraan sebagai ${partnerType}. Boleh berdiskusi lebih lanjut?`;
  }
  return "Halo Segar Lokal.id, saya tertarik untuk menjalin kemitraan. Boleh berdiskusi lebih lanjut?";
}
