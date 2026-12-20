"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Table } from "@astryxdesign/core/Table";
import { homeRentVsBuy } from "@/config/home";
import { rentVsBuy } from "@/config/comparison";
import { Band, BandIntro } from "@/components/site/Band";
import { CostCalculator } from "@/components/site/CostCalculator";
import { StackedRows } from "@/components/site/StackedRows";
import { Reveal } from "@/components/motion/Reveal";

type Row = { parameter: string; renting: string; buying: string };

export function RentBuySection() {
  const rows: Row[] = rentVsBuy.map(({ parameter, renting, buying }) => ({
    parameter,
    renting,
    buying,
  }));
  return (
    <Band id="rent-vs-buy" labelledBy="rentbuy-title">
      <BandIntro
        id="rentbuy-title"
        eyebrow={homeRentVsBuy.eyebrow}
        title={homeRentVsBuy.title}
        description={homeRentVsBuy.description}
      />
      <VStack gap={10}>
        <VStack gap={3}>
          <StackedRows
            rows={rows.map((r) => ({
              title: r.parameter,
              values: [r.renting, r.buying],
            }))}
            columns={[
              { label: "Renting", isEmphasized: true },
              { label: "Buying" },
            ]}
          />
          <Reveal className="hidden md:block">
          <VStack>
            <Table<Row>
              data={rows}
              idKey="parameter"
              density="spacious"
            hasHover
              columns={[
                {
                  key: "parameter",
                  header: "",
                  renderCell: (r) => (
                    <Text weight="semibold">{r.parameter}</Text>
                  ),
                },
                { key: "renting", header: "Renting" },
                { key: "buying", header: "Buying" },
              ]}
            />
          </VStack>
        </Reveal>
          <Text as="p" type="supporting">
            Maintenance and replacement on rentals follow the terms agreed in
            your quotation.
          </Text>
        </VStack>
        <CostCalculator />
      </VStack>
    </Band>
  );
}
