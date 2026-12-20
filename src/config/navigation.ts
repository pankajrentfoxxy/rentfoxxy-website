export type NavItem = {
  label: string;
  href: string;
  description?: string;
  /** Listed in the mobile menu only; the desktop header keeps five links. */
  isMobileOnly?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Laptop Rental", href: "/laptop-rental", description: "Short, long-term & bulk rental plans" },
  { label: "Laptop Sales", href: "/laptop-sales", description: "Corporate & bulk laptop procurement" },
  { label: "Laptops", href: "/laptops", description: "Business, developer, workstation & MacBook" },
  { label: "Industries", href: "/industries", description: "Solutions by industry" },
  { label: "About", href: "/about-us", isMobileOnly: true },
  { label: "Contact", href: "/contact-us" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Solutions",
    links: [
      { label: "Corporate Laptop Rental", href: "/laptop-rental#corporate" },
      { label: "Bulk Laptop Rental", href: "/laptop-rental#bulk" },
      { label: "Short-Term Rental", href: "/laptop-rental#short-term" },
      { label: "Laptop Sales for Corporates", href: "/laptop-sales" },
      { label: "Bulk Laptop Purchase", href: "/laptop-sales#bulk" },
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
