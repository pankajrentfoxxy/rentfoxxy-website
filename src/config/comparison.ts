/**
 * Comparison data. Every row here is a general, defensible statement — no
 * competitor names, prices or unverified performance claims.
 * Edit freely as Supply India's service terms are finalised.
 */

export type RentBuyRow = {
  parameter: string;
  renting: string;
  buying: string;
  /** Which side generally benefits — used only for subtle highlighting. */
  favours: "rent" | "buy" | "neutral";
};

export const rentVsBuy: RentBuyRow[] = [
  { parameter: "Initial Investment", renting: "Lower upfront investment", buying: "Higher upfront investment", favours: "rent" },
  { parameter: "Scalability", renting: "Flexible scaling", buying: "Requires additional purchases", favours: "rent" },
  { parameter: "Maintenance", renting: "Based on agreed service terms", buying: "Your responsibility", favours: "rent" },
  { parameter: "Technology Upgrades", renting: "Flexible replacement options", buying: "Requires new purchases", favours: "rent" },
  { parameter: "Cash Flow", renting: "Predictable rental expenses", buying: "Large initial expenditure", favours: "rent" },
  { parameter: "Project Requirements", renting: "Suitable for temporary projects", buying: "Better for permanent ownership", favours: "neutral" },
];

export type PartnerRow = {
  parameter: string;
  rentfoxxy: string;
  traditional: string;
};

/**
 * "Not Just Laptop Rentals" — Supply India vs a generic "Traditional Rental
 * Providers" category. Keep Supply India entries aligned with actual service terms.
 */
export const partnerComparison: PartnerRow[] = [
  {
    parameter: "Rental flexibility",
    rentfoxxy: "Short-term, long-term and project-based tenures shaped around your requirement",
    traditional: "Often fixed tenures and standard packages",
  },
  {
    parameter: "Bulk laptop availability",
    rentfoxxy: "Quantity-based planning for team, batch and office rollouts",
    traditional: "Bulk orders may depend on whatever stock is on hand",
  },
  {
    parameter: "Device configuration options",
    rentfoxxy: "Role-based configurations across business, developer, workstation and MacBook categories",
    traditional: "Limited, one-size-fits-all configurations",
  },
  {
    parameter: "Delivery coordination",
    rentfoxxy: "Delivery planned around your onboarding or project start date",
    traditional: "Delivery on the provider's schedule",
  },
  {
    parameter: "Technical support",
    rentfoxxy: "A support channel your team can reach during the rental",
    traditional: "Support varies and is often ticket-only",
  },
  {
    parameter: "Maintenance & replacement",
    rentfoxxy: "Clear, agreed maintenance and replacement terms in writing",
    traditional: "Terms are often unclear until something breaks",
  },
  {
    parameter: "Scalability",
    rentfoxxy: "Add or return devices as your headcount changes",
    traditional: "Changes may require a new contract",
  },
  {
    parameter: "Dedicated account management",
    rentfoxxy: "A single point of contact for your business account",
    traditional: "Different contacts for different requests",
  },
  {
    parameter: "Rental and purchase under one roof",
    rentfoxxy: "Rent, buy, or combine both from one partner",
    traditional: "Usually rental only",
  },
];
