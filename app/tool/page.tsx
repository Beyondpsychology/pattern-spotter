"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Answers, ReadingResultData, Stage } from "@/lib/toolTypes";
import EmailGate from "@/components/tool/EmailGate";
import AlreadyUsed from "@/components/tool/AlreadyUsed";
import BuyAccess from "@/components/tool/BuyAccess";
import QuestionForm, { clearDraftAnswers } from "@/components/tool/QuestionForm";
import HypothesisSelection from "@/components/tool/HypothesisSelection";
import ReadingResult from "@/components/tool/ReadingResult";
import {
  SkeletonHypotheses,
  SpinnerRedirectingToCheckout,
  SpinnerResumingPurchase,
  SpinnerWritingReading,
} from "@/components/tool/Loading";
import { CREDIT_PACKS, getPackPriceCents } from "@/lib/stripe";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import { captureTrafficSource, loadTrafficSource } from "@/lib/trafficSource";
import type { Currency } from "@/lib/currency";

// Holds the answers + chosen hypothesis right before a /api/generate call
// that turned out to need payment, so that after a round trip through
// Stripe's hosted checkout (a full page navigation that wipes all React
// state) the reading can be generated straight away instead of sending
// someone all the way back to the 5 questions. Purchases now redirect to
// /thank-you, not back here, but this stays for the rare mid-flow
// safety-net paywall (see /api/generate) - picked back up in
// handleEmailSubmit when someone returns with credits already on the
// account.
const PENDING_GENERATION_KEY = "pattern-spotter:pending-generation";

type PendingGeneration = { email: string; answers: Answers; belief: string };

function savePendingGeneration(email: string, answers: Answers, belief: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      PENDING_GENERATION_KEY,
      JSON.stringify({ email, answers, belief })
    );
  } catch {
    // ignore storage errors (private browsing, quota, etc.)
  }
}

function loadPendingGeneration(): PendingGeneration | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PENDING_GENERATION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function clearPendingGeneration() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PENDING_GENERATION_KEY);
  } catch {
    // ignore storage errors (private browsing, quota, etc.)
  }
}

// Holds name + email + answers + hypotheses as soon as hypotheses come back,
// purely client-side (never sent to or stored by us), so that closing the
// tab mid-way through choosing a hypothesis doesn't lose everything and send
// someone all the way back to the email gate. Cleared the moment a reading
// is actually shown.
const IN_PROGRESS_SESSION_KEY = "pattern-spotter:in-progress-session";

type InProgressSession = { name: string; email: string; answers: Answers; hypotheses: string[] };

function saveInProgressSession(name: string, email: string, answers: Answers, hypotheses: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      IN_PROGRESS_SESSION_KEY,
      JSON.stringify({ name, email, answers, hypotheses })
    );
  } catch {
    // ignore storage errors (private browsing, quota, etc.)
  }
}

function loadInProgressSession(): InProgressSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(IN_PROGRESS_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function clearInProgressSession() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(IN_PROGRESS_SESSION_KEY);
  } catch {
    // ignore storage errors (private browsing, quota, etc.)
  }
}

// The post-purchase "Start my reading" link (from /thank-you, and from the
// "Pattern Spotter Start URL" ActiveCampaign field used in the
// purchase-confirmation email) always carries email, name, and a Stripe
// session id as &purchase=. When all three are present, the email gate is
// skipped entirely instead of just pre-filling it - someone who already
// paid and already clicked a personal link shouldn't have to see a
// name/email form again, let alone click through it a second time.
function hasStartLinkParams(searchParams: URLSearchParams) {
  return (
    !searchParams.get("checkout") &&
    !searchParams.get("token") &&
    !!searchParams.get("email") &&
    !!searchParams.get("name") &&
    !!searchParams.get("purchase")
  );
}

