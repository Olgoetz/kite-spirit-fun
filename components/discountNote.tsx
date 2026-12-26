"use client";
import { useDiscountTier } from "@/lib/use-discount-tier";

// Short line like "20% Frühbucher-Rabatt bis 31.01.2027" for the active tier.
// Renders nothing before mount or once all tiers have ended.
// `prefix` (e.g. " · ") is only shown together with the note.
const DiscountNote = ({
  short = false,
  prefix = "",
}: {
  short?: boolean;
  prefix?: string;
}) => {
  const tier = useDiscountTier();
  if (!tier) return null;
  return short ? (
    <>
      {prefix}
      {tier.discount} Frühbucher
    </>
  ) : (
    <>
      {prefix}
      {tier.discount} Frühbucher-Rabatt bis {tier.untilLabel}
    </>
  );
};

export default DiscountNote;
