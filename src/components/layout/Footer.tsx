import { Facebook, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig, socialLinks } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";

const socialIcon = { Instagram, Facebook } as const;

function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  const local = digits.startsWith("62")
    ? digits.slice(2)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits;
  if (local.length >= 10) {
    return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
  }
  return raw;
}

const headingCls = "mb-3 text-xs font-bold uppercase tracking-[0.16em] text-harvest-yellow";
const linkCls = "text-sm text-white/80 transition-colors hover:text-harvest-yellow";

type FooterProps = {
  storeName?: string;
  logoUrl?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  isLiveBranding?: boolean;
};

export function Footer({
  storeName,
  logoUrl,
  phone,
  email,
  address,
  isLiveBranding = false,
}: FooterProps) {
  const brandName = storeName || siteConfig.name;
  const contactPhone = phone || siteConfig.whatsappNumber;
  const contactEmail = email || siteConfig.email;
  const formattedAddress = address ? address.replace(/\r?\n/g, ", ") : null;

  return (
    <footer id="kontak" aria-labelledby="footer-heading" className="relative bg-deep-green text-white">
      <h2 id="footer-heading" className="sr-only">
        Kontak dan informasi {brandName}
      </h2>

      <div className="container grid gap-8 py-10 md:grid-cols-3 md:gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Logo size={52} src={logoUrl} alt={`Logo ${brandName}`} />
            <span className="text-lg font-extrabold">{brandName}</span>
          </div>
          <p className="max-w-xs text-sm text-white/75">{siteConfig.description}</p>
          <div className="flex gap-2">
            {socialLinks.map(({ label, href }) => {
              const Icon = socialIcon[label];
              const cls =
                "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition-colors";
              return href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`${cls} hover:bg-white/10`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={label}
                  aria-disabled="true"
                  title={`${label} (segera hadir)`}
                  className={`${cls} cursor-not-allowed opacity-50`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">{label} (belum tersedia)</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Navigasi */}
        <nav aria-label="Navigasi cepat">
          <h3 className={headingCls}>Navigasi</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkCls}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kontak */}
        <div>
          <h3 className={headingCls}>Kontak</h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <a
                href={getWhatsAppUrl(undefined, contactPhone)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 ${linkCls}`}
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-harvest-yellow" aria-hidden="true" />
                <span>
                  <span className="sr-only">WhatsApp: </span>
                  {formatPhone(contactPhone)}
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contactEmail}`} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                <Mail className="h-4 w-4 shrink-0 text-harvest-yellow" aria-hidden="true" />
                <span>
                  <span className="sr-only">Email: </span>
                  {contactEmail}
                </span>
              </a>
            </li>
            {formattedAddress && (
              <li className="flex items-start gap-2.5 text-sm text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-harvest-yellow" aria-hidden="true" />
                <span>{formattedAddress}</span>
              </li>
            )}
          </ul>
          {!isLiveBranding && <p className="mt-2 text-xs text-white/50">Kontak di atas merupakan data contoh.</p>}
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container py-4 text-center text-xs text-white/60">
          © 2026 {brandName}. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
