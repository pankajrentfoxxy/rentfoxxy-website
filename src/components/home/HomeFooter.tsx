"use client";

import Image from "next/image";
import { Section } from "@astryxdesign/core/Section";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import { footerNav } from "@/config/navigation";
import { siteConfig, telLink } from "@/config/site";

export function HomeFooter() {
  const phone = telLink();
  const { email } = siteConfig.contact;
  return (
    <VStack as="footer">
      <Section variant="muted" dividers={["top"]}>
        <VStack maxWidth={1180} width="100%" className="mx-auto" gap={8}>
          <Grid columns={{ minWidth: 200, max: 4 }} gap={8}>
            <VStack gap={3}>
              <Image
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="h-8 w-auto self-start"
              />
              <Text as="p" type="supporting" textWrap="pretty">
                Laptop rental and laptop sales for businesses — one partner for
                both.
              </Text>
              {phone && (
                <Link href={phone} color="primary" type="supporting">
                  {siteConfig.contact.phone}
                </Link>
              )}
              {email && (
                <Link
                  href={`mailto:${email}`}
                  color="primary"
                  type="supporting"
                >
                  {email}
                </Link>
              )}
            </VStack>
            {footerNav.map((group) => (
              <VStack
                key={group.title}
                gap={3}
                as="nav"
                aria-label={group.title}
              >
                <Text type="label" weight="semibold">
                  {group.title}
                </Text>
                <VStack gap={2} as="ul">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} color="secondary" type="supporting">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </VStack>
              </VStack>
            ))}
          </Grid>
          <Divider />
          <HStack gap={4} wrap="wrap" justify="between">
            <Text type="supporting">
              © {new Date().getFullYear()} {siteConfig.legalName}. All rights
              reserved.
            </Text>
            <Text type="supporting">
              Laptop rental and sales for businesses in India
            </Text>
          </HStack>
        </VStack>
      </Section>
    </VStack>
  );
}
