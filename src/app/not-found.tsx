import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  // Outside the Astryx theme scope, like the other legacy pages (see (site)/layout.tsx).
  return (
    <div data-astryx-theme="legacy-site" className="contents">
      <Header />
      <main id="main">
        <section className="relative overflow-hidden bg-ink-950 pb-28 pt-40 text-white">
          <div
            aria-hidden
            className="absolute inset-0 bg-grid-dark mask-radial"
          />
          <Container className="relative text-center">
            <p className="font-mono text-sm text-brand-300">404</p>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
              This page could not be found
            </h1>
            <p className="mx-auto mt-4 max-w-md text-ink-300">
              The page may have moved. Explore our laptop rental and sales
              solutions instead.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/">Back to Home</ButtonLink>
              <ButtonLink href="/laptop-rental" variant="outline-light">
                Laptop Rental
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
