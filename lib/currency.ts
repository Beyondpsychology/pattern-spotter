import type { NextRequest } from "next/server";

export type Currency = "eur" | "usd";

// Vercel's edge network adds this header automatically on every request
// (ISO 3166-1 alpha-2 country code); it's absent in local dev or on other
// hosts, which defaults everyone to EUR rather than guessing from anything
// less reliable (browser locale, language, etc).
export function detectCurrency(req: NextRequest): Currency {
  const country = req.headers.get("x-vercel-ip-country");
  return country === "US" ? "usd" : "eur";
}
