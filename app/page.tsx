"use client";

import { useEffect, useState } from "react";
import {
  Frown, AlertTriangle, HelpCircle, CloudRain,
  Sparkles, Heart, Sunrise, CheckCircle2,
  ArrowRight, Check, Plus, Minus, Star,
} from "lucide-react";
import { CRISIS_TEXT, DISCLAIMER_TEXT, AI_DISCLOSURE_TEXT } from "@/lib/legal";
import { trackViewContent } from "@/lib/metaPixel";
import { MEMBERSHIP_URL } from "@/lib/products";

const MYRTHE_PHOTO_URL =
  "https://beyondpsychology.eu/wp-content/uploads/2025/07/Myrthe-team-photo-3.png";

const painCards = [
  { icon: Frown, title: "Something keeps not working, and you've tried everything", body: "A business that almost grows and then stalls. A relationship pattern you keep rebuilding under a new name." },
  { icon: AlertTriangle, title: "A fear showed up that doesn't match the moment", body: "Suddenly scared of flying, of driving, of losing someone, and you can't quite explain why now." },
  { icon: HelpCircle, title: "You keep playing the same role with the same people", body: "Around your parents, your family, certain old friends, you become a version of yourself you thought you'd outgrown." },
  { icon: CloudRain, title: "You already know the word for it, but naming it hasn't changed anything", body: "You've read the books, done the therapy, and you can still feel it running." },
];

const shiftCards = [
  { icon: Sparkles, title: "You know what you actually want", body: "Not what you've talked yourself into accepting, clearly enough to act on it." },
  { icon: Heart, title: "You stop feeling like a guest in your own life", body: "You're in the room, in the decision, in the conversation, as yourself." },
  { icon: Sunrise, title: "You see exactly where the pattern still has grip", body: "You stop being surprised by the moments you go small." },
  { icon: CheckCircle2, title: "You understand why you built it, without shame", body: "The pattern made sense when it started. Seeing that clearly changes what it means about you." },
];

const steps = [
  { title: "Describe the situation you keep finding yourself in", body: "A recurring moment where you hold back, shrink, perform, or act against what you actually want." },
  { title: "Name what you tell yourself about why you do it", body: "The story you've been carrying, so the tool can show you what's underneath it." },
  { title: "Name where you first learned this was the safest way to be", body: "A memory, a person, a period, whatever comes to mind first." },
  { title: "Choose what feels most true, then receive your reading", body: "Pick the explanation that lands, even if it stings, then get five sections back, sent to your inbox as a PDF too." },
  { title: "Use the practice to try, then run it again with new information", body: "Each pass goes deeper. Different situations, different layers, the same pattern seen from a new angle." },
];

const quickTestimonials = [
  "The pattern spotter helped me get to the core of a wound I could not lay my finger on myself. Really helpful! I love how easy this is. Thank you!",
  "The story I might be telling myself really resonated. A beautiful insight came out of it.",
  "You don't get the feeling you did something wrong, but you do get complete honesty.",
];

const objections = [
  { q: "I've done therapy, read all the books, journaled for years. Why would this be any different?", a: "Everything you've tried asked you to do more. This doesn't ask you to fix anything. It shows you what's been happening." },
  { q: "What if I've been performing for so long I don't even know what's real about me anymore?", a: "That's exactly the state this was built for. You describe what you keep doing, the reading builds the picture from there." },
  { q: "I'm scared that if I look at this, I'll have to blow up the life I've built.", a: "Seeing the pattern doesn't force you to do anything. It gives you back the ability to choose." },
  { q: "What if the problem really is that I'm too sensitive or too needy?", a: "Sensitivity and neediness are labels you put on a response that made complete sense given what happened. The Pattern Spotter doesn't confirm the story that something is wrong with you. It shows you where the response came from and what it was protecting. That's not a character flaw. That's a pattern, and patterns can be seen." },
];

const faqs = [
  { q: "How does the Pattern Spotter actually work?", a: "You answer five questions, choose which explanation feels most true, and get five sections back: the pattern, where it came from, where it's still running, where you're less of a victim than you think, and a practice to try. Each section sits in its own card with a copy button, and you also get the whole thing as a PDF, downloadable on the spot and emailed to you." },
  { q: "Is this AI?", a: "Yes — the Pattern Spotter is powered by AI, built on Myrthe's own clinical framework and the exact methodology she uses in real sessions, not a general-purpose chatbot. It's not a back-and-forth conversation: you answer five questions and get one structured reading built from them, and it's not a replacement for therapy." },
  { q: "Is this private? Who sees what I type in?", a: "We ask for your email to give you your reading, that's it. What you write is used only to generate it." },
  { q: "Do I need to answer in English?", a: "No — answer in whatever language feels natural, we'll understand it. Your reading itself always comes back in English." },
  { q: "What does it cost?", a: "Answering the five questions and seeing your possible patterns is free. Once your reading is ready to reveal, unlocking it is €27 for a pack of 5 readings." },
  { q: "Can I run it more than once?", a: "Yes — one pack gives you 5 readings to come back to later, any time you want to go deeper: different situations, different layers, the same pattern seen from a new angle." },
];

function FaqItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="ps2-faq-item">
      <button className="ps2-faq-head" onClick={() => setOpen(!open)}>
        <span>{item.q}</span>
        {open ? <Minus size={18} /> : <Plus size={18} />}
      </button>
      {open && <div className="ps2-faq-body">{item.a}</div>}
    </div>
  );
}

