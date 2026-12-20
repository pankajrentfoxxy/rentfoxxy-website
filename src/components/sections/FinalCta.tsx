import { Phone } from "lucide-react";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { QuoteButton } from "@/components/inquiry/QuoteButton";
import { Reveal } from "@/components/motion/Reveal";

export function FinalCta({
  title = "Ready to equip your team with the right laptops?",
  description = "Tell us what you need — rental, purchase or both. Our team will get back to you with a customised quotation.",
  primaryLabel = "Get a Free Quote",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
}) {
  const phone = telLink();
  const wa = whatsappLink();
  return (
    <section aria-labelledby="final-cta-title" className="relative bg-white px-4 py-20 sm:py-24">
      <Container className="px-0 sm:px-0 lg:px-0">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark mask-radial" />
          <div aria-hidden className="absolute -left-24 -top-24 -z-10 size-96 rounded-full bg-brand-500/35 blur-[100px]" />
          <div aria-hidden className="absolute -bottom-32 -right-16 -z-10 size-96 rounded-full bg-glow/20 blur-[100px]" />
          <h2 id="final-cta-title" className="mx-auto max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-300">{description}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <QuoteButton size="lg" formId="final-cta">
              {primaryLabel}
            </QuoteButton>
            {wa ? (
              <ButtonLink href={wa} external variant="outline-light" size="lg">
                <WhatsAppIcon className="size-4.5" /> WhatsApp Us
              </ButtonLink>
            ) : phone ? (
              <ButtonLink href={phone} variant="outline-light" size="lg">
                <Phone className="size-4.5" aria-hidden /> Call {siteConfig.contact.phone}
              </ButtonLink>
            ) : (
              <ButtonLink href="/contact-us" variant="outline-light" size="lg">
                Talk to Our Team
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
