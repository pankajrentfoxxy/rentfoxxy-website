"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";

/**
 * Narrow-screen form of a comparison table: one block per row, each value
 * under its column name, so nothing is squeezed or scrolled sideways.
 */
export function StackedRows({
  rows,
  columns,
}: {
  rows: { title: string; values: string[] }[];
  columns: { label: string; isEmphasized?: boolean }[];
}) {
  return (
    <VStack as="ul" gap={0} className="md:hidden">
      {rows.map((r) => (
        <VStack as="li" key={r.title} gap={0}>
          <Divider />
          <VStack gap={3} paddingBlock={5}>
            <Text weight="semibold">{r.title}</Text>
            {r.values.map((v, i) => (
              <VStack key={columns[i]!.label} gap={0.5}>
                <Text
                  type="supporting"
                  color={columns[i]!.isEmphasized ? "accent" : "secondary"}
                  weight="medium"
                >
                  {columns[i]!.label}
                </Text>
                <Text
                  color={columns[i]!.isEmphasized ? "primary" : "secondary"}
                >
                  {v}
                </Text>
              </VStack>
            ))}
          </VStack>
        </VStack>
      ))}
    </VStack>
  );
}
