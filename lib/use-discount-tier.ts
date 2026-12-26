"use client";
import { useEffect, useState } from "react";
import { discountTiers } from "@/lib/event";

export type DiscountTier = (typeof discountTiers)[number];

export function getActiveTier(now = Date.now()): DiscountTier | null {
  return (
    discountTiers.find((tier) => new Date(tier.until).getTime() > now) ?? null
  );
}

// The page is prerendered at build time, so the active tier must be worked out
// in the browser. Returns `undefined` until mounted (render nothing then, to
// avoid hydration mismatches) and `null` once every tier has ended.
export function useDiscountTier(): DiscountTier | null | undefined {
  const [tier, setTier] = useState<DiscountTier | null | undefined>(undefined);

  useEffect(() => {
    const update = () => setTier(getActiveTier());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return tier;
}