function ToolPageInner() {
  const searchParams = useSearchParams();
  const [stage, setStage] = useState<Stage>(() =>
    hasStartLinkParams(searchParams) ? "resuming-purchase" : "email"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [hypotheses, setHypotheses] = useState<string[]>([]);
  const [reading, setReading] = useState<ReadingResultData | null>(null);
  const [questionsError, setQuestionsError] = useState<string | null>(null);
  const [hypothesesError, setHypothesesError] = useState<string | null>(null);
  const [paymentsEnabled, setPaymentsEnabled] = useState(false);
  const [credits, setCredits] = useState<number | null>(null);
  const [currency, setCurrency] = useState<Currency>("eur");
  const [membership, setMembership] = useState<{ token: string; exp: number } | null>(null);

  // Lets a link like /tool?email=%EMAIL% (e.g. from the reading-delivery
  // email, or the "start my reading" link on /thank-you, so someone with
  // credits left doesn't have to retype their email) prefill the gate. Not
  // used for a checkout=cancelled return - that's handled entirely by the
  // effect below. A successful checkout now redirects to /thank-you, never
  // back here.
  const prefillEmail = searchParams.get("checkout") ? "" : searchParams.get("email") ?? "";
  const prefillName = searchParams.get("checkout") ? "" : searchParams.get("name") ?? "";

  // As early as possible, so it's captured before any navigation within
  // the tool - see lib/trafficSource.ts.
  useEffect(() => {
    captureTrafficSource();
  }, []);

  // A trip to Stripe's hosted checkout is a full page navigation away and
  // back, which wipes all React state. A successful purchase redirects to
  // /thank-you, not back here, so the only round trip handled here is
  // someone backing out of checkout (see cancel_url in
  // /api/create-checkout-session) - reconstructed from the URL, never from
  // anything held in memory.
  useEffect(() => {
    const checkout = searchParams.get("checkout");
    const qpEmail = searchParams.get("email");
    const qpName = searchParams.get("name") ?? "";

    if (checkout === "cancelled" && qpEmail) {
      setEmail(qpEmail);
      setName(qpName);
      setPaymentsEnabled(true);
      setStage("buy-access");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Resumes a session where someone answered the questions, got their
  // hypotheses, and then closed the tab before picking one - restores from
  // localStorage instead of sending them all the way back to the email
  // gate. Skipped when returning from Stripe checkout, which has its own
  // resume path above.
  useEffect(() => {
    if (searchParams.get("checkout")) return;

    const saved = loadInProgressSession();
    if (!saved) return;

    (async () => {
      try {
        const res = await fetch("/api/email-capture", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: saved.name, email: saved.email }),
        });
        if (!res.ok) return;
        const data = await res.json();

        // In free mode, someone could have completed their one reading
        // elsewhere since this session was saved - show that instead of a
        // now-meaningless stale hypothesis list.
        if (!data.paymentsEnabled && data.status === "already_completed") {
          clearInProgressSession();
          if (data.reading) {
            setName(saved.name);
            setEmail(saved.email);
            setReading(data.reading);
            setStage("reading");
          }
          return;
        }

        setName(saved.name);
        setEmail(saved.email);
        setAnswers(saved.answers);
        setHypotheses(saved.hypotheses);

        if (data.paymentsEnabled) {
          setPaymentsEnabled(true);
          setCredits(data.credits ?? 0);
          if (data.currency) setCurrency(data.currency);
        }

        setStage("hypotheses");
      } catch {
        // stay on the email gate if this fails for any reason
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Membership link from the WordPress site (?email=&name=&exp=&token=,
  // signed, 5-minute window - see lib/membershipAuth.ts). Verified once
  // here; on success the tool gets its own longer-lived session token,
  // which travels with /api/generate for the rest of this visit so an
  // unhurried reading doesn't run past the original 5-minute link. Jumps
  // straight to the questions, skipping the email gate entirely.
  useEffect(() => {
    if (searchParams.get("checkout")) return;

    const linkEmail = searchParams.get("email");
    const linkName = searchParams.get("name");
    const linkExp = searchParams.get("exp");
    const linkToken = searchParams.get("token");
    if (!linkEmail || !linkName || !linkExp || !linkToken) return;

    (async () => {
      try {
        const res = await fetch("/api/membership-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: linkEmail, name: linkName, exp: linkExp, token: linkToken }),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!data.ok) return;

        setName(data.name);
        setEmail(data.email);
        setMembership({ token: data.sessionToken, exp: data.sessionExp });
        setStage("questions");
      } catch {
        // stay on the email gate if this fails for any reason
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The post-purchase start link (see hasStartLinkParams above) already set
  // the initial stage to "resuming-purchase" so the email gate never
  // flashes - this runs the same email-capture check handleEmailSubmit does
  // manually, landing on the questions (or, in the rare case the webhook
  // hasn't caught up yet, back on checkout) without any form to click
  // through.
  useEffect(() => {
    if (!hasStartLinkParams(searchParams)) return;

    const linkEmail = searchParams.get("email") ?? "";
    const linkName = searchParams.get("name") ?? "";

    (async () => {
      try {
        await handleEmailSubmit(linkName, linkEmail, "");
      } catch {
        // fall back to the (pre-filled) email gate so there's still a
        // manual way in
        setStage("email");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Redirects straight to Stripe once someone has 0 credits, instead of
  // making them click a second "unlock now" button after already entering
  // their email - stage stays "buy-access" underneath so a failure (or
  // someone navigating back after cancelling) still shows BuyAccess's own
  // manual button as a fallback.
  async function startCheckout(targetName: string, targetEmail: string) {
    setStage("redirecting-checkout");
    const pack = CREDIT_PACKS[0];
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: targetName,
          email: targetEmail,
          packId: pack.id,
          trafficSource: loadTrafficSource(),
        }),
      });

      if (!res.ok) throw new Error();

      const data = await res.json();
      if (!data.url) throw new Error();

      trackInitiateCheckout({
        credits: pack.credits,
        priceCents: getPackPriceCents(pack, currency),
        currency,
      });
      window.location.href = data.url;
    } catch {
      // fall back to the manual buy-access screen so there's still a way
      // to retry
      setStage("buy-access");
    }
  }

  async function handleEmailSubmit(submittedName: string, submittedEmail: string, code: string) {
    const res = await fetch("/api/email-capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: submittedName, email: submittedEmail, code }),
    });

    if (!res.ok) {
      throw new Error("Something went wrong. Please try again.");
    }

    const data = await res.json();
    setName(submittedName);
    setEmail(submittedEmail);

    if (data.paymentsEnabled) {
      setPaymentsEnabled(true);
      const creditsNow = data.credits ?? 0;
      setCredits(creditsNow);
      const currencyNow: Currency = data.currency === "usd" ? "usd" : "eur";
      setCurrency(currencyNow);

      if (creditsNow > 0) {
        // If they'd already answered the questions and picked a hypothesis
        // before hitting the rare mid-flow safety-net paywall, finish
        // generating the reading right away instead of sending them all
        // the way back to the 5 questions.
        const pending = loadPendingGeneration();
        if (pending && pending.email === submittedEmail) {
          setAnswers(pending.answers);
          await generateReading(pending.answers, pending.belief, submittedEmail, "questions");
          return;
        }
        setStage("questions");
        return;
      }

      // Buy first, answer whenever you're ready: with no credits yet, go
      // straight to Stripe right after the email gate rather than making
      // them click a second "unlock now" button first.
      await startCheckout(submittedName, submittedEmail);
      return;
    }

    setPaymentsEnabled(false);
    if (data.status === "already_completed") {
      if (data.reading) {
        clearDraftAnswers();
        setReading(data.reading);
        setStage("reading");
      } else {
        setStage("already-used");
      }
    } else {
      setStage("questions");
    }
  }

  async function handleQuestionsSubmit(submittedAnswers: Answers) {
    setAnswers(submittedAnswers);
    setQuestionsError(null);
    setStage("loading-hypotheses");

    try {
      const res = await fetch("/api/hypotheses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...submittedAnswers, email }),
      });

      if (!res.ok) throw new Error();

      const data = await res.json();
      setHypotheses(data.hypotheses);
      saveInProgressSession(name, email, submittedAnswers, data.hypotheses);
      setStage("hypotheses");
    } catch {
      setQuestionsError("Something went wrong. Please try again.");
      setStage("questions");
    }
  }

  // Shared by the normal hypothesis-select flow and by the post-payment
  // resume in verifyPurchase. onErrorStage controls where a failed attempt
  // lands: "hypotheses" (the list is already in state, normal flow) or
  // "questions" (post-payment resume, where the hypotheses list was lost to
  // the Stripe round trip and starting over is the only recoverable path).
  async function generateReading(
    targetAnswers: Answers,
    belief: string,
    targetEmail: string,
    onErrorStage: "hypotheses" | "questions" = "hypotheses"
  ) {
    setHypothesesError(null);
    setQuestionsError(null);
    setStage("loading-reading");

    if (paymentsEnabled) {
      savePendingGeneration(targetEmail, targetAnswers, belief);
    }

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...targetAnswers,
          email: targetEmail,
          belief,
          ...(membership ? { membershipToken: membership.token, membershipExp: membership.exp } : {}),
        }),
      });

      if (res.status === 403 || res.status === 402) {
        const data = await res.json().catch(() => null);
        if (data?.reading) {
          clearDraftAnswers();
          clearPendingGeneration();
          clearInProgressSession();
          if (typeof data.creditsRemaining === "number") setCredits(data.creditsRemaining);
          setReading(data.reading);
          setStage("reading");
        } else if (res.status === 402) {
          setStage("buy-access");
        } else {
          setStage("already-used");
        }
        return;
      }

      if (!res.ok) throw new Error();

      const data = await res.json();
      clearDraftAnswers();
      clearPendingGeneration();
      clearInProgressSession();
      if (typeof data.creditsRemaining === "number") setCredits(data.creditsRemaining);
      setReading(data);
      setStage("reading");
    } catch {
      if (onErrorStage === "questions") {
        setAnswers(targetAnswers);
        setQuestionsError("Something went wrong finishing your reading. Please try again.");
        setStage("questions");
      } else {
        setHypothesesError("Something went wrong. Please try again.");
        setStage("hypotheses");
      }
    }
  }

  async function handleHypothesisSelect(belief: string) {
    if (!answers) return;
    await generateReading(answers, belief, email);
  }

  if (stage === "reading" && reading) {
    return (
      <main className="px-6 py-10 md:px-16 md:py-16">
        <div className="max-w-[680px] mx-auto">
          <ReadingResult
            reading={reading}
            email={email}
            isMember={!!membership}
          />
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-10 md:px-16 md:py-16">
      <div className="max-w-[680px] mx-auto">
        <div className="bg-white rounded-card shadow-card p-8 md:p-14">
          {stage === "email" && (
            <EmailGate
              onSubmit={handleEmailSubmit}
              initialName={prefillName}
              initialEmail={prefillEmail}
            />
          )}

          {stage === "already-used" && <AlreadyUsed />}

          {stage === "buy-access" && <BuyAccess name={name} email={email} currency={currency} />}

          {stage === "redirecting-checkout" && <SpinnerRedirectingToCheckout />}

          {stage === "resuming-purchase" && <SpinnerResumingPurchase />}

          {stage === "questions" && (
            <>
              {questionsError && (
                <p className="text-lavender text-sm mb-4 text-center">{questionsError}</p>
              )}
              <QuestionForm
                initialAnswers={answers ?? undefined}
                onSubmit={handleQuestionsSubmit}
              />
            </>
          )}

          {stage === "loading-hypotheses" && <SkeletonHypotheses />}

          {stage === "hypotheses" && (
            <>
              {hypothesesError && (
                <p className="text-lavender text-sm mb-4 text-center">{hypothesesError}</p>
              )}
              <HypothesisSelection hypotheses={hypotheses} onSelect={handleHypothesisSelect} />
            </>
          )}

          {stage === "loading-reading" && <SpinnerWritingReading />}
        </div>
      </div>
    </main>
  );
}

export default function ToolPage() {
  return (
    <Suspense fallback={null}>
      <ToolPageInner />
    </Suspense>
  );
}
