import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/config/navigation";
import { siteConfig, socialLinks, telLink, whatsappLink } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "./Logo";

export function Footer() {
  const { contact, address } = siteConfig;
  const phone = telLink();
  const wa = whatsappLink();
  const socials = socialLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
      <Container className="relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-400">
              Laptop rental and laptop sales for businesses, startups, enterprises and institutions across India.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {phone && (
                <li>
                  <a href={phone} className="inline-flex items-center gap-2.5 transition hover:text-white">
                    <Phone className="size-4 text-brand-400" aria-hidden /> {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 transition hover:text-white">
                    <Mail className="size-4 text-brand-400" aria-hidden /> {contact.email}
                  </a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 transition hover:text-white">
                    <WhatsAppIcon className="size-4 text-brand-400" /> WhatsApp us
                  </a>
                </li>
              )}
              {address && (
                <li className="flex gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                  <address className="not-italic">
                    {address.streetAddress}, {address.addressLocality}, {address.addressRegion} {address.postalCode}
                  </address>
                </li>
              )}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="text-sm font-semibold text-white">{group.title}</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-ink-400 transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          {socials.length > 0 && (
            <ul className="flex gap-4">
              {socials.map((s) => (
                <li key={s.network}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="capitalize transition hover:text-white">
                    {s.network === "x" ? "X" : s.network}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </footer>
  );
}
