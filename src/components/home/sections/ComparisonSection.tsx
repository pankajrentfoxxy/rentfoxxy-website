"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Table } from "@astryxdesign/core/Table";
import { homeComparison } from "@/config/home";
import { Band, BandIntro } from "@/components/site/Band";
import { StackedRows } from "@/components/site/StackedRows";
import { Reveal } from "@/components/motion/Reveal";

type Row = { area: string; rentfoxxy: string; traditional: string };

export function ComparisonSection() {
  return (
    <Band variant="muted" labelledBy="compare-title">
      <BandIntro
        id="compare-title"
        eyebrow={homeComparison.eyebrow}
        title={homeComparison.title}
        description={homeComparison.description}
      />
      <VStack gap={3}>
        <StackedRows
          rows={homeComparison.rows.map((r) => ({
            title: r.area,
            values: [r.rentfoxxy, r.traditional],
          }))}
          columns={[
            { label: "Supply India", isEmphasized: true },
            { label: "Traditional rental providers" },
          ]}
        />
        <Reveal className="hidden md:block">
          <VStack>
          <Table<Row>
            data={homeComparison.rows}
            idKey="area"
            density="spacious"
            hasHover
            columns={[
              {
                key: "area",
                header: "",
                width: { type: "proportional", value: 0.6, minWidth: 140 },
                renderCell: (r) => <Text weight="semibold">{r.area}</Text>,
              },
              {
                key: "rentfoxxy",
                width: { type: "proportional", value: 1, minWidth: 200 },
                header: "Supply India",
                renderCell: (r) => <Text>{r.rentfoxxy}</Text>,
              },
              {
                key: "traditional",
                width: { type: "proportional", value: 1, minWidth: 200 },
                header: "Traditional rental providers",
                renderCell: (r) => (
                  <Text color="secondary">{r.traditional}</Text>
                ),
              },
            ]}
          />
        </VStack>
        </Reveal>
        <Text as="p" type="supporting">
          {homeComparison.note}
        </Text>
      </VStack>
    </Band>
  );
}
