"use client";

import Image, { type ImageProps } from "next/image";
import { useState, type ReactNode } from "react";

type ImageWithFallbackProps = ImageProps & {
  /** Hasil pengecekan server apakah file benar-benar ada di /public. */
  available?: boolean;
  /** Tampilan pengganti ketika gambar tidak ada atau gagal dimuat. */
  fallback: ReactNode;
};

/** next/image dengan fallback visual agar tidak pernah tampil gambar rusak. */
export function ImageWithFallback({ available = true, fallback, alt, ...props }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!available || failed) {
    return <>{fallback}</>;
  }

  return <Image alt={alt} {...props} onError={() => setFailed(true)} />;
}
