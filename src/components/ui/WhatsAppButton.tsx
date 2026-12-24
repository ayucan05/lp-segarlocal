import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "./Button";

type WhatsAppButtonProps = {
  message?: string;
  phone?: string | null;
  children?: ReactNode;
  variant?: "primary" | "secondary" | "yellow" | "ghost-light";
  size?: "md" | "lg";
  className?: string;
  ariaLabel?: string;
};

/** Membuka chat WhatsApp di tab baru menggunakan nomor dari branding API (fallback ke siteConfig). */
export function WhatsAppButton({
  message,
  phone,
  children = "Hubungi Kami",
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: WhatsAppButtonProps) {
  return (
    <ButtonLink
      href={getWhatsAppUrl(message, phone)}
      external
      variant={variant}
      size={size}
      className={className}
      aria-label={ariaLabel}
    >
      <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
      <span>{children}</span>
    </ButtonLink>
  );
}
