import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Get a Laptop Rental Quote",
  description:
    "Contact RentFoxxy for corporate laptop rental, bulk laptop rental and laptop sales. Submit your requirement, call or WhatsApp our team for a customised quotation.",
  path: "/contact-us",
});

export default function ContactPage() {
  const { contact, address, mapEmbedUrl } = siteConfig;
  const phone = telLink();
  const wa = whatsappLink();

  const cards = [
    phone && { icon: <Phone className="size-5" aria-hidden />, label: "Call us", value: contact.phone, href: phone },
    contact.email && {
      icon: <Mail className="size-5" aria-hidden />,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    wa && { icon: <WhatsAppIcon className="size-5" />, label: "WhatsApp", value: "Chat with our team", href: wa, external: true },
    address && {
      icon: <MapPin className="size-5" aria-hidden />,
      label: "Office",
      value: `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`,
    },
    contact.hours && { icon: <Clock className="size-5" aria-hidden />, label: "Business hours", value: contact.hours },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string; href?: string; external?: boolean }[];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        crumbs={[{ name: "Contact Us", href: "/contact-us" }]}
        title={
          <>
            Let&apos;s find the right laptops <span className="text-gradient">for your team</span>
          </>
        }
        description="Tell us about your requirement — rental, purchase or both. Our team will get back to you with the right quotation."
      />

      <Section id="quote" tone="muted" className="scroll-mt-20" labelledBy="contact-form-title">
        <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-lift sm:p-10">
            <h2 id="contact-form-title" className="text-2xl font-semibold text-ink-950 sm:text-3xl">
              Submit your requirement
            </h2>
            <p className="mt-2 text-ink-500">Takes under a minute. Fields marked * are required.</p>
            <InquiryForm className="mt-8" formId="contact-page" showMessage submitLabel="Get My Free Quote" />
          </div>

          <aside aria-label="Contact details" className="space-y-4 lg:sticky lg:top-28">
            {cards.length > 0 ? (
              cards.map((c) => {
                const inner = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">{c.icon}</span>
                    <span>
                      <span className="block text-sm text-ink-400">{c.label}</span>
                      <span className="mt-0.5 block font-medium text-ink-900">{c.value}</span>
                    </span>
                  </>
                );
                const cls = "flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition";
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}
                    className={`${cls} hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className={cls}>
                    {inner}
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-ink-100 bg-white p-6 text-ink-500 shadow-soft">
                Submit the form and a member of our team will contact you on the mobile number you provide.
              </div>
            )}
            <div className="rounded-2xl bg-ink-950 p-6 text-white">
              <p className="font-semibold">Bulk or urgent requirement?</p>
              <p className="mt-1.5 text-sm text-ink-300">
                Mention the quantity and your deployment date in the form so we can prioritise availability planning.
              </p>
            </div>
          </aside>
        </div>

        {mapEmbedUrl && (
          <div className="mt-12 overflow-hidden rounded-3xl border border-ink-100 shadow-soft">
            <iframe
              src={mapEmbedUrl}
              title={`${siteConfig.name} office location on Google Maps`}
              className="h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        )}
      </Section>
    </>
  );
}
