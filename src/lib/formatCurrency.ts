const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Contoh: formatCurrency(18000) → "Rp18.000" */
export function formatCurrency(value: number): string {
  // Intl menyisipkan spasi tak-putus setelah "Rp"; hapus agar sesuai format "Rp18.000".
  return rupiah.format(value).replace(/\s/g, "");
}

/** Contoh: formatPrice(18000, "kg") → "Rp18.000/kg" */
export function formatPrice(value: number, unit: string): string {
  return `${formatCurrency(value)}/${unit}`;
}
