import { NextRequest, NextResponse } from "next/server";
import { detectCurrency } from "@/lib/currency";

// Lets client components that can't read request headers themselves (the
// salespage, which is statically prerendered) find out which currency to
// show after mount - see lib/currency.ts for how detection works.
export async function GET(req: NextRequest) {
  return NextResponse.json({ currency: detectCurrency(req) });
}
