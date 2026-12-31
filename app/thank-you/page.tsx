"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import PatternSpotterThankYou from "@/components/tool/PatternSpotterThankYou";
import { trackPurchase } from "@/lib/metaPixel";

// Scoped to .ps2-root the same way the salespage (app/page.tsx) is, with
// just the tokens this page's CSS actually uses - not the salespage's full
// style sheet - plus the same Google Fonts @import, since this page lives
// outside the salespage's own <style> block.
const THANK_YOU_STYLES = `
        @import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Open+Sans:wght@300;400;600;700&display=swap');
        .ps2-root {
          --dark: #2C3535;
          --cream: #F5F0E8;
          --mint: #d4e4e0;
          --brown: #7a6248;
          --eyebrow: #c89878;
          font-family: 'Open Sans', sans-serif;
          font-weight: 300;
          color: #1a1208;
          background: #fff;
        }
        .ps2-root * { box-sizing: border-box; }

        /* THANK YOU PAGE */
        .ps2-ty-page { display: block; }
        .ps2-ty { background: linear-gradient(160deg, #4f4990, #6b65a8 55%, #7f79bb); padding: 56px 0; }
        @media (min-width: 900px) { .ps2-ty { padding: 72px 0; } }
        .ps2-ty-wrap { max-width: 640px; margin: 0 auto; padding: 0 24px; text-align: center; }
        .ps2-ty-check { position: relative; width: 56px; height: 56px; margin: 0 auto 20px; border-radius: 50%; background: rgba(255,255,255,.18); }
        .ps2-ty-check::after { content: ""; position: absolute; left: 21px; top: 12px; width: 12px; height: 24px; border: solid #e6c590; border-width: 0 3px 3px 0; transform: rotate(45deg); }
        .ps2-ty-eyebrow { margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.14em; font-size: 13px; font-weight: 700; color: #e6c590; }
        .ps2-ty-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.15; color: #fff; margin: 0 0 16px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-ty-h { font-size: 42px; } }
        .ps2-ty-sub { margin: 0 0 28px; font-size: 17px; line-height: 1.65; font-weight: 300; color: rgba(255,255,255,.92); }
        .ps2-ty-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 18px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(200,152,120,.45); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-ty-btn:hover { background: #b9835f; }
        .ps2-ty-small { margin: 18px auto 0; max-width: 460px; font-size: 14px; line-height: 1.6; font-weight: 300; color: rgba(255,255,255,.75); }
        .ps2-ty-divider { width: 64px; height: 0; border: 0; border-top: 1px solid rgba(230,197,144,.6); margin: 40px auto; }

        .ps2-ty-offer-eyebrow { display: inline-block; margin: 0 0 18px; padding: 8px 18px; border-radius: 999px; background: rgba(230,197,144,.16); border: 1px solid rgba(230,197,144,.6); text-transform: uppercase; letter-spacing: 0.14em; font-size: 13px; font-weight: 700; color: #f6e2bb; }
        .ps2-ty-offer-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 28px; line-height: 1.2; color: #fff; margin: 0 0 14px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-ty-offer-h { font-size: 38px; } }
        .ps2-ty-offer-lead { margin: 0 0 28px; font-size: 17px; line-height: 1.65; font-weight: 300; color: rgba(255,255,255,.92); }
        .ps2-ty-card { background: #fff; border-radius: 12px; padding: 20px 22px 18px; margin: 0 0 26px; box-shadow: 0 18px 50px rgba(30,20,80,.35); text-align: left; }
        @media (min-width: 900px) { .ps2-ty-card { padding: 24px 32px 22px; } }
        .ps2-ty-math { list-style: none; margin: 0; padding: 0; }
        .ps2-ty-math li { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 10px 0; border-bottom: 1px solid rgba(44,53,53,.12); font-size: 16px; color: var(--dark); }
        .ps2-ty-math li span { font-weight: 300; }
        .ps2-ty-math li b { font-weight: 700; white-space: nowrap; }
        .ps2-ty-math .minus b { color: var(--brown); }
        .ps2-ty-math .total { border-bottom: 0; padding-top: 14px; }
        .ps2-ty-math .total span { font-weight: 700; }
        .ps2-ty-math .total b { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1; color: var(--dark); }
        .ps2-ty-code { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 10px; margin: 12px 0 0; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 300; color: #6a6357; }
        .ps2-ty-code strong { display: inline-block; padding: 4px 12px; border-radius: 999px; background: #e8e5f2; color: #4f4990; font-weight: 700; letter-spacing: 0.14em; }
        .ps2-ty-copy { font: inherit; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #4f4990; background: transparent; border: 1px solid #b9b4dc; border-radius: 999px; padding: 4px 14px; cursor: pointer; transition: all 200ms ease; }
        .ps2-ty-copy:hover { background: #e8e5f2; }
        .ps2-ty-list { list-style: none; margin: 0 0 30px; padding: 0; text-align: left; display: grid; gap: 12px; }
        .ps2-ty-list li { position: relative; padding-left: 38px; color: #fff; }
        .ps2-ty-list li::before { content: ""; position: absolute; left: 0; top: 1px; width: 24px; height: 24px; border-radius: 50%; background: rgba(255,255,255,.18); }
        .ps2-ty-list li::after { content: ""; position: absolute; left: 8px; top: 5px; width: 6px; height: 11px; border: solid #e6c590; border-width: 0 2px 2px 0; transform: rotate(45deg); }
        .ps2-ty-list strong { display: block; font-size: 16px; line-height: 1.4; font-weight: 700; }
        .ps2-ty-list span { display: block; margin-top: 2px; font-size: 14px; line-height: 1.55; font-weight: 300; color: rgba(255,255,255,.82); }
        .ps2-ty-offer-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 18px 36px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.3); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-ty-offer-btn:hover { background: #b9835f; }
        .ps2-ty-offer-small { margin: 16px 0 0; font-size: 14px; line-height: 1.6; font-weight: 300; color: rgba(255,255,255,.8); }
        .ps2-ty-skip { display: inline-block; margin-top: 20px; font-size: 15px; font-weight: 300; color: rgba(255,255,255,.85); text-decoration: underline; text-underline-offset: 4px; }
        .ps2-ty-skip:hover { color: #fff; }
`;

