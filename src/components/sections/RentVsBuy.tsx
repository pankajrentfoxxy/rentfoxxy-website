import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RentBuyTable } from "./RentBuyTable";
import { CostCalculatorLazy } from "./CostCalculatorLazy";

export function RentVsBuy({ id = "rent-vs-buy" }: { id?: string }) {
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <SectionHeading
        id={`${id}-title`}
        eyebrow="Rental vs Buying"
        title={
          <>
            Rent or Buy? <span className="text-gradient-dark">Choose What Works Best</span> for Your Business.
          </>
        }
        description="Both have their place. Compare the trade-offs, then estimate the numbers for your own scenario."
      />
      <RentBuyTable />
      <div id="calculator" className="mt-16 scroll-mt-28">
        <CostCalculatorLazy />
      </div>
    </Section>
  );
}
