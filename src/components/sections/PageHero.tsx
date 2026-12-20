import { Breadcrumbs, type Crumb } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

/** Dark hero used on inner pages: breadcrumb, H1, intro and CTAs. */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  crumbs: Crumb[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pb-16 pt-28 text-white sm:pt-32 lg:pb-24 lg:pt-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-dark mask-fade-b" />
      <div aria-hidden className="absolute -right-32 -top-40 -z-10 size-[34rem] rounded-full bg-brand-500/20 blur-[120px]" />
      <div aria-hidden className="absolute -left-40 bottom-0 -z-10 size-[24rem] rounded-full bg-glow/10 blur-[110px]" />
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "mt-10 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]" : "mt-10"}>
          <div className="max-w-3xl">
            <Eyebrow dark>{eyebrow}</Eyebrow>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{description}</p>
            {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
