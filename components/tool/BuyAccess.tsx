"use client";

import { useState } from "react";
import { CREDIT_PACKS, getPackPriceCents } from "@/lib/stripe";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import { loadTrafficSource } from "@/lib/trafficSource";
import type { Currency } from "@/lib/currency";

const PACK = CREDIT_PACKS[0];

function formatPrice(cents: number, currency: Currency) {
  const amount = cents / 100;
  const symbol = currency === "usd" ? "$" : "€";
  return Number.isInteger(amount) ? `${symbol}${amount}` : `${symbol}${amount.toFixed(2)}`;
}

export default function BuyAccess({
  name,
  email,
  currency = "eur",
}: {
  name: string;
  email: string;
  currency?: Currency;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const priceCents = getPackPriceCents(PACK, currency);

  async function handleBuy() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, packId: PACK.id, trafficSource: loadTrafficSource() }),
      });

      if (!res.ok) throw new Error();

      const data = await res.json();
      if (!data.url) throw new Error();

      trackInitiateCheckout({ credits: PACK.credits, priceCents, currency });
      window.location.href = data.url;
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="text-center">
      <p className="eyebrow text-base mb-3">One step away</p>
      <h1 className="font-display text-3xl mb-4 leading-tight">Unlock your reading</h1>
      <div className="divider" />
      <p className="text-dark/80 leading-relaxed mb-10 max-w-[480px] mx-auto">
        One personalized reading, written from your own answers, the way
        I&apos;d say it across the table. Once you&apos;re in, answer the five
        questions whenever you&apos;re ready, today or next week, we&apos;ll
        email you a link back.
      </p>

      {error && <p className="text-lavender text-sm mb-4">{error}</p>}

      <button
        type="button"
        onClick={handleBuy}
        disabled={loading}
        className="card text-center disabled:opacity-50 disabled:cursor-not-allowed max-w-xs mx-auto block w-full"
      >
        <p className="eyebrow text-lg mb-1">{PACK.label}</p>
        <p className="font-display text-4xl mb-4 text-dark">{formatPrice(priceCents, currency)}</p>
        <p className="text-sm font-semibold text-brown">
          {loading ? "Redirecting..." : "Unlock now"}
        </p>
      </button>
    </div>
  );
}
