"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { PageIntro } from "@/components/site/PageIntro";
import { Band } from "@/components/site/Band";
import { LeadForm } from "@/components/forms/LeadForm";

type Detail = { label: string; value: string; href?: string; isExternal?: boolean };

export function ContactPage() {
  const { contact, address, mapEmbedUrl } = siteConfig;
  const phone = telLink();
  const wa = whatsappLink();

  const details = [
    phone && { label: "Call us", value: contact.phone, href: phone },
    contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    wa && { label: "WhatsApp", value: "Chat with our team", href: wa, isExternal: true },
    address && {
      label: "Office",
      value: `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`,
    },
    contact.hours && { label: "Business hours", value: contact.hours },
  ].filter(Boolean) as Detail[];

  return (
    <>
      <PageIntro
        crumbs={[{ name: "Contact Us", href: "/contact-us" }]}
        eyebrow="Contact Us"
        title="Let's find the right laptops for your team"
        description="Tell us about your requirement — rental, purchase or both. Our team will get back to you with the right quotation."
      />

      <Band id="quote" variant="muted" labelledBy="contact-form-title">
        <Grid columns={{ minWidth: 340, max: 2 }} columnGap={10} rowGap={10} align="start">
          <Card padding={8}>
            <VStack gap={6}>
              <VStack gap={2}>
                <Heading level={2} type="display-3" id="contact-form-title">
                  Submit your requirement
                </Heading>
                <Text as="p" color="secondary">
                  Takes under a minute.
                </Text>
              </VStack>
              <LeadForm formId="contact-page" hasEmail hasMessage />
            </VStack>
          </Card>

          <VStack as="aside" aria-label="Contact details" gap={6} className="lg:sticky lg:top-28">
            {details.length > 0 ? (
              <VStack as="ul" gap={0}>
                {details.map((d) => (
                  <VStack as="li" key={d.label} gap={1} paddingBlock={4}>
                    <Text type="label" color="secondary" weight="semibold">
                      {d.label}
                    </Text>
                    {d.href ? (
                      <Link href={d.href} type="large" isExternalLink={d.isExternal}>
                        {d.value}
                      </Link>
                    ) : (
                      <Text type="large">{d.value}</Text>
                    )}
                  </VStack>
                ))}
              </VStack>
            ) : (
              <Text as="p" type="large" textWrap="pretty">
                Submit the form and a member of our team will contact you on the mobile number you provide.
              </Text>
            )}
            <Divider variant="subtle" />
            <VStack gap={2}>
              <Heading level={3}>Bulk or urgent requirement?</Heading>
              <Text as="p" color="secondary" textWrap="pretty">
                Mention the quantity and your deployment date in the form so we can prioritise availability planning.
              </Text>
            </VStack>
          </VStack>
        </Grid>

        {mapEmbedUrl && (
          <Card padding={0}>
            <iframe
              src={mapEmbedUrl}
              title={`${siteConfig.name} office location on Google Maps`}
              className="h-96 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Card>
        )}
      </Band>
    </>
  );
}
