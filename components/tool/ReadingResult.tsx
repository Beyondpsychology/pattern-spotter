"use client";

import { useState } from "react";
import type { ReadingResultData } from "@/lib/toolTypes";
import { MEMBERSHIP_URL } from "@/lib/products";
import CopyButton from "./CopyButton";

export default function ReadingResult({
  reading,
  creditsRemaining,
  email,
  isMember,
}: {
  reading: ReadingResultData;
  creditsRemaining?: number | null;
  email?: string;
  isMember?: boolean;
}) {
  const { sections, sessions, toolkit } = reading;
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  async function handleDownload() {
    setDownloadError(null);
    setDownloading(true);
    try {
      const res = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections, sessions, toolkit }),
      });

      if (!res.ok) throw new Error();

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "pattern-spotter-reading.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      setDownloadError("Something went wrong generating the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div>
      {typeof creditsRemaining === "number" && (
        <div className="text-center mb-6">
          <span className="eyebrow-chip">
            {creditsRemaining} reading{creditsRemaining === 1 ? "" : "s"} left
          </span>
        </div>
      )}
      <div className="flex flex-col gap-6">
        {sections.map((section, i) => (
          <div key={i} className="card relative pl-7">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-lavender rounded-l-card" />
            <h3 className="font-display text-xl mb-4">{section.heading}</h3>
            <p className="whitespace-pre-wrap leading-relaxed text-dark/90 mb-4">
              {section.body}
            </p>
            <div className="flex justify-end">
              <CopyButton text={`${section.heading}\n\n${section.body}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-dark text-cream rounded-card p-8 mt-10">
        <h3 className="font-display text-2xl mb-6">If you want to work on this more</h3>

        {sessions.length > 0 && (
          <>
            <p className="text-cream/80 mb-6">
              These are the sessions I guide people through for exactly what
              you just named:
            </p>
            <div
              className={`grid gap-4 mb-8 ${
                sessions.length >= 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {sessions.map((session, i) => (
                <a
                  key={i}
                  href={session.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-cream/20 bg-cream/5 hover:bg-cream/10 transition rounded-card p-5 text-cream text-sm leading-relaxed"
                >
                  {session.name}
                </a>
              ))}
            </div>
          </>
        )}

        {toolkit && (
          <>
            {sessions.length > 0 && <div className="border-t border-cream/15 my-6" />}
            <p className="eyebrow eyebrow-on-dark text-base mb-4">Or, the complete path</p>
            <a
              href={toolkit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center btn-primary"
            >
              {toolkit.name}
            </a>
          </>
        )}

        {!isMember && (
          <>
            {(sessions.length > 0 || toolkit) && <div className="border-t border-cream/15 my-6" />}
            <p className="text-cream/80 mb-4">
              Want to look at another pattern, or come back to this one later?
              Unlimited readings are included in the membership, along with
              guided sessions and other tools.
            </p>
            <a
              href={MEMBERSHIP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center btn-primary"
            >
              Explore the membership →
            </a>
          </>
        )}
      </div>

      <div className="mt-8 text-center">
        {downloadError && <p className="text-lavender text-sm mb-4">{downloadError}</p>}
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="btn-primary inline-block w-auto px-8"
        >
          {downloading ? "Preparing your PDF..." : "Download as PDF"}
        </button>
        <p className="mt-6 text-sm text-dark/60">
          <a
            href={`/review${email ? `?email=${encodeURIComponent(email)}` : ""}`}
            className="underline hover:text-dark"
          >
            Enjoyed your reading? Leave a review
          </a>
        </p>
      </div>
    </div>
  );
}
