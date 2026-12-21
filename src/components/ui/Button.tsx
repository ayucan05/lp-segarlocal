import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "yellow" | "ghost-light";
type Size = "md" | "lg";

const base =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-green text-white shadow-soft hover:bg-deep-green focus-visible:ring-brand-green focus-visible:ring-offset-cream",
  secondary:
    "border border-brand-green/30 bg-white text-brand-green hover:border-brand-green hover:bg-soft-yellow focus-visible:ring-brand-green focus-visible:ring-offset-cream",
  yellow:
    "bg-harvest-yellow text-deep-green shadow-soft hover:bg-[#FFE36E] focus-visible:ring-harvest-yellow focus-visible:ring-offset-deep-green",
  "ghost-light":
    "border border-white/40 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-deep-green",
};

const sizes: Record<Size, string> = {
  md: "px-5 text-sm",
  lg: "px-6 text-base sm:px-7",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

/** Tombol berbentuk tautan: anchor internal (#section) atau tautan eksternal. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
