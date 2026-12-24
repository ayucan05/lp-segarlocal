import { Leaf } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { Navbar } from "./Navbar";

type HeaderProps = {
  storeName?: string;
  logoUrl?: string | null;
  phone?: string | null;
};

/** Announcement bar + navbar sticky. Logo dicek di server, interaksi di client. */
export function Header({ storeName, logoUrl, phone }: HeaderProps) {
  const brandName = storeName || siteConfig.name;

  return (
    <>
      <div className="hidden bg-soft-yellow sm:block">
        <p className="container flex min-h-[36px] items-center justify-center gap-2 py-1.5 text-center text-sm font-medium text-deep-green">
          <Leaf className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
          {siteConfig.announcement}
        </p>
      </div>
      <Navbar
        logo={<Logo size={52} priority src={logoUrl} alt={`Logo ${brandName}`} />}
        storeName={brandName}
        phone={phone}
      />
    </>
  );
}
