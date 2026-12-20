import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/**
 * Inner pages keep their existing header, footer and styles until their
 * redesign is approved.
 *
 * Astryx scopes theme CSS as `@scope ([data-astryx-theme="rentfoxxy"]) to
 * ([data-astryx-theme])`, and copies that attribute to <html> while the themed
 * quotation dialog is open. This wrapper carries the attribute with a
 * non-theme value, so it is a scope boundary: the theme never restyles these
 * legacy pages. `display: contents` leaves their layout untouched. Remove the
 * wrapper once these pages move to Astryx.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-astryx-theme="legacy-site" className="contents">
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
