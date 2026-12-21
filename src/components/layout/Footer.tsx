import { Facebook, Instagram, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig, socialLinks } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";

const socialIcon = { Instagram, Facebook } as const;

function formatPhone(raw: string) {
  // 6281234567890 → +62 812-3456-7890
  const local = raw.replace(/^62/, "");
  return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
}

export function Footer() {
  return (
    <footer id="kontak" aria-labelledby="footer-heading" className="relative overflow-hidden bg-deep-green text-white">
      <div className="pointer-events-none absolute inset-0 bg-weave-light" aria-hidden="true" />
      <h2 id="footer-heading" className="sr-only">
        Kontak dan informasi {siteConfig.name}
      </h2>

      <div className="container relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <span className="inline-flex w-fit rounded-full bg-white p-1.5">
            <Logo size={88} />
          </span>
          <p className="max-w-sm text-white/80">{siteConfig.description}</p>
          <div className="flex gap-2">
            {socialLinks.map(({ label, href }) => {
              const Icon = socialIcon[label];
              const cls =
                "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-colors";
              return href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`${cls} hover:bg-white/10`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={label}
                  aria-disabled="true"
                  title={`${label} (segera hadir)`}
                  className={`${cls} cursor-not-allowed opacity-50`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">{label} (belum tersedia)</span>
                </span>
              );
            })}
          </div>
        </div>

        <nav aria-label="Navigasi cepat" className="lg:col-span-3">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-harvest-yellow">Navigasi</h3>
          <ul className="flex flex-col gap-1">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[40px] items-center rounded-lg text-white/80 transition-colors hover:text-harvest-yellow"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-harvest-yellow">Kontak</h3>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/15 p-3 transition-colors hover:bg-white/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-harvest-yellow text-deep-green">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs text-white/60">WhatsApp</span>
                  <span className="font-semibold group-hover:text-harvest-yellow">
                    {formatPhone(siteConfig.whatsappNumber)}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/15 p-3 transition-colors hover:bg-white/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-harvest-yellow text-deep-green">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs text-white/60">Email</span>
                  <span className="font-semibold group-hover:text-harvest-yellow">{siteConfig.email}</span>
                </span>
              </a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-white/50">Kontak di atas merupakan data contoh.</p>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <p className="container py-6 text-center text-sm text-white/70">
          © 2026 Segar Lokal.id. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
