"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Band } from "@/components/site/Band";

export function NotFoundPage() {
  return (
    <Band labelledBy="nf-title" width={760}>
      <VStack gap={5} hAlign="center" paddingBlock={10}>
        <Text type="label" color="accent" weight="semibold" hasTabularNumbers>
          404
        </Text>
        <Heading level={1} type="display-1" id="nf-title" justify="center" textWrap="balance">
          This page could not be found
        </Heading>
        <Text as="p" type="large" color="secondary" justify="center">
          The page may have moved. Explore our laptop rental and sales solutions instead.
        </Text>
        <HStack gap={3} wrap="wrap" hAlign="center">
          <Button label="Back to Home" variant="primary" size="lg" href="/" />
          <Button label="Laptop Rental" variant="secondary" size="lg" href="/laptop-rental" />
        </HStack>
      </VStack>
    </Band>
  );
}
