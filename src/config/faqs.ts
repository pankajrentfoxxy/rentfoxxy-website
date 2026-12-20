/**
 * FAQs. Answers avoid specific prices, tenures or guarantees that have not
 * been confirmed — update them once service terms are final.
 * FAQPage schema is generated from these lists automatically.
 */
export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "Does Supply India offer laptop rental for businesses across India?",
    a: "Yes. Supply India provides laptop rental and laptop sales for businesses, startups, enterprises, IT companies and institutions. Share your delivery location in the inquiry form and our team will confirm service coverage for your city in the quotation.",
  },
  {
    q: "Can I rent and buy laptops from Supply India at the same time?",
    a: "Yes. Many businesses rent laptops for temporary staff or projects while purchasing devices for permanent roles. Select “Both” as your requirement type and we will prepare a combined quotation.",
  },
  {
    q: "What is the minimum rental duration?",
    a: "Rental duration depends on the quantity and configuration you need. We offer short-term and long-term laptop rental options — tell us your timeline and we will propose a suitable tenure in your quotation.",
  },
  {
    q: "Do you offer bulk laptop rental for large teams?",
    a: "Yes. Bulk laptop rental is one of our core services. Share the number of laptops, configuration and deployment date, and we will plan availability and delivery around your schedule.",
  },
  {
    q: "Which laptop configurations are available?",
    a: "We arrange business, premium, performance, developer and workstation laptops as well as MacBooks. Exact models and specifications are confirmed in your quotation based on availability and your team's needs.",
  },
  {
    q: "What happens if a rented laptop has a problem?",
    a: "Support, maintenance and replacement are covered as per the service terms agreed in your rental contract. These terms are stated clearly in your quotation before you confirm.",
  },
  {
    q: "Is renting laptops better than buying for my business?",
    a: "It depends on your use case. Renting usually suits temporary projects, fast-growing teams and businesses that want to conserve capital, while buying can suit long-term permanent ownership. Use our rent vs buy calculator for an estimate, or talk to our team for guidance.",
  },
  {
    q: "How do I get a quotation?",
    a: "Click “Get a Free Quote”, share your requirements — company name, number of laptops and whether you want to rent, buy or both — and our team will get back to you with a customised quotation.",
  },
];

export const rentalFaqs: Faq[] = [
  {
    q: "What types of laptop rental plans do you offer?",
    a: "We offer short-term, long-term, corporate, bulk, employee onboarding and project-based laptop rental. Plans are customised by quantity, configuration and tenure.",
  },
  {
    q: "Can I extend my laptop rental period?",
    a: "Rental extensions can be arranged based on availability and the terms of your agreement. Let your account contact know before the end of your tenure.",
  },
  {
    q: "Can I add more laptops during my rental?",
    a: "Yes. You can request additional laptops as your team grows. We will share a quotation for the additional devices and coordinate delivery.",
  },
  {
    q: "Do rented laptops come ready to use?",
    a: "Laptops are prepared to the configuration agreed in your quotation. Share any specific software or setup requirements when you submit your inquiry.",
  },
  {
    q: "Do you offer MacBook rental for business?",
    a: "Yes, MacBook rental for business is available for teams that work on macOS. Availability of specific models is confirmed in the quotation.",
  },
];

export const salesFaqs: Faq[] = [
  {
    q: "Do you sell laptops in bulk to companies?",
    a: "Yes. We support corporate laptop procurement and bulk laptop purchase with consolidated quotations and coordinated delivery.",
  },
  {
    q: "Do you sell new or refurbished laptops?",
    a: "Availability of new and refurbished laptops depends on the category and model. The condition and warranty of every device are clearly stated in your quotation.",
  },
  {
    q: "Can you recommend configurations for different roles?",
    a: "Yes. Tell us about the roles and software your team uses and we will recommend suitable configurations for each group.",
  },
  {
    q: "Should I buy or rent laptops?",
    a: "Buying suits permanent ownership; renting suits flexibility and lower upfront cost. We offer both, so we can help you compare honestly — or combine them.",
  },
];
