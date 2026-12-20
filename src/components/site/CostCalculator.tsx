"use client";

import { useMemo, useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { NumberInput } from "@astryxdesign/core/NumberInput";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { Card } from "@astryxdesign/core/Card";
import { formatINR } from "@/lib/utils";
import { useInquiry } from "@/components/inquiry/InquiryProvider";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";

const inr = (n: number) => formatINR(Math.round(n));

/**
 * Transparent rent-vs-buy estimate. Prices start EMPTY — we never pre-fill
 * figures we cannot stand behind — and every result shows its working.
 */
export function CostCalculator({
  mode = "compare",
}: {
  mode?: "compare" | "rental";
}) {
  const isRental = mode === "rental";
  const { open } = useInquiry();
  const [laptops, setLaptops] = useState<number>(10);
  const [months, setMonths] = useState<number>(12);
  const [monthly, setMonthly] = useState<number | null>(null);
  const [price, setPrice] = useState<number | null>(null);

  const r = useMemo(() => {
    const rent = monthly ?? 0;
    const buy = price ?? 0;
    return {
      rentalTotal: laptops * months * rent,
      purchaseTotal: laptops * buy,
      breakEven: rent > 0 && buy > 0 ? buy / rent : null,
      hasRent: rent > 0,
      hasBuy: buy > 0,
    };
  }, [laptops, months, monthly, price]);

  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const lower =
    r.hasRent && r.hasBuy
      ? r.rentalTotal < r.purchaseTotal
        ? "rent"
        : r.rentalTotal > r.purchaseTotal
          ? "buy"
          : "equal"
      : null;

  return (
    <Card padding={8}>
      <VStack gap={6}>
        <VStack gap={1}>
          <Heading level={3}>Estimate your costs</Heading>
          <Text as="p" type="supporting" textWrap="pretty">
            Enter your own figures. Nothing is pre-filled with prices we have
            not quoted you.
          </Text>
        </VStack>

        <Grid columns={{ minWidth: 220, max: isRental ? 3 : 4 }} gap={4}>
          <NumberInput
            label="Number of laptops"
            description="Devices needed"
            value={laptops}
            onChange={setLaptops}
            min={1}
            max={100000}
            isIntegerOnly
            hasNumberSteppers
          />
          <NumberInput
            label="Duration"
            value={months}
            onChange={setMonths}
            min={1}
            max={60}
            isIntegerOnly
            units="months"
            description="Rental tenure"
            hasNumberSteppers
          />
          <NumberInput
            label="Monthly rental per laptop"
            value={monthly}
            onChange={setMonthly}
            min={0}
            units="₹"
            placeholder="Enter amount"
            description="Per laptop, per month"
          />
          {!isRental && (
            <NumberInput
              label="Purchase price per laptop"
              value={price}
              onChange={setPrice}
              min={0}
              units="₹"
              placeholder="Enter amount"
              description="Per laptop, one time"
            />
          )}
        </Grid>

        <Divider />

        <Grid columns={{ minWidth: 200, max: 2 }} gap={6} aria-live="polite">
          <VStack gap={1}>
            <Text type="supporting">Renting for {plural(months, "month")}</Text>
            <Text type="display-3" hasTabularNumbers>
              {r.hasRent ? <AnimatedNumber value={r.rentalTotal} format={inr} /> : "—"}
            </Text>
            <Text type="supporting" hasTabularNumbers>
              {laptops} × {months} ×{" "}
              {r.hasRent ? inr(monthly ?? 0) : "monthly rental"}
            </Text>
          </VStack>
          {isRental ? (
            <VStack gap={1}>
              <Text type="supporting">Every month</Text>
              <Text type="display-3" hasTabularNumbers>
                {r.hasRent ? <AnimatedNumber value={laptops * (monthly ?? 0)} format={inr} /> : "—"}
              </Text>
              <Text type="supporting" hasTabularNumbers>
                {laptops} × {r.hasRent ? inr(monthly ?? 0) : "monthly rental"}
              </Text>
            </VStack>
          ) : (
            <VStack gap={1}>
              <Text type="supporting">Buying upfront</Text>
              <Text type="display-3" hasTabularNumbers>
                {r.hasBuy ? <AnimatedNumber value={r.purchaseTotal} format={inr} /> : "—"}
              </Text>
              <Text type="supporting" hasTabularNumbers>
                {laptops} × {r.hasBuy ? inr(price ?? 0) : "purchase price"}
              </Text>
            </VStack>
          )}
        </Grid>

        {!isRental && (
          <Text as="p" textWrap="pretty">
            {lower === null &&
              "Add a monthly rental and a purchase price to compare the two."}
            {lower === "rent" &&
              `Over ${plural(months, "month")}, renting costs ${inr(r.purchaseTotal - r.rentalTotal)} less than buying upfront.`}
            {lower === "buy" &&
              `Over ${plural(months, "month")}, buying upfront costs ${inr(r.rentalTotal - r.purchaseTotal)} less than renting.`}
            {lower === "equal" &&
              `Over ${plural(months, "month")}, both options cost the same.`}
            {r.breakEven !== null &&
              ` Renting one laptop costs as much as buying it after about ${plural(Math.ceil(r.breakEven), "month")} (purchase price ÷ monthly rental).`}
          </Text>
        )}

        <Text as="p" type="supporting" textWrap="pretty">
          An estimate only. Buying also brings resale value, maintenance and
          financing costs; renting includes the services agreed in your
          quotation. Actual prices depend on configuration, quantity and tenure.
        </Text>

        <HStack>
          <Button
            label="Request a Quote"
            variant="primary"
            aria-haspopup="dialog"
            onClick={() =>
              open({
                formId: isRental ? "rental-calculator" : "home-rent-vs-buy",
                title: "Get an Actual Quotation",
                description: `Share your details and we'll send a quotation for ${plural(laptops, "laptop")} for ${plural(months, "month")}.`,
                requirement: isRental ? "rental" : "both",
                quantity: laptops,
                interest: `calculator:${laptops}x${months}m`,
              })
            }
          />
        </HStack>
      </VStack>
    </Card>
  );
}
