import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { dropaApps } from "@/config/apps";
import { contactConfig } from "@/config/market";
import { siteConfig } from "@/config/site";
import { formatPhone, phoneHref } from "@/lib/format";
import { Logo } from "@/components/site-header";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About Dropa" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Partners",
    links: [
      { href: "/restaurants", label: "For restaurants" },
      { href: "/riders", label: "For riders" },
      { href: "/?type=restaurant#join", label: "Partner enquiry" },
    ],
  },
  {
    title: "Apps",
    links: dropaApps.map((a) => ({ href: a.href, label: a.name })),
  },
];

export function SiteFooter() {
  const { supportPhone, whatsapp, email, address, supportHours } = contactConfig;
  const hasContact = supportPhone || whatsapp || email || address;

  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2.4fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-sm text-white/70">{siteConfig.tagline}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">{c.title}</h2>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-white/80 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Contact</h2>
            {hasContact ? (
              <ul className="mt-4 space-y-3 text-white/80">
                {supportPhone && (
                  <li className="flex items-center gap-2">
                    <Phone className="size-4 shrink-0" aria-hidden />
                    <a href={phoneHref(supportPhone)} className="hover:text-white">{formatPhone(supportPhone)}</a>
                  </li>
                )}
                {whatsapp && (
                  <li className="flex items-center gap-2">
                    <MessageCircle className="size-4 shrink-0" aria-hidden />
                    <a href={`https://wa.me/${phoneHref(whatsapp).replace(/\D/g, "")}`} className="hover:text-white">
                      WhatsApp
                    </a>
                  </li>
                )}
                {email && (
                  <li className="flex items-center gap-2">
                    <Mail className="size-4 shrink-0" aria-hidden />
                    <a href={`mailto:${email}`} className="break-all hover:text-white">{email}</a>
                  </li>
                )}
                {address && (
                  <li className="flex items-center gap-2">
                    <MapPin className="size-4 shrink-0" aria-hidden />
                    {address}
                  </li>
                )}
                {supportHours && <li className="text-sm text-white/60">{supportHours}</li>}
              </ul>
            ) : (
              <p className="mt-4 text-white/80">
                <Link href="/?type=customer#join" className="underline decoration-primary-light underline-offset-4 hover:text-white">
                  Send us your details
                </Link>{" "}
                and the team will call you.
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-sm text-white/60 sm:flex-row sm:justify-between sm:px-6">
          <p>© {siteConfig.footer.copyrightYear} {siteConfig.name}. All Rights Reserved.</p>
          <p>{siteConfig.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
