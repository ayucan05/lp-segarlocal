import { getWhatsAppUrl } from "@/lib/whatsapp";

type FloatingWhatsAppProps = {
  phone?: string | null;
  message?: string;
};

/**
 * Tombol logo WhatsApp mengambang di pojok kanan bawah untuk menghubungi penjual.
 */
export function FloatingWhatsApp({ phone, message }: FloatingWhatsAppProps) {
  return (
    <a
      href={getWhatsAppUrl(message, phone)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat penjual via WhatsApp"
      title="Chat via WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.65)] ring-4 ring-white/90 transition duration-200 hover:scale-105 hover:bg-[#1EBE5D] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green sm:bottom-6 sm:right-6"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.29.598 4.524 1.734 6.494L3 29l6.678-1.714A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3zm0 23.79a10.75 10.75 0 0 1-5.48-1.5l-.394-.234-3.963 1.017 1.058-3.864-.256-.406A10.74 10.74 0 0 1 5.21 16c0-5.95 4.842-10.79 10.792-10.79S26.79 10.05 26.79 16 21.952 26.79 16.002 26.79zm5.92-8.08c-.324-.162-1.92-.948-2.218-1.056-.298-.108-.514-.162-.73.162-.216.324-.838 1.056-1.028 1.272-.19.216-.38.244-.704.082-.324-.162-1.37-.505-2.61-1.61-.964-.86-1.616-1.922-1.806-2.246-.19-.324-.02-.5.142-.662.146-.146.324-.38.486-.568.162-.19.216-.324.324-.54.108-.216.054-.406-.027-.568-.081-.162-.73-1.76-1-2.41-.264-.634-.532-.548-.73-.558l-.622-.01c-.216 0-.568.08-0.866.405-.298.324-1.136 1.11-1.136 2.708s1.164 3.14 1.326 3.356c.162.216 2.29 3.496 5.546 4.902.774.334 1.378.534 1.85.684.778.248 1.486.212 2.046.128.624-.093 1.92-.785 2.19-1.542.27-.758.27-1.408.19-1.542-.082-.135-.298-.216-.622-.378z" />
      </svg>

      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-deep-green px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lift transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:inline-block">
        Chat via WhatsApp
      </span>
    </a>
  );
}
