"use client";

import { useState } from "react";

const MEMBERSHIP_URL = "https://beyondpsychology.eu/become-a-member/";
const CODE = "SPOTTER";

export default function PatternSpotterThankYou({ startUrl }: { startUrl: string }) {
  const [copied, setCopied] = useState(false);

  function copyCode() {
    navigator.clipboard
      ?.writeText(CODE)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {
        // clipboard permission denied or unsupported - the code is still
        // printed on the page for the buyer to copy by hand
      });
  }

  return (
    <main className="ps2-ty-page">
      <section className="ps2-ty">
        <div className="ps2-ty-wrap">
          <div className="ps2-ty-check" aria-hidden="true"></div>
          <p className="ps2-ty-eyebrow">Payment received</p>
          <h1 className="ps2-ty-h">Thank you. Your reading is ready.</h1>
          <p className="ps2-ty-sub">
            Your personal link is also on its way to your inbox, and it stays
            valid. Start now, or whenever you&apos;re ready.
          </p>
          <a className="ps2-ty-btn" href={startUrl} target="_blank" rel="noopener noreferrer">
            Start my reading
          </a>
          <p className="ps2-ty-small">
            Set aside a quiet half hour. Answer in your own words, typed or
            spoken. What you write is private, never stored, and never seen
            by us.
          </p>
        </div>
      </section>

      <section className="ps2-ty-offer">
        <div className="ps2-ty-offer-wrap">
          <p className="ps2-ty-offer-eyebrow">But wait, before you start</p>
          <h2 className="ps2-ty-offer-h">Your reading can be on us.</h2>
          <p className="ps2-ty-offer-lead">
            The Pattern Spotter shows you your pattern. The membership helps
            you change it. Join on the yearly plan today, and what you just
            paid for your reading comes off.
          </p>

          <div className="ps2-ty-card">
            <ul className="ps2-ty-math">
              <li>
                <span>Yearly membership</span>
                <b>&euro;77</b>
              </li>
              <li className="minus">
                <span>Your reading today</span>
                <b>&minus; &euro;17.99</b>
              </li>
              <li className="total">
                <span>You pay for your first year</span>
                <b>&euro;59.01</b>
              </li>
            </ul>
            <div className="ps2-ty-code">
              <span>Code</span>
              <strong>SPOTTER</strong>
              <button type="button" className="ps2-ty-copy" onClick={copyCode}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <ul className="ps2-ty-list">
            <li>
              <strong>Unlimited Pattern Spotter readings</strong>
              <span>For every pattern, every situation, whenever it shows up.</span>
            </li>
            <li>
              <strong>The psychologist in your pocket</strong>
              <span>
                Guided somatic (body based) sessions of 15 to 50 minutes, all
                created and guided by Myrthe, a psychologist with 10+ years
                and 750+ clients. Choose one by how you feel, and release the
                pattern in your body, not just your head.
              </span>
            </li>
            <li>
              <strong>Step by step toolkits for the patterns that hold you back</strong>
              <span>
                People pleasing, fear of speaking up, feeling unworthy,
                healing your inner child and emotion regulation.
              </span>
            </li>
            <li>
              <strong>A library that keeps growing</strong>
              <span>New sessions added regularly.</span>
            </li>
          </ul>

          <a
            className="ps2-ty-offer-btn"
            href={MEMBERSHIP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={copyCode}
          >
            Yes, take me to the membership
          </a>
          <p className="ps2-ty-offer-small">
            Yearly plan, cancel anytime. We copy the code SPOTTER for you,
            just paste it at checkout. Prefer monthly? It&apos;s &euro;9.99 a
            month.
          </p>
          <a className="ps2-ty-skip" href={startUrl} target="_blank" rel="noopener noreferrer">
            No thanks, start my reading
          </a>
        </div>
      </section>
    </main>
  );
}