function ThankYouPageInner() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const name = searchParams.get("name") ?? "";
  const sessionId = searchParams.get("session_id") ?? "";
  const credits = Number(searchParams.get("credits"));
  const amountCents = Number(searchParams.get("amount"));
  const currency = searchParams.get("currency") === "usd" ? "usd" : "eur";

  // Client-side Meta Pixel Purchase event, deduped against the server-side
  // Conversions API Purchase event (fired from the Stripe webhook) via the
  // shared eventID - see lib/metaPixel.ts.
  useEffect(() => {
    if (sessionId && credits > 0) {
      trackPurchase(sessionId, { credits, priceCents: amountCents || 0, currency });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Relative, not absolute - this page is already on the right origin, and
  // target="_blank" resolves a relative href against it the same way. Same
  // link shape (email/name/purchase id) as the one pushed to ActiveCampaign
  // for the purchase-confirmation email, so both always point to the same
  // place for a given purchase.
  const startUrl = email
    ? `/tool?email=${encodeURIComponent(email)}&name=${encodeURIComponent(name)}${
        sessionId ? `&purchase=${encodeURIComponent(sessionId)}` : ""
      }`
    : "/tool";

  return (
    <div className="ps2-root">
      <style dangerouslySetInnerHTML={{ __html: THANK_YOU_STYLES }} />
      <PatternSpotterThankYou startUrl={startUrl} />
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={null}>
      <ThankYouPageInner />
    </Suspense>
  );
}