const PS2_STYLES = `
        @import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Cormorant+Garamond:ital@1&family=Open+Sans:wght@300;400;600;700&display=swap');
        .ps2-root {
          --dark: #2C3535;
          --cream: #F5F0E8;
          --mint: #d4e4e0;
          --brown: #7a6248;
          --eyebrow: #c89878;
          --text: #1a1208;
          --lavender: #807bb7;
          --mint-btn: #c89878;
          --peach: #f2e2da;
          font-family: 'Open Sans', sans-serif;
          font-weight: 300;
          color: var(--text);
          background: #fff;
        }
        .ps2-root * { box-sizing: border-box; }
        .ps2-h { font-family: 'Abril Fatface', serif; }
        .ps2-container { max-width: 760px; margin: 0 auto; padding: 0 24px; }


        .ps2-section { padding: 64px 0; }
        @media (min-width: 768px) { .ps2-section { padding: 88px 0; } }
        .ps2-section.hero-pad { padding-top: 140px; }
        @media (min-width: 768px) { .ps2-section.hero-pad { padding-top: 132px; } }
        .ps2-hero-logo { position: absolute; top: 32px; left: 28px; height: 24px; width: auto; }
        @media (min-width: 768px) { .ps2-hero-logo { top: 40px; left: 40px; height: 36px; } }
        .ps2-section.white { background: #fff; }
        .ps2-section.cream { background: var(--cream); }
        .ps2-section.lavender { background: var(--lavender); color: #fff; }
        .ps2-section.dark { background: var(--dark); color: var(--cream); }

        .ps2-eyebrow {
          text-transform: uppercase; letter-spacing: 0.12em; font-size: 12px;
          font-weight: 700; color: var(--eyebrow); text-align: center; margin-bottom: 16px;
        }
        .ps2-h1 { font-size: 32px; line-height: 1.15; text-align: center; color: var(--dark); margin: 0 0 20px; }
        @media (min-width: 768px) { .ps2-h1 { font-size: 46px; } }
        .ps2-h2 { font-size: 26px; line-height: 1.2; color: var(--dark); margin: 0 0 16px; }
        @media (min-width: 768px) { .ps2-h2 { font-size: 32px; } }
        .ps2-h2.center { text-align: center; }
        .ps2-divider { width: 100px; height: 1px; background: rgba(44,53,53,0.25); margin: 24px auto; }
        .ps2-sub { font-size: 17px; line-height: 1.65; text-align: center; color: #4a453c; max-width: 560px; margin: 0 auto; }
        .ps2-p { font-size: 16px; line-height: 1.7; color: #4a453c; margin: 0 0 16px; }
        .ps2-quote {
          font-family: 'Cormorant Garamond', serif; font-weight: 700; font-style: normal;
          font-size: 26px; line-height: 1.35; text-align: center; max-width: 680px;
          margin: 0 auto;
        }
        @media (min-width: 768px) { .ps2-quote { font-size: 36px; } }
        .ps2-quote-highlight { font-style: italic; color: var(--peach); }

        .ps2-btn {
          display: inline-flex; align-items: center; gap: 8px; justify-content: center;
          background: var(--brown); color: #fff; font-weight: 700; font-size: 14px;
          letter-spacing: 0.06em; text-transform: uppercase;
          padding: 18px 36px; border-radius: 6px; text-decoration: none; border: none; cursor: pointer;
          transition: all 200ms ease;
        }
        .ps2-btn:hover { filter: brightness(1.08); transform: translateY(-1px); }
        .ps2-btn.outline { background: transparent; border: 1.5px solid rgba(255,255,255,0.6); }
        .ps2-btn.on-mint { background: var(--mint-btn); }
        .ps2-btn.bright { background: var(--lavender); }
        .ps2-cta-wrap { text-align: center; margin-top: 32px; }
        .ps2-cta-subtext { font-size: 13px; color: #6a6357; margin-top: 14px; max-width: 480px; margin-left: auto; margin-right: auto; }
        .ps2-section.dark .ps2-cta-subtext, .ps2-section.lavender .ps2-cta-subtext { color: rgba(255,255,255,0.75); }
        .ps2-stat-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 40px; }
        @media (min-width: 560px) { .ps2-stat-grid { grid-template-columns: repeat(4, 1fr); } }
        .ps2-stat-card { background: #fff; border-radius: 16px; padding: 28px 12px; text-align: center; box-shadow: 0 4px 14px rgba(0,0,0,0.05); }
        .ps2-stat-num { font-family: 'Abril Fatface', serif; font-size: 30px; color: var(--mint-btn); margin-bottom: 4px; }
        .ps2-stat-label { font-size: 13px; color: #4a453c; }

        .ps2-grid2 { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 40px; }
        @media (min-width: 640px) { .ps2-grid2 { grid-template-columns: 1fr 1fr; } }

        .ps2-card {
          background: #fff; border-radius: 16px; padding: 24px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.06);
        }
        .ps2-icon-chip {
          width: 42px; height: 42px; border-radius: 10px; background: rgba(212,228,224,0.6);
          display: flex; align-items: center; justify-content: center; margin-bottom: 14px; color: var(--dark);
        }
        .ps2-card-title { font-weight: 700; font-size: 16px; margin: 0 0 8px; color: var(--dark); }
        .ps2-card-body { font-size: 14px; line-height: 1.6; color: #4a453c; margin: 0; }

        .ps2-steps { margin-top: 40px; display: flex; flex-direction: column; gap: 0; }
        .ps2-step { display: flex; gap: 20px; padding: 24px 0; border-top: 1px solid rgba(44,53,53,0.12); }
        .ps2-step:last-child { border-bottom: 1px solid rgba(44,53,53,0.12); }
        .ps2-step-num { font-family: 'Abril Fatface', serif; font-size: 22px; color: var(--lavender); flex-shrink: 0; width: 36px; }
        .ps2-step-title { font-weight: 700; font-size: 17px; margin: 0 0 6px; color: var(--dark); }
        .ps2-step-body { font-size: 14.5px; color: #4a453c; margin: 0; line-height: 1.6; }

        .ps2-checklist { margin-top: 32px; display: flex; flex-direction: column; gap: 14px; }
        .ps2-check-item { display: flex; gap: 12px; align-items: flex-start; font-size: 15.5px; line-height: 1.6; }
        .ps2-check-icon { color: var(--lavender); flex-shrink: 0; margin-top: 2px; }

        .ps2-testimonial {
          background: #fff; border-radius: 16px; padding: 28px; margin-top: 20px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.05);
        }
        .ps2-testimonial-placeholder {
          text-align: center; padding: 40px 24px; border-radius: 16px;
          border: 1.5px dashed rgba(44,53,53,0.25); color: #8a8073; font-style: italic; margin-top: 20px;
        }

        .ps2-price-box { text-align: center; margin-top: 32px; }
        .ps2-price-strike { font-size: 15px; color: rgba(245,240,232,0.55); text-decoration: line-through; margin-bottom: 4px; }
        .ps2-price-big { font-family: 'Abril Fatface', serif; font-size: 56px; margin: 8px 0 24px; }

        .ps2-founder-wrap { display: flex; flex-direction: column; gap: 32px; align-items: center; }
        @media (min-width: 768px) { .ps2-founder-wrap { flex-direction: row; align-items: flex-start; } }
        .ps2-founder-photo { width: 220px; height: 220px; border-radius: 16px; object-fit: cover; flex-shrink: 0; }
        .ps2-signature { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 28px; margin-top: 20px; color: var(--dark); }

        .ps2-obj-card { background: #fff; border-radius: 16px; padding: 22px; margin-top: 16px; box-shadow: 0 4px 14px rgba(0,0,0,0.05); }
        .ps2-obj-q { font-weight: 700; font-size: 15px; color: var(--dark); margin-bottom: 10px; }
        .ps2-obj-a { font-size: 14.5px; color: #4a453c; line-height: 1.6; }

        .ps2-faq-item { border-bottom: 1px solid rgba(44,53,53,0.15); }
        .ps2-faq-head {
          width: 100%; background: none; border: none; padding: 22px 0; text-align: left; cursor: pointer;
          display: flex; align-items: center; justify-content: space-between; font-weight: 600; font-size: 16px; color: var(--dark);
        }
        .ps2-faq-body { padding: 0 0 22px; font-size: 14.5px; color: #4a453c; line-height: 1.65; max-width: 620px; }

        .ps2-footer-note { text-align: center; padding: 32px 24px; font-size: 12px; color: #9a9284; }

        .ps2-announce { background: var(--mint-btn); color: #fff; text-align: center; padding: 12px 20px; font-size: 13px; font-weight: 600; line-height: 1.4; }
        .ps2-announce a { color: #fff; text-decoration: underline; font-weight: 700; }
        @media (min-width: 768px) { .ps2-announce { font-size: 14px; } }

        .ps2-phones { display: flex; flex-direction: column; gap: 48px; margin-top: 48px; align-items: center; }
        @media (min-width: 860px) { .ps2-phones { flex-direction: row; justify-content: center; align-items: flex-start; gap: 24px; } }
        .ps2-phone-col { display: flex; flex-direction: column; align-items: center; text-align: center; max-width: 240px; }
        .ps2-phone-num { font-family: 'Abril Fatface', serif; font-size: 14px; color: var(--lavender); letter-spacing: 0.1em; margin-bottom: 14px; }
        .ps2-phone-frame { width: 200px; height: 406px; background: var(--dark); border-radius: 34px; padding: 10px; box-shadow: 0 20px 44px rgba(44,53,53,0.2); position: relative; flex-shrink: 0; }
        .ps2-phone-notch { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); width: 60px; height: 16px; background: var(--dark); border-radius: 0 0 10px 10px; z-index: 2; }
        .ps2-phone-screen { width: 100%; height: 100%; background: #fff; border-radius: 24px; overflow: hidden; padding: 24px 14px 14px; display: flex; flex-direction: column; gap: 10px; }
        .ps2-phone-title { font-weight: 700; font-size: 16px; color: var(--dark); margin: 16px 0 4px; }
        .ps2-phone-body { font-size: 13.5px; color: #4a453c; line-height: 1.55; }

        .ps2-mock-field { text-align: left; border: 1.5px solid rgba(44,53,53,0.14); border-radius: 8px; padding: 8px 10px; }
        .ps2-mock-label { display: block; font-size: 9.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--lavender); margin-bottom: 4px; }
        .ps2-mock-text { display: block; font-size: 11px; color: #4a453c; line-height: 1.4; }
        .ps2-mock-text.short { width: 60%; }
        .ps2-mock-btn { margin-top: auto; background: var(--mint-btn); color: #fff; text-align: center; border-radius: 6px; padding: 9px; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }

        .ps2-mock-option { text-align: left; border: 1.5px solid rgba(44,53,53,0.14); border-radius: 8px; padding: 10px; font-size: 11px; color: #4a453c; line-height: 1.4; display: flex; gap: 8px; align-items: flex-start; }
        .ps2-mock-option.is-selected { border-color: var(--lavender); background: rgba(128,123,183,0.08); }
        .ps2-mock-dot { width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid rgba(44,53,53,0.3); flex-shrink: 0; margin-top: 1px; }
        .ps2-mock-option.is-selected .ps2-mock-dot { border-color: var(--lavender); background: var(--lavender); }

        .ps2-mock-result { text-align: left; border-radius: 8px; background: #fafaf7; padding: 10px; position: relative; padding-left: 16px; }
        .ps2-mock-result::before { content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 3px; background: var(--lavender); border-radius: 2px; }
        .ps2-mock-result-h { font-size: 11px; font-weight: 700; color: var(--dark); margin-bottom: 4px; }
        .ps2-mock-result-line { height: 6px; border-radius: 3px; background: rgba(44,53,53,0.12); margin-bottom: 5px; }

        .ps2-quote-photo { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; border: 3px solid var(--peach); display: block; margin: 0 auto; }
        .ps2-quote-name { font-size: 12.5px; letter-spacing: 0.04em; color: rgba(255,255,255,0.75); text-align: center; margin: 14px 0 0; }

        .ps2-teaser-grid { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 36px; }
        @media (min-width: 760px) { .ps2-teaser-grid { grid-template-columns: repeat(3, 1fr); } }
        .ps2-teaser-card { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 4px 14px rgba(0,0,0,0.05); }
        .ps2-teaser-stars { display: flex; gap: 2px; margin-bottom: 12px; color: var(--mint-btn); }
        .ps2-teaser-quote { font-size: 14.5px; line-height: 1.6; color: #4a453c; font-style: italic; margin: 0; }

        .ps2-hero-grid { display: flex; flex-direction: column; gap: 56px; align-items: center; }
        @media (min-width: 900px) { .ps2-hero-grid { flex-direction: row; align-items: center; gap: 48px; } }
        .ps2-hero-text { width: 100%; }
        @media (min-width: 900px) {
          .ps2-hero-text { flex: 1 1 54%; }
          .ps2-hero-text .ps2-eyebrow { text-align: left; }
          .ps2-hero-text .ps2-h1 { text-align: left; }
          .ps2-hero-text .ps2-sub { text-align: left; margin-left: 0; }
          .ps2-hero-text .ps2-cta-wrap { text-align: left; }
          .ps2-hero-text .ps2-cta-subtext { margin-left: 0; margin-right: 0; }
          .ps2-hero-text .ps2-divider { margin-left: 0; }
        }
        .ps2-hero-visual { position: relative; width: 100%; max-width: 420px; flex: 1 1 42%; text-align: center; }
        .ps2-hero-blob { position: absolute; border-radius: 50%; filter: blur(46px); z-index: 0; }
        .ps2-hero-blob--mint { width: 210px; height: 210px; background: var(--mint); opacity: 0.55; top: -36px; left: -30px; }
        .ps2-hero-blob--sand { width: 190px; height: 190px; background: var(--mint-btn); opacity: 0.4; bottom: -24px; right: -24px; }
        .ps2-hero-mockup-wrap { position: relative; margin-top: 78px; z-index: 1; }
        @media (min-width: 640px) { .ps2-hero-mockup-wrap { margin-top: 92px; } }
        .ps2-hero-mockup { display: block; width: 100%; transform: rotate(-3deg); border-radius: 14px; box-shadow: 0 30px 60px rgba(26,18,8,0.32); }
        .ps2-hero-photo { position: absolute; z-index: 2; top: -76px; right: 18px; width: 136px; height: 136px; object-fit: cover; border-radius: 50%; border: 6px solid #fff; box-shadow: 0 16px 34px rgba(26,18,8,0.3); transform: rotate(4deg); }
        @media (min-width: 640px) { .ps2-hero-photo { width: 164px; height: 164px; top: -92px; right: 24px; } }
        .ps2-hero-badge {
          position: relative; z-index: 2; margin-top: 24px; background: #fff; color: var(--dark);
          display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 30px;
          font-size: 12px; font-weight: 700; box-shadow: 0 12px 26px rgba(26,18,8,0.2); transform: rotate(-3deg);
          white-space: nowrap;
        }
        .ps2-hero-badge svg { color: var(--mint-btn); flex-shrink: 0; }
        .ps2-hero-sparkle { position: absolute; z-index: 2; color: var(--peach); }
        .ps2-hero-sparkle--1 { top: -6px; right: 34%; width: 24px; height: 24px; }
        .ps2-hero-sparkle--2 { bottom: -28px; left: -10px; width: 18px; height: 18px; color: #fff; opacity: 0.8; }

        .ps2-feat-stars { display: flex; justify-content: center; gap: 4px; color: var(--mint-btn); margin-bottom: 24px; }
        .ps2-feat-quote { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 24px; line-height: 1.5; color: var(--dark); text-align: center; margin: 0; }
        @media (min-width: 768px) { .ps2-feat-quote { font-size: 28px; } }
        .ps2-feat-quote strong { font-style: normal; font-weight: 700; }
        .ps2-feat-name { margin: 24px 0 0; text-align: center; font-family: 'Open Sans', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.04em; color: var(--dark); opacity: 0.6; text-transform: uppercase; }
`;

