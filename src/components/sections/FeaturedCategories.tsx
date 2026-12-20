import { laptopCategories } from "@/config/laptops";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { LaptopCard } from "@/components/laptops/LaptopCard";

export function FeaturedCategories({
  ids,
  title,
  description,
  tone = "white",
}: {
  ids?: string[];
  title?: React.ReactNode;
  description?: string;
  tone?: "white" | "muted";
}) {
  const items = ids ? laptopCategories.filter((c) => ids.includes(c.id)) : laptopCategories;
  return (
    <Section id="laptop-categories" tone={tone} labelledBy="categories-title">
      <SectionHeading
        id="categories-title"
        eyebrow="Laptop Categories"
        title={
          title ?? (
            <>
              Business-ready laptops for <span className="text-gradient-dark">every role</span>
            </>
          )
        }
        description={
          description ??
          "From everyday business laptops to developer machines, mobile workstations and MacBooks — available on rent or purchase."
        }
      />
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => (
          <Reveal as="li" key={c.id} delay={(i % 3) * 0.06}>
            <LaptopCard c={c} />
          </Reveal>
        ))}
      </ul>
      <div className="mt-12 flex justify-center">
        <ButtonLink href="/laptops" variant="dark" size="lg">
          View All Laptop Categories
        </ButtonLink>
      </div>
    </Section>
  );
}
