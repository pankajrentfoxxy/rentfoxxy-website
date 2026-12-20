import { whyChoose } from "@/config/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { PartnerComparison } from "./PartnerComparison";

export function WhyChoose() {
  return (
    <Section id="why-rentfoxxy" tone="muted" labelledBy="why-title">
      <SectionHeading
        id="why-title"
        eyebrow="Why RentFoxxy"
        title={
          <>
            Not Just Laptop Rentals. <span className="text-gradient-dark">A Complete Business IT Partner.</span>
          </>
        }
        description="Getting laptops is easy. Getting the right laptops, configured, delivered on time and supported through the term — that's where a real partner makes the difference."
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {whyChoose.map((w, i) => (
          <Reveal as="li" key={w.title} delay={(i % 3) * 0.06}>
            <div className="group h-full rounded-2xl border border-ink-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition group-hover:bg-brand-500 group-hover:text-white">
                <Icon name={w.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-[17px] font-semibold text-ink-950">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{w.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <PartnerComparison />
    </Section>
  );
}
