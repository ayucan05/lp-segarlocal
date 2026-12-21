import fs from "node:fs";
import path from "node:path";

/**
 * Mengecek apakah aset lokal benar-benar ada di folder /public (server only).
 * Dipakai agar komponen dapat menampilkan fallback visual (bukan gambar rusak)
 * ketika foto/logo belum disediakan.
 */
export function publicAssetExists(src: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
  } catch {
    return false;
  }
}
