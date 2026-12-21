export type NavItem = {
  label: string;
  href: string;
  description?: string;
  /** Listed in the mobile menu only, not in the desktop header. */
  isMobileOnly?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Laptop on Rent", href: "/laptop-rental", description: "Short, long-term & bulk rental plans" },
  // No page yet: links to /locations ahead of the page being built.
  { label: "Location", href: "/locations" },
  { label: "Contact Us", href: "/contact-us" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Solutions",
    links: [
      { label: "Corporate Laptop Rental", href: "/laptop-rental#corporate" },
      { label: "Bulk Laptop Rental", href: "/laptop-rental#bulk" },
      { label: "Short-Term Rental", href: "/laptop-rental#short-term" },
    ],
  },
  {
    title: "Laptops",
    links: [
      { label: "Business Laptops", href: "/laptops#business" },
      { label: "Developer Laptops", href: "/laptops#developer" },
      { label: "Workstation Laptops", href: "/laptops#workstation" },
      { label: "MacBook for Business", href: "/laptops#macbook" },
      { label: "All Categories", href: "/laptops" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Supply India", href: "/about-us" },
      { label: "Industries We Serve", href: "/industries" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Get a Free Quote", href: "/contact-us#quote" },
    ],
  },
];