export default function PatternSpotterSalespageV2() {
  useEffect(() => {
    trackViewContent();
  }, []);

  return (
    <div className="ps2-root">
      <style dangerouslySetInnerHTML={{ __html: PS2_STYLES }} />

      {/* ANNOUNCEMENT BANNER */}
      <div className="ps2-announce">
        <p>
          The Pattern Spotter is also available in the membership, from €9,99/month —{" "}
          <a href={MEMBERSHIP_URL} target="_blank" rel="noopener noreferrer">
            become a member here
          </a>
          .
        </p>
      </div>

      {/* HERO */}
      <section className="ps2-section lavender hero-pad" style={{ position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://beyondpsychology.eu/wp-content/uploads/2026/08/New-black-white-logo-BP-1-scaled.png"
          alt="Beyond Psychology"
          className="ps2-hero-logo"
        />
        <div className="ps2-container" style={{ maxWidth: 1080 }}>
          <div className="ps2-hero-grid">
            <div className="ps2-hero-text">
              <p className="ps2-eyebrow" style={{ color: "rgba(255,255,255,0.75)" }}>Introducing The Pattern Spotter</p>
              <h1 className="ps2-h1 ps2-h" style={{ color: "#fff" }}>Discover the pattern that&apos;s subconsciously running your life.</h1>
              <p className="ps2-sub" style={{ color: "rgba(255,255,255,0.9)", marginTop: 20 }}>
                Want someone to finally see the pattern that keeps you stuck, instead of piecing it together yourself from years of therapy, books, and journaling that only ever showed you part of it? That&apos;s exactly what the Pattern Spotter does.
              </p>
              <div className="ps2-cta-wrap">
                <a href="/tool" className="ps2-btn on-mint">Yes, I want to see my pattern</a>
                <p className="ps2-cta-subtext">€27 for 5 readings. Instant access, no account needed. Five questions, five sections back. Built by a psychologist. Sent to your inbox as a PDF.</p>
              </div>
              <div className="ps2-stat-grid">
                <div className="ps2-stat-card"><div className="ps2-stat-num">€27</div><div className="ps2-stat-label">5 readings</div></div>
                <div className="ps2-stat-card"><div className="ps2-stat-num">5</div><div className="ps2-stat-label">Questions</div></div>
                <div className="ps2-stat-card"><div className="ps2-stat-num">5</div><div className="ps2-stat-label">Sections</div></div>
                <div className="ps2-stat-card"><div className="ps2-stat-num">Instant</div><div className="ps2-stat-label">Access</div></div>
              </div>
            </div>
            <div className="ps2-hero-visual">
              <div className="ps2-hero-blob ps2-hero-blob--mint" />
              <div className="ps2-hero-blob ps2-hero-blob--sand" />
              <Sparkles className="ps2-hero-sparkle ps2-hero-sparkle--1" />
              <Sparkles className="ps2-hero-sparkle ps2-hero-sparkle--2" />
              <div className="ps2-hero-mockup-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="ps2-hero-mockup"
                  src="https://beyondpsychology.eu/wp-content/uploads/2026/08/The-Pattern-Spotter-Header-Mock-Up-scaled.png"
                  alt="The Pattern Spotter reading shown on a monitor, laptop, tablet, and phone"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="ps2-hero-photo" src={MYRTHE_PHOTO_URL} alt="Myrthe Glasbergen" />
                <div className="ps2-hero-badge">
                  <Sparkles size={14} />
                  Built by a psychologist
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED REVIEW */}
      <section className="ps2-section" style={{ background: "var(--mint)" }}>
        <div className="ps2-container" style={{ maxWidth: 740 }}>
          <div className="ps2-feat-stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <p className="ps2-feat-quote">
            &quot;Thank you for this! <strong>The results put tears in my eyes.</strong> It felt very personal and safe. Easy to use, and I liked the feature where you choose what fits best.&quot;
          </p>
          <p className="ps2-feat-name">— A Pattern Spotter reader</p>
        </div>
      </section>

      {/* THE STRUGGLE */}
      <section className="ps2-section white">
        <div className="ps2-container">
          <p className="ps2-eyebrow" style={{ textAlign: "left" }}>Real talk</p>
          <h2 className="ps2-h2 ps2-h">You know something is off. You just can't name it.</h2>
          <p className="ps2-p">And until you can name it, nothing actually changes.</p>
          <p className="ps2-p">Maybe it's the business that won't grow no matter what you try. Maybe it's a fear that showed up out of nowhere and doesn't seem to match the moment. Maybe it's the same role you keep playing with your parents, no matter how much distance you've put between you.</p>
          <p className="ps2-p" style={{ fontWeight: 700, color: "var(--dark)" }}>This is probably closer to your reality than you'd expect:</p>

          <div className="ps2-grid2">
            {painCards.map((c, i) => (
              <div className="ps2-card" key={i}>
                <div className="ps2-icon-chip"><c.icon size={20} /></div>
                <p className="ps2-card-title">{c.title}</p>
                <p className="ps2-card-body">{c.body}</p>
              </div>
            ))}
          </div>

          <p className="ps2-p" style={{ textAlign: "center", fontStyle: "italic", marginTop: 40, color: "var(--dark)" }}>&quot;You&apos;re not broken. You&apos;re just still inside a pattern you haven&apos;t been able to see.&quot;</p>
          <p className="ps2-p" style={{ textAlign: "center" }}>That&apos;s exactly what the Pattern Spotter gives you: the name of the pattern, where it came from, and where it&apos;s still running.</p>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Find my pattern</a>
          </div>
        </div>
      </section>

      {/* WHY THIS EXISTS */}
      <section className="ps2-section dark">
        <div className="ps2-container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ps2-quote-photo" src={MYRTHE_PHOTO_URL} alt="Myrthe Glasbergen" />
          <p className="ps2-quote-name">Myrthe Glasbergen, Founder &amp; Psychologist</p>
          <p className="ps2-quote" style={{ color: "var(--cream)", marginTop: 28 }}>
            Because I can see the whole architecture of a pattern within minutes, sitting across from someone, I built a way to give you that same reading,{" "}
            <span className="ps2-quote-highlight">without needing me in the room</span>.
          </p>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.85)", maxWidth: 560, marginLeft: "auto", marginRight: "auto", marginTop: 28 }}>
            Answer five questions and get the reading I&apos;d give you if you were sitting across from me: honest, precise, and kind. You finally see why you do what you do, where it started, and why it made complete sense. Not because something is wrong with you, because there never was, but because you had to learn this pattern to stay safe.
          </p>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.85)", maxWidth: 560, marginLeft: "auto", marginRight: "auto", marginTop: 16 }}>
            Discover your Pattern Spotter, finally understand yourself on a deeper level, and get the knowledge to truly start changing your life.
          </p>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">See my pattern</a>
          </div>
        </div>
      </section>

      {/* QUICK TESTIMONIALS TEASER */}
      <section className="ps2-section cream">
        <div className="ps2-container" style={{ maxWidth: 940 }}>
          <p className="ps2-eyebrow">Already helped many</p>
          <h2 className="ps2-h2 ps2-h center">What people are saying</h2>
          <div className="ps2-teaser-grid">
            {quickTestimonials.map((t, i) => (
              <div className="ps2-teaser-card" key={i}>
                <div className="ps2-teaser-stars">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="ps2-teaser-quote">&quot;{t}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / 3 PHONES */}
      <section className="ps2-section white">
        <div className="ps2-container" style={{ maxWidth: 980 }}>
          <p className="ps2-eyebrow">How it works</p>
          <h2 className="ps2-h2 ps2-h center">From five questions to your full pattern, in three steps</h2>
          <div className="ps2-phones">
            <div className="ps2-phone-col">
              <span className="ps2-phone-num">STEP 01</span>
              <div className="ps2-phone-frame">
                <div className="ps2-phone-notch" />
                <div className="ps2-phone-screen">
                  <div className="ps2-mock-field">
                    <span className="ps2-mock-label">Situation</span>
                    <span className="ps2-mock-text">The same thing keeps happening when I...</span>
                  </div>
                  <div className="ps2-mock-field">
                    <span className="ps2-mock-label">The story</span>
                    <span className="ps2-mock-text short">I tell myself it&apos;s because...</span>
                  </div>
                  <div className="ps2-mock-field">
                    <span className="ps2-mock-label">Where it started</span>
                    <span className="ps2-mock-text short">I think it started when...</span>
                  </div>
                  <div className="ps2-mock-btn">Continue</div>
                </div>
              </div>
              <p className="ps2-phone-title">Fill in your story</p>
              <p className="ps2-phone-body">Answer five short questions about the situation you keep finding yourself in.</p>
            </div>

            <div className="ps2-phone-col">
              <span className="ps2-phone-num">STEP 02</span>
              <div className="ps2-phone-frame">
                <div className="ps2-phone-notch" />
                <div className="ps2-phone-screen">
                  <div className="ps2-mock-option">
                    <span className="ps2-mock-dot" />
                    <span>You learned to go quiet to stay safe around conflict.</span>
                  </div>
                  <div className="ps2-mock-option is-selected">
                    <span className="ps2-mock-dot" />
                    <span>You learned your needs were too much, so you stopped voicing them.</span>
                  </div>
                  <div className="ps2-mock-option">
                    <span className="ps2-mock-dot" />
                    <span>You learned love was conditional on being easy.</span>
                  </div>
                  <div className="ps2-mock-btn">See my reading</div>
                </div>
              </div>
              <p className="ps2-phone-title">Choose what resonates</p>
              <p className="ps2-phone-body">Pick the explanation that actually lands, even if it stings.</p>
            </div>

            <div className="ps2-phone-col">
              <span className="ps2-phone-num">STEP 03</span>
              <div className="ps2-phone-frame">
                <div className="ps2-phone-notch" />
                <div className="ps2-phone-screen">
                  <div className="ps2-mock-result">
                    <div className="ps2-mock-result-h">The pattern</div>
                    <div className="ps2-mock-result-line" style={{ width: "92%" }} />
                    <div className="ps2-mock-result-line" style={{ width: "80%" }} />
                    <div className="ps2-mock-result-line" style={{ width: "60%" }} />
                  </div>
                  <div className="ps2-mock-result">
                    <div className="ps2-mock-result-h">Where it started</div>
                    <div className="ps2-mock-result-line" style={{ width: "85%" }} />
                    <div className="ps2-mock-result-line" style={{ width: "70%" }} />
                  </div>
                  <div className="ps2-mock-result">
                    <div className="ps2-mock-result-h">Where it&apos;s still running</div>
                    <div className="ps2-mock-result-line" style={{ width: "88%" }} />
                  </div>
                </div>
              </div>
              <p className="ps2-phone-title">Get your pattern in full</p>
              <p className="ps2-phone-body">Five sections back: the pattern, its origin, and where it&apos;s still running.</p>
            </div>
          </div>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">See my pattern</a>
          </div>
        </div>
      </section>

      {/* WHAT SHIFTS */}
      <section className="ps2-section cream">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h center">What shifts when you can finally see the pattern</h2>
          <div className="ps2-grid2">
            {shiftCards.map((c, i) => (
              <div className="ps2-card" key={i}>
                <div className="ps2-icon-chip"><c.icon size={20} /></div>
                <p className="ps2-card-title">{c.title}</p>
                <p className="ps2-card-body">{c.body}</p>
              </div>
            ))}
          </div>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Spot my pattern now</a>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="ps2-section white">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h center">5 steps to your pattern, named precisely and in full</h2>
          <p className="ps2-sub">You walk away knowing what the pattern is, where it came from, and where you&apos;re less stuck than you think.</p>
          <div className="ps2-steps">
            {steps.map((s, i) => (
              <div className="ps2-step" key={i}>
                <div className="ps2-step-num">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <p className="ps2-step-title">{s.title}</p>
                  <p className="ps2-step-body">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Start spotting for €27</a>
          </div>
        </div>
      </section>

      {/* NOTE FROM MYRTHE */}
      <section className="ps2-section white">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h">A note from Myrthe</h2>
          <div className="ps2-founder-wrap" style={{ marginTop: 32 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ps2-founder-photo" src={MYRTHE_PHOTO_URL} alt="Myrthe Glasbergen" />
            <div>
              <p className="ps2-p" style={{ fontWeight: 700, color: "var(--dark)" }}>Hey, I&apos;m Myrthe.</p>
              <p className="ps2-p">I&apos;m a psychologist and the founder of Beyond Psychology. My work is about helping you break free from the systems that kept you small: the family system you grew up in, the attachment patterns and coping strategies you built as a child that made sense then and don&apos;t now, and the wider forces, patriarchy, capitalism, gender conditioning, that reinforced all of it, by unshaming what was never actually wrong with you.</p>
              <p className="ps2-p">I built the Pattern Spotter because you already know the word for what you do: people-pleasing, fawning, performing. What you don&apos;t have is someone looking at your specific situation and saying clearly, here is your pattern, here is where it came from, and here is the place you&apos;re less stuck than you think.</p>
              <p className="ps2-p">That&apos;s what the Pattern Spotter gives you. Not soft coaching. Precise, accurate, and without judgment.</p>
              <p className="ps2-signature">Myrthe</p>
              <div className="ps2-cta-wrap" style={{ textAlign: "left", marginTop: 24 }}>
                <a href="/tool" className="ps2-btn on-mint" style={{ width: "auto" }}>I&apos;m ready to see it</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOR YOU IF */}
      <section className="ps2-section cream">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h center">This is for you if</h2>
          <div className="ps2-checklist">
            {[
              "Something in your life keeps not working, no matter how many times you rebuild it differently",
              "A fear or reaction showed up that doesn't seem to match what's actually happening right now",
              "You become a different version of yourself around certain people, especially family",
              "You've read the books, done the therapy, and can still feel the pattern running",
              "You want to know what's actually driving it, not another label",
            ].map((t, i) => (
              <div className="ps2-check-item" key={i}>
                <Check size={18} className="ps2-check-icon" />
                <span>{t}</span>
              </div>
            ))}
          </div>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Unlock the Pattern Spotter</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="ps2-section white">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h center">What people are saying</h2>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;The pattern spotter helped me get to the core of a wound I could not lay my finger on myself. Really helpful! I love how easy this is. Thank you!&quot;</p>
          </div>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;Thank you for this! The results put tears in my eyes. It felt very personal and safe. Easy to use, and I liked the feature where you choose what fits best.&quot;</p>
          </div>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;This isn&apos;t something you rush through. I really had to slow down and tune in to feel where it actually came from, especially since the options were so close to each other. There&apos;s so much nuance in how it spots the pattern and what&apos;s underneath it, it&apos;s brilliant. Your voice is woven through the whole thing. And the way it lands softly at the end, with something real to do next, felt really good.&quot;</p>
          </div>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;The story I might be telling myself really resonated. A beautiful insight came out of it.&quot;</p>
          </div>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;I was hesitant to trust an AI tool. What I liked is that you get multiple possible answers, two didn&apos;t land, the third did. It&apos;s clearly reasoned, so you can choose the one that actually fits you. I came out of it more self-aware.&quot;</p>
          </div>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;I really love the thorough explanation, and the way it lovingly acknowledges why the pattern developed in the first place.&quot;</p>
          </div>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;You don&apos;t get the feeling you did something wrong, but you do get complete honesty.&quot;</p>
          </div>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Show me my pattern</a>
            <p className="ps2-cta-subtext">€27 for 5 readings. Instant access, no account needed. Five questions, five sections back. Built by a psychologist. Sent to your inbox as a PDF.</p>
          </div>
        </div>
      </section>

      {/* GET IT NOW CTA block */}
      <section className="ps2-section" style={{ background: "var(--lavender)", color: "#fff" }} id="tool">
        <div className="ps2-container">
          <p className="ps2-eyebrow" style={{ color: "rgba(255,255,255,0.75)" }}>You are invited to</p>
          <h2 className="ps2-h1 ps2-h" style={{ color: "#fff" }}>Get the Pattern Spotter now</h2>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.9)", maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>A psychologist-led session that covers pattern identification, origin tracing, and blind spot mapping costs upward of €150 per hour, and rarely covers all five in one sitting. The Pattern Spotter delivers all five sections in minutes, the moment you answer your questions — no appointment needed.</p>
          <div className="ps2-price-box">
            <p className="ps2-eyebrow" style={{ color: "rgba(255,255,255,0.75)", marginBottom: 0 }}>Free to</p>
            <div className="ps2-price-big">Begin now</div>
            <a href="/tool" className="ps2-btn on-mint">I am ready</a>
            <p className="ps2-cta-subtext" style={{ color: "rgba(255,255,255,0.85)" }}>€27 for 5 readings. Instant access, no account needed. Five questions, five sections back. Built by a psychologist. Sent to your inbox as a PDF.</p>
          </div>
        </div>
      </section>

      {/* GUARANTEE */}
      <section className="ps2-section cream">
        <div className="ps2-container" style={{ maxWidth: 640 }}>
          <p className="ps2-eyebrow">No risk</p>
          <h2 className="ps2-h2 ps2-h center">Not what you hoped for?</h2>
          <p className="ps2-p" style={{ textAlign: "center" }}>
            If your reading doesn&apos;t land, or doesn&apos;t feel like it&apos;s actually you, email us within 7 days and we&apos;ll refund it, no questions asked. You have nothing to lose by finding out.
          </p>
        </div>
      </section>

      {/* EVERY DAY WITHOUT A NAME */}
      <section className="ps2-section dark">
        <div className="ps2-container">
          <h2 className="ps2-h1 ps2-h" style={{ color: "var(--cream)" }}>Every day without a name for it is another day inside it</h2>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(245,240,232,0.8)" }}>
            Three months from now, without naming this, you are still editing yourself mid-sentence. The pattern doesn&apos;t dissolve on its own. Naming it doesn&apos;t take months. It takes five questions.
          </p>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Name my pattern</a>
          </div>
        </div>
      </section>

      {/* OBJECTIONS */}
      <section className="ps2-section cream">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h center">Are you ready, even if you&apos;ve tried everything before?</h2>
          {objections.map((o, i) => (
            <div className="ps2-obj-card" key={i}>
              <div className="ps2-obj-q">&quot;{o.q}&quot;</div>
              <div className="ps2-obj-a">{o.a}</div>
            </div>
          ))}
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Get my reading</a>
          </div>
        </div>
      </section>

      {/* WHAT'S INSIDE / lavender RECAP */}
      <section className="ps2-section lavender">
        <div className="ps2-container">
          <h2 className="ps2-h1 ps2-h" style={{ color: "#fff" }}>RECAP: what&apos;s inside</h2>
          <div className="ps2-checklist" style={{ marginTop: 32 }}>
            {[
              "Precise pattern identification: what you do, and what it's costing you now",
              "Origin tracing: where the pattern came from, and why it was intelligent then",
              "Blind spot mapping: exactly where it's still running in your life today",
              "A real lever: the specific place the pattern loses its grip",
              "A practice to try: one concrete thing to do with what you just saw",
              "Delivered straight to your inbox as a PDF too, yours to keep",
            ].map((t, i) => (
              <div className="ps2-check-item" key={i} style={{ color: "#fff" }}>
                <Check size={18} style={{ color: "var(--peach)", flexShrink: 0, marginTop: 2 }} />
                <span>{t}</span>
              </div>
            ))}
          </div>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Yes, I want to see my pattern</a>
            <p className="ps2-cta-subtext">€27 for 5 readings. Instant access, no account needed. Five questions, five sections back. Built by a psychologist. Sent to your inbox as a PDF.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ps2-section white">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h">Do you have questions? Here are some answers.</h2>
          <div style={{ marginTop: 24 }}>
            {faqs.map((f, i) => <FaqItem key={i} item={f} />)}
          </div>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Start my reading</a>
            <p className="ps2-cta-subtext">€27 for 5 readings. Instant access, no account needed. Five questions, five sections back. Built by a psychologist. Sent to your inbox as a PDF.</p>
          </div>
        </div>
      </section>

      <div className="ps2-footer-note">
        <p>Beyond Psychology · The Pattern Spotter</p>
        <p style={{ maxWidth: 560, margin: "12px auto 0" }}>{CRISIS_TEXT}</p>
        <p style={{ maxWidth: 560, margin: "8px auto 0" }}>{DISCLAIMER_TEXT}</p>
        <p style={{ maxWidth: 560, margin: "8px auto 0" }}>{AI_DISCLOSURE_TEXT}</p>
      </div>
    </div>
  );
}
