import Stripe from "stripe";
import type { Currency } from "@/lib/currency";

export type CreditPack = {
  id: string;
  credits: number;
  priceCents: number; // EUR
  priceCentsUsd: number;
  label: string;
};

// Single pack, shown on the paywall. The id is stored in the Stripe checkout
// session's metadata so the webhook knows exactly how many credits to grant
// without re-deriving it from the price paid. priceCentsUsd is a fixed US
// price point (not a live FX conversion), shown and charged to visitors
// Stripe/Vercel detect as being in the US - see lib/currency.ts.
export const CREDIT_PACKS: CreditPack[] = [
  { id: "pack-1", credits: 1, priceCents: 1799, priceCentsUsd: 1999, label: "1 reading" },
];

export function getCreditPack(id: string | undefined | null): CreditPack | undefined {
  return CREDIT_PACKS.find((pack) => pack.id === id);
}

export function getPackPriceCents(pack: CreditPack, currency: Currency): number {
  return currency === "usd" ? pack.priceCentsUsd : pack.priceCents;
}

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("Missing STRIPE_SECRET_KEY env var.");
  }
  return new Stripe(key);
}
