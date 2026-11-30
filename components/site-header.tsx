import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buttonClass } from "@/components/ui";

export const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/restaurants", label: "For restaurants" },
  { href: "/riders", label: "For riders" },
  { href: "/about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
      <span
        aria-hidden
        className={`flex size-9 items-center justify-center rounded-xl text-lg font-black ${
          onDark ? "bg-white text-primary" : "bg-primary text-white"
        }`}
      >
        d
      </span>
      <span className={`text-2xl font-extrabold tracking-tight ${onDark ? "text-white" : "text-ink"}`}>
        {siteConfig.name}
      </span>
    </Link>
  );
}

/** Server-rendered header; the mobile menu uses <details> so it needs no JavaScript. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-semibold text-muted transition-colors hover:text-primary">
              {l.label}
            </Link>
          ))}
          <Link href="/#apps" className={`${buttonClass("primary")} h-10 px-5 text-sm`}>
            Get the app
          </Link>
        </nav>
        <details className="relative lg:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-xl text-primary hover:bg-lavender [&::-webkit-details-marker]:hidden">
            <Menu className="size-6" aria-hidden />
            <span className="sr-only">Open menu</span>
          </summary>
          <nav
            className="absolute right-0 mt-2 flex w-60 flex-col rounded-card border border-line bg-white p-2 shadow-lift"
            aria-label="Mobile"
          >
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl px-4 py-3 text-base font-medium text-ink hover:bg-lavender">
                {l.label}
              </Link>
            ))}
            <Link href="/#apps" className={`${buttonClass("primary")} mt-1`}>
              Get the app
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
