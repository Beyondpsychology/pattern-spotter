"use client";

import { useEffect, useState } from "react";
import { Sparkles, Plus, Minus, Star } from "lucide-react";
import { CRISIS_TEXT, DISCLAIMER_TEXT, AI_DISCLOSURE_TEXT } from "@/lib/legal";
import { trackViewContent } from "@/lib/metaPixel";
import { MEMBERSHIP_URL } from "@/lib/products";

const MYRTHE_PHOTO_URL =
  "https://beyondpsychology.eu/wp-content/uploads/2025/07/Myrthe-team-photo-3.png";

const receiveItems = [
  { label: "The pattern", body: "A description of what you keep doing and what it may help you avoid, protect, or preserve." },
  { label: "Where it came from", body: "A way to understand how you may have learned this response and why it made sense at the time." },
  { label: "Where it's still running", body: "The places it may be shaping how you relate, what you ask for, what you put off, or what you assume will happen next." },
  { label: "Where you have a say", body: "The part you can begin to work with, even when what another person does is outside your control." },
  { label: "A practice to try", body: "One specific thing to pay attention to or do differently the next time you catch yourself in the pattern." },
];

const faqs = [
  { q: "What if I already know what my pattern is?", a: "Bring the situation where knowing hasn't helped you understand why you still do it. You might know you pull away when someone wants to get closer. A reading can help you look at what you expect would happen if you stayed in that conversation, and why pulling away might feel like your only option in the moment." },
  { q: "Is this AI? Who puts the reading together?", a: "Yes. Pattern Spotter uses AI to generate a structured reading from your answers and the explanation you choose. I built it around my psychological framework and Unshame Yourself, so the way it looks at shame, attachment, and coping comes from my work. You can consider what resonates and take the reading back into your own life to see where it fits." },
  { q: "What if I don't know where it started?", a: "Begin with what you know. Describe the situation as it happens now, what you notice yourself doing, and what you usually tell yourself about it. You can be honest about what you're unsure of." },
  { q: "What can I bring to a reading?", a: "One situation you genuinely want to understand. It might be about a partner, your family, a friendship, your work, or a step you keep putting off. The more clearly you can picture one moment, the more your reading has to work with." },
  { q: "What happens after I get my reading?", a: "You can read it at your own pace and try the practice it suggests. If it brings up something else you want to explore, you can use another of your five readings. Your report also points you toward guided somatic sessions if you'd like to work more directly with what came up." },
  { q: "Who can see what I share?", a: "We ask for your email so we can send you your reading, that's it. Your answers are processed by Anthropic's Claude AI only to generate the reading itself, never stored, and never seen by us. The finished reading is saved so you can come back to it, and a PDF copy is emailed to you." },
  { q: "Can I get Pattern Spotter through the membership?", a: "Yes. You can buy five readings here for €27 as a one-time purchase. Beyond Psychology members get unlimited readings while their membership is active, along with guided somatic sessions and other tools to work with what they discover." },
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


        .ps2-section { padding: 76px 0; }
        @media (min-width: 768px) { .ps2-section { padding: 112px 0; } }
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
        .ps2-h1 { font-size: 32px; line-height: 1.18; text-align: center; color: var(--dark); margin: 0 0 28px; }
        @media (min-width: 768px) { .ps2-h1 { font-size: 46px; margin: 0 0 32px; } }
        .ps2-h2 { font-size: 26px; line-height: 1.25; color: var(--dark); margin: 0 0 24px; }
        @media (min-width: 768px) { .ps2-h2 { font-size: 34px; margin: 0 0 28px; } }
        .ps2-h2.center { text-align: center; }
        .ps2-divider { width: 100px; height: 1px; background: rgba(44,53,53,0.25); margin: 24px auto; }
        .ps2-sub { font-size: 18px; line-height: 1.75; text-align: center; color: #4a453c; max-width: 560px; margin: 0 auto; }
        .ps2-hero-lead { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 600; font-size: 22px; line-height: 1.45; text-align: center; max-width: 560px; margin: 0 auto; }
        @media (min-width: 768px) { .ps2-hero-lead { font-size: 25px; } }
        .ps2-hero-punch { font-weight: 700; font-size: 19px; line-height: 1.55; text-align: center; color: #fff; max-width: 560px; margin: 16px auto 0; }
        @media (min-width: 768px) { .ps2-hero-punch { font-size: 21px; } }
        .ps2-p { font-size: 17px; line-height: 1.8; color: #4a453c; margin: 0 0 24px; }
        @media (min-width: 768px) { .ps2-p { font-size: 18px; } }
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

        .ps2-steps { margin-top: 40px; display: flex; flex-direction: column; gap: 0; }
        .ps2-step { display: flex; gap: 20px; padding: 30px 0; border-top: 1px solid rgba(44,53,53,0.12); }
        .ps2-step:last-child { border-bottom: 1px solid rgba(44,53,53,0.12); }
        .ps2-step-num { font-family: 'Abril Fatface', serif; font-size: 22px; color: var(--lavender); flex-shrink: 0; width: 36px; }
        .ps2-step-title { font-weight: 700; font-size: 18px; margin: 0 0 8px; color: var(--dark); }
        .ps2-step-body { font-size: 15.5px; color: #4a453c; margin: 0; line-height: 1.7; }

        .ps2-testimonial {
          background: #fff; border-radius: 16px; padding: 34px; margin-top: 24px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.05);
        }

        .ps2-price-box { text-align: center; margin-top: 32px; }
        .ps2-price-strike { font-size: 15px; color: rgba(245,240,232,0.55); text-decoration: line-through; margin-bottom: 4px; }
        .ps2-price-big { font-family: 'Abril Fatface', serif; font-size: 56px; margin: 8px 0 24px; }

        .ps2-signature { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 24px; margin: 0 0 4px; color: var(--cream); }

        .ps2-faq-item { border-bottom: 1px solid rgba(44,53,53,0.15); }
        .ps2-faq-head {
          width: 100%; background: none; border: none; padding: 26px 0; text-align: left; cursor: pointer;
          display: flex; align-items: center; justify-content: space-between; font-weight: 600; font-size: 17px; color: var(--dark);
        }
        .ps2-faq-body { padding: 0 0 26px; font-size: 15.5px; color: #4a453c; line-height: 1.75; max-width: 620px; }

        .ps2-footer-note { text-align: center; padding: 32px 24px; font-size: 12px; color: #9a9284; }

        .ps2-feat-stars { display: flex; justify-content: center; gap: 4px; color: var(--mint-btn); margin-bottom: 24px; }
        .ps2-feat-quote { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 24px; line-height: 1.5; color: var(--dark); text-align: center; margin: 0; }
        @media (min-width: 768px) { .ps2-feat-quote { font-size: 28px; } }
        .ps2-feat-quote strong { font-style: normal; font-weight: 700; }
        .ps2-feat-name { margin: 24px 0 0; text-align: center; font-family: 'Open Sans', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.04em; color: var(--dark); opacity: 0.6; text-transform: uppercase; }

        .ps2-announce { background: var(--mint-btn); color: #fff; text-align: center; padding: 12px 20px; font-size: 13px; font-weight: 600; line-height: 1.4; }
        .ps2-announce a { color: #fff; text-decoration: underline; font-weight: 700; }
        @media (min-width: 768px) { .ps2-announce { font-size: 14px; } }

        .ps2-hero-grid { display: flex; flex-direction: column; gap: 56px; align-items: center; }
        @media (min-width: 900px) { .ps2-hero-grid { flex-direction: row; align-items: center; gap: 48px; } }
        .ps2-hero-text { width: 100%; }
        @media (min-width: 900px) {
          .ps2-hero-text { flex: 1 1 54%; }
          .ps2-hero-text .ps2-eyebrow { text-align: left; }
          .ps2-hero-text .ps2-h1 { text-align: left; }
          .ps2-hero-text .ps2-sub { text-align: left; margin-left: 0; }
          .ps2-hero-text .ps2-hero-lead { text-align: left; }
          .ps2-hero-text .ps2-hero-punch { text-align: left; margin-left: 0; }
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

        .ps2-problem-grid { display: flex; flex-direction: column; gap: 48px; }
        @media (min-width: 900px) { .ps2-problem-grid { flex-direction: row; gap: 64px; align-items: flex-start; } }
        .ps2-problem-left { flex: 1 1 55%; }
        .ps2-problem-right { flex: 1 1 45%; display: flex; flex-direction: column; }
        .ps2-problem-scene { padding: 26px 0; border-top: 1px solid rgba(44,53,53,0.15); }
        .ps2-problem-scene:last-child { border-bottom: 1px solid rgba(44,53,53,0.15); }
        .ps2-problem-scene-title { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 22px; color: var(--dark); margin: 0 0 10px; }
        .ps2-problem-scene-body { font-size: 16px; line-height: 1.7; color: #4a453c; margin: 0; }

        .ps2-letter-highlight { font-style: italic; font-weight: 700; color: var(--dark); }

        .ps2-sauce-grid { display: flex; flex-direction: column; gap: 40px; }
        @media (min-width: 900px) { .ps2-sauce-grid { flex-direction: row; gap: 64px; align-items: flex-start; } }
        .ps2-sauce-photo-col { flex: 0 0 auto; }
        @media (min-width: 900px) { .ps2-sauce-photo-col { flex: 0 0 300px; } }
        .ps2-sauce-photo { display: block; width: 100%; max-width: 300px; aspect-ratio: 5 / 6; object-fit: cover; border-radius: 10px; }
        .ps2-sauce-text-col { flex: 1 1 auto; }

        .ps2-sauce-lines-left { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 20px; line-height: 1.6; color: var(--peach); margin: 24px 0; }
        @media (min-width: 768px) { .ps2-sauce-lines-left { font-size: 23px; } }

        .ps2-quote-left { text-align: left; max-width: none; margin: 32px 0 24px; font-size: 24px; }
        @media (min-width: 768px) { .ps2-quote-left { font-size: 30px; } }

        .ps2-seen2 { background: var(--cream); padding: 88px 32px 84px; }
        .ps2-seen2-inner { max-width: 1040px; margin: 0 auto; }
        .ps2-seen2-head { text-align: center; margin-bottom: 48px; }
        .ps2-seen2-eyebrow { display: block; font-weight: 600; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: var(--eyebrow); margin-bottom: 14px; }
        .ps2-seen2-h2 { font-size: 44px; line-height: 1.15; color: var(--dark); font-weight: 400; }
        .ps2-seen2-story { display: grid; grid-template-columns: 340px 1fr; background: #fff; border: 1px solid rgba(26,18,8,0.08); border-radius: 16px; overflow: hidden; box-shadow: 0 14px 40px rgba(44,53,53,0.06); }
        .ps2-seen2-stats { background: var(--lavender); color: var(--cream); padding: 48px 36px; display: flex; flex-direction: column; justify-content: center; gap: 30px; text-align: left; }
        .ps2-seen2-num { display: block; font-family: 'Abril Fatface', serif; font-size: 76px; line-height: 1; color: var(--cream); }
        .ps2-seen2-lbl { display: block; margin-top: 8px; font-weight: 600; font-size: 11px; letter-spacing: 2.4px; text-transform: uppercase; color: var(--cream); opacity: 0.92; }
        .ps2-seen2-sep { width: 36px; height: 1px; background: rgba(246,242,235,0.3); }
        .ps2-seen2-quote { padding: 52px 52px 48px; text-align: left; }
        .ps2-seen2-quote-title { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 26px; line-height: 1.25; color: var(--dark); margin-bottom: 14px; }
        .ps2-seen2-quote-intro { font-size: 15px; line-height: 1.6; opacity: 0.75; margin-bottom: 22px; }
        .ps2-seen2-blockquote { position: relative; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 27px; line-height: 1.45; color: var(--dark); padding-left: 30px; border-left: 3px solid var(--eyebrow); margin: 0; }
        .ps2-seen2-blockquote strong { font-weight: 500; background: linear-gradient(transparent 62%, rgba(200,152,120,0.32) 62%); }
        .ps2-seen2-second { max-width: 720px; margin: 48px auto 0; text-align: center; }
        .ps2-seen2-mark { display: block; width: 44px; height: 3px; background: var(--lavender); margin: 0 auto 22px; border-radius: 2px; }
        .ps2-seen2-second-p { font-size: 16.5px; line-height: 1.75; opacity: 0.82; }
        @media (max-width: 860px) {
          .ps2-seen2 { padding: 56px 20px 54px; }
          .ps2-seen2-h2 { font-size: 31px; }
          .ps2-seen2-head { margin-bottom: 32px; }
          .ps2-seen2-story { grid-template-columns: 1fr; }
          .ps2-seen2-stats { flex-direction: row; justify-content: space-around; align-items: center; gap: 14px; padding: 30px 20px; text-align: center; }
          .ps2-seen2-sep { display: none; }
          .ps2-seen2-num { font-size: 52px; }
          .ps2-seen2-lbl { font-size: 10px; letter-spacing: 1.8px; }
          .ps2-seen2-quote { padding: 32px 24px 30px; }
          .ps2-seen2-quote-title { font-size: 22px; }
          .ps2-seen2-blockquote { font-size: 22px; padding-left: 20px; }
          .ps2-seen2-second { margin-top: 36px; }
        }

        .ps2-portrait-wrap { display: flex; flex-direction: column; align-items: center; }
        @media (min-width: 768px) {
          .ps2-portrait-wrap { flex-direction: row-reverse; align-items: center; justify-content: center; gap: 56px; }
          .ps2-portrait-wrap .ps2-quote { text-align: left; margin: 0; }
          .ps2-portrait-wrap .ps2-p { text-align: left; margin-left: 0; margin-right: 0; }
        }
        .ps2-portrait-byline { display: flex; align-items: center; gap: 14px; margin-top: 28px; }
        @media (min-width: 768px) { .ps2-portrait-byline { flex-direction: column; align-items: flex-start; margin-top: 0; flex-shrink: 0; } }
        .ps2-portrait-photo { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; border: 2px solid var(--peach); flex-shrink: 0; }
        @media (min-width: 768px) { .ps2-portrait-photo { width: 180px; height: 180px; border-width: 4px; } }
        .ps2-portrait-name { font-size: 13px; color: rgba(255,255,255,0.75); margin: 0; line-height: 1.5; }

        .ps2-sample-grid { display: flex; flex-direction: column; gap: 40px; margin-top: 44px; }
        @media (min-width: 900px) { .ps2-sample-grid { flex-direction: row; align-items: flex-start; gap: 56px; } }
        .ps2-sample-text { flex: 1 1 55%; }
        .ps2-sample-image { flex: 1 1 45%; }
        .ps2-sample-image img { width: 100%; border-radius: 10px; box-shadow: 0 20px 44px rgba(26,18,8,0.18); display: block; }
        .ps2-sample-line { font-weight: 700; color: var(--dark); margin: 0 0 8px; }

        .ps2-steps3 { background: var(--mint); padding: 92px 32px 88px; }
        .ps2-steps3-inner { max-width: 1100px; margin: 0 auto; }
        .ps2-steps3-head { text-align: center; max-width: 760px; margin: 0 auto 56px; }
        .ps2-steps3-eyebrow { display: block; font-weight: 600; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #8a6a4a; margin-bottom: 16px; }
        .ps2-steps3-h2 { font-size: 44px; line-height: 1.15; color: var(--dark); font-weight: 400; }
        .ps2-steps3-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .ps2-steps3-step { background: #fff; box-shadow: 0 14px 40px rgba(44,53,53,0.08); color: #1a1208; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; }
        .ps2-steps3-well { height: 250px; display: flex; align-items: center; justify-content: center; padding: 24px; }
        .ps2-steps3-w1 { background: #e4e2f1; }
        .ps2-steps3-w2 { background: var(--cream); }
        .ps2-steps3-w3 { background: #eadfcf; }
        .ps2-steps3-ui { width: 100%; background: #fffefb; border-radius: 12px; padding: 18px; box-shadow: 0 8px 24px rgba(44,53,53,0.1); text-align: left; }
        .ps2-steps3-pill { display: inline-block; font-weight: 600; font-size: 11px; background: #e4e9e6; color: var(--dark); padding: 4px 10px; border-radius: 12px; margin-bottom: 10px; }
        .ps2-steps3-q { font-family: 'Abril Fatface', serif; font-size: 18px; line-height: 1.25; color: var(--dark); margin-bottom: 12px; }
        .ps2-steps3-field { font-size: 13px; line-height: 1.45; color: #4a4560; background: #f6f4fc; border: 1px solid #d9d5ec; border-radius: 6px; padding: 10px 12px; }
        .ps2-steps3-opt { font-size: 12.5px; line-height: 1.4; color: var(--dark); border: 1px solid rgba(26,18,8,0.12); border-radius: 6px; padding: 9px 11px; margin-top: 7px; background: #fff; }
        .ps2-steps3-opt-on { background: #ece9f6; border-color: var(--lavender); color: #4a4560; }
        .ps2-steps3-pat { border-left: 4px solid var(--lavender); }
        .ps2-steps3-pat .ps2-steps3-q { margin-bottom: 8px; }
        .ps2-steps3-it { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 16px; line-height: 1.4; color: var(--dark); margin-bottom: 12px; }
        .ps2-steps3-row { font-weight: 600; font-size: 12.5px; color: var(--dark); padding: 9px 0; border-top: 1px solid rgba(26,18,8,0.1); }
        .ps2-steps3-body { padding: 28px 28px 32px; text-align: left; }
        .ps2-steps3-num { display: inline-block; width: 32px; height: 32px; border-radius: 50%; background: var(--lavender); color: var(--cream); font-family: 'Abril Fatface', serif; font-size: 16px; line-height: 32px; text-align: center; margin-bottom: 14px; }
        .ps2-steps3-body h3 { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 26px; line-height: 1.2; color: var(--dark); margin-bottom: 12px; }
        .ps2-steps3-body p { font-size: 15.5px; line-height: 1.65; opacity: 0.85; }
        .ps2-steps3-close { max-width: 760px; margin: 60px auto 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 30px; line-height: 1.4; color: var(--dark); }
        .ps2-steps3-close-mark { display: block; width: 44px; height: 3px; background: var(--lavender); border-radius: 2px; margin: 0 auto 26px; }
        @media (max-width: 900px) {
          .ps2-steps3 { padding: 58px 20px 56px; }
          .ps2-steps3-h2 { font-size: 31px; }
          .ps2-steps3-head { margin-bottom: 34px; }
          .ps2-steps3-grid { grid-template-columns: 1fr; gap: 20px; }
          .ps2-steps3-well { height: auto; padding: 22px 18px; }
          .ps2-steps3-body { padding: 24px 22px 28px; }
          .ps2-steps3-body h3 { font-size: 23px; }
          .ps2-steps3-close { font-size: 23px; margin-top: 40px; }
        }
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

      {/* 1. HERO */}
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
              <p className="ps2-hero-lead" style={{ color: "#fff", marginTop: 20 }}>
                Want someone to finally see the pattern that keeps you stuck, instead of piecing it together yourself from years of therapy, books, and journaling that only ever showed you part of it?
              </p>
              <p className="ps2-sub" style={{ color: "rgba(255,255,255,0.9)", marginTop: 18 }}>
                You know that moment when someone puts it into words and you think, Oh. That&apos;s exactly what&apos;s been happening?
              </p>
              <p className="ps2-hero-punch" style={{ marginTop: 14 }}>
                That&apos;s exactly what the Pattern Spotter does.
              </p>
              <div className="ps2-cta-wrap">
                <a href="/tool" className="ps2-btn on-mint">Show me my pattern</a>
                <p className="ps2-cta-subtext">€27 for five personalized readings · One-time purchase · Instant access — sent to your inbox as a PDF</p>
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

      {/* 2. THE PROBLEM */}
      <section className="ps2-section white">
        <div className="ps2-container" style={{ maxWidth: 1040 }}>
          <div className="ps2-problem-grid">
            <div className="ps2-problem-left">
              <p className="ps2-eyebrow" style={{ textAlign: "left" }}>Real talk</p>
              <h2 className="ps2-h2 ps2-h">The same pattern can run through your whole life.</h2>
              <p className="ps2-p">
                You might already have a name for what you do. A lot of the people who sit down with me do. They&apos;ve read about it, talked about it, and can describe what happens in remarkable detail. Then it happens again, with someone else, and they wonder how something they understand so well can still have such a hold on them.
              </p>
              <p className="ps2-quote" style={{ color: "var(--dark)", textAlign: "left", maxWidth: "none", margin: "40px 0 0" }}>
                Different people. Different situations. And still, there&apos;s a moment when you recognize yourself doing it again.
              </p>
            </div>
            <div className="ps2-problem-right">
              <div className="ps2-problem-scene">
                <h3 className="ps2-problem-scene-title">With someone you love</h3>
                <p className="ps2-problem-scene-body">You want them to come closer. Then they ask how you really feel and you say you&apos;re tired.</p>
              </div>
              <div className="ps2-problem-scene">
                <h3 className="ps2-problem-scene-title">At work</h3>
                <p className="ps2-problem-scene-body">You know what you think in the meeting. Then someone pushes back, and you hear yourself agreeing before you&apos;ve said what you came there to say.</p>
              </div>
              <div className="ps2-problem-scene">
                <h3 className="ps2-problem-scene-title">Back with your family</h3>
                <p className="ps2-problem-scene-body">You laugh at a comment that hurts. You only realize how angry you are on the way home.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECRET SAUCE */}
      <section className="ps2-section dark">
        <div className="ps2-container" style={{ maxWidth: 1040 }}>
          <div className="ps2-sauce-grid">
            <div className="ps2-sauce-photo-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="ps2-sauce-photo"
                src="https://beyondpsychology.eu/wp-content/uploads/2026/05/IMG_8887-2-scaled.jpg"
                alt="Myrthe Glasbergen"
              />
              <p className="ps2-signature" style={{ fontFamily: "'Open Sans', sans-serif", fontStyle: "normal", fontWeight: 700, fontSize: 15, marginTop: 16, marginBottom: 2 }}>Myrthe Glasbergen, MSc.</p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", margin: 0 }}>Psychologist &amp; founder of Beyond Psychology</p>
            </div>
            <div className="ps2-sauce-text-col">
              <h2 className="ps2-h2 ps2-h" style={{ color: "var(--cream)" }}>I can usually tell within the first few minutes.</h2>

              <p className="ps2-p" style={{ color: "rgba(255,255,255,0.85)" }}>
                Someone sits across from me, and before they&apos;ve said much of anything, I already sense where the pattern lives.
              </p>

              <p className="ps2-sauce-lines-left">
                The way a sentence stops halfway.
                <br />
                The small laugh right after something that clearly wasn&apos;t funny.
                <br />
                The apology that arrives before anyone asked for one.
              </p>

              <p className="ps2-p" style={{ color: "rgba(255,255,255,0.85)" }}>
                If a behavior survives your own understanding of it, the behavior isn&apos;t the problem anymore.
              </p>

              <p className="ps2-p" style={{ color: "#fff", fontWeight: 700 }}>
                It&apos;s doing a job. Protecting something.
              </p>

              <p className="ps2-p" style={{ color: "rgba(255,255,255,0.85)" }}>
                Usually something so old you built it before you had words for what you needed protecting from.
              </p>

              <p className="ps2-quote ps2-quote-left" style={{ color: "var(--peach)" }}>
                What would you have had to feel if you hadn&apos;t done that?
              </p>

              <p className="ps2-p" style={{ color: "rgba(255,255,255,0.85)" }}>
                Sometimes the answer changes the whole story.
              </p>

              <p className="ps2-p" style={{ color: "rgba(255,255,255,0.85)", marginBottom: 0 }}>
                That&apos;s what I built the Pattern Spotter to be. A close read, the kind I&apos;d give you in a session, of what your pattern is actually protecting, and where it&apos;s costing you more than it&apos;s saving you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IT FEELS LIKE TO BE SEEN */}
      <section className="ps2-seen2">
        <div className="ps2-seen2-inner">
          <div className="ps2-seen2-head">
            <span className="ps2-seen2-eyebrow">A real session</span>
            <h2 className="ps2-seen2-h2 ps2-h">What it feels like to be seen</h2>
          </div>
          <div className="ps2-seen2-story">
            <div className="ps2-seen2-stats">
              <div className="ps2-seen2-stat">
                <span className="ps2-seen2-num">20</span>
                <span className="ps2-seen2-lbl">Years of therapy</span>
              </div>
              <div className="ps2-seen2-sep" />
              <div className="ps2-seen2-stat">
                <span className="ps2-seen2-num">25</span>
                <span className="ps2-seen2-lbl">Minutes, one session</span>
              </div>
            </div>
            <div className="ps2-seen2-quote">
              <h3 className="ps2-seen2-quote-title">Twenty years of therapy. One twenty-five-minute session.</h3>
              <p className="ps2-seen2-quote-intro">At the end of our first session, which lasted twenty-five minutes, she said:</p>
              <blockquote className="ps2-seen2-blockquote">
                &ldquo;I&apos;ve been in therapy for years and years. Twenty years. And this is my first time talking to you. It&apos;s been twenty-five minutes and you can see exactly what this is about, where things are going wrong, and what I keep running up against. <strong>I feel so seen!</strong>&rdquo;
              </blockquote>
            </div>
          </div>
          <div className="ps2-seen2-second">
            <span className="ps2-seen2-mark" />
            <h3 className="ps2-seen2-quote-title">When someone finally puts it into words</h3>
            <p className="ps2-seen2-second-p">
              A woman in a senior management role told me how much it meant to hear me describe what she was going through. I&apos;d found words for something she knew from the inside, but couldn&apos;t quite put a finger on.
            </p>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="ps2-steps3">
        <div className="ps2-steps3-inner">
          <div className="ps2-steps3-head">
            <span className="ps2-steps3-eyebrow">How it works</span>
            <h2 className="ps2-steps3-h2 ps2-h">Three steps that make a Pattern Spotter reading feel like it&apos;s about you.</h2>
          </div>
          <div className="ps2-steps3-grid">
            <div className="ps2-steps3-step">
              <div className="ps2-steps3-well ps2-steps3-w1">
                <div className="ps2-steps3-ui">
                  <span className="ps2-steps3-pill">0 / 5 answered</span>
                  <div className="ps2-steps3-q">The situation you keep finding yourself in</div>
                  <div className="ps2-steps3-field">I get close to someone and slowly stop saying what I actually want.</div>
                </div>
              </div>
              <div className="ps2-steps3-body">
                <span className="ps2-steps3-num">1</span>
                <h3>Start with your situation</h3>
                <p>Start with a moment you keep coming back to. Five questions help you describe what happens and how you&apos;ve been making sense of it.</p>
              </div>
            </div>
            <div className="ps2-steps3-step">
              <div className="ps2-steps3-well ps2-steps3-w2">
                <div className="ps2-steps3-ui">
                  <div className="ps2-steps3-q">Which of these feels most true?</div>
                  <div className="ps2-steps3-opt">Being easy to love meant taking up less space.</div>
                  <div className="ps2-steps3-opt ps2-steps3-opt-on">Voicing a need felt like putting the relationship at risk.</div>
                  <div className="ps2-steps3-opt">Love had to be earned by being useful.</div>
                </div>
              </div>
              <div className="ps2-steps3-body">
                <span className="ps2-steps3-num">2</span>
                <h3>Choose what rings true</h3>
                <p>You&apos;ll see different explanations for what might be driving the pattern. Choose the one that best fits your experience.</p>
              </div>
            </div>
            <div className="ps2-steps3-step">
              <div className="ps2-steps3-well ps2-steps3-w3">
                <div className="ps2-steps3-ui ps2-steps3-pat">
                  <div className="ps2-steps3-q">The pattern</div>
                  <div className="ps2-steps3-it">&ldquo;You lose yourself in relationships. Not all at once, but one adjustment at a time.&rdquo;</div>
                  <div className="ps2-steps3-row">Where it came from</div>
                  <div className="ps2-steps3-row">Where it&apos;s still running</div>
                </div>
              </div>
              <div className="ps2-steps3-body">
                <span className="ps2-steps3-num">3</span>
                <h3>See what you&apos;ve been missing</h3>
                <p>See what the pattern may be protecting, where it still shows up, and what you can try next. Your reading is sent to your inbox as a PDF.</p>
              </div>
            </div>
          </div>
          <p className="ps2-steps3-close">
            <span className="ps2-steps3-close-mark" />
            I built these three steps into Pattern Spotter so you could bring in a situation you know by heart and leave with words for what you&apos;d been missing, and a place to begin when it happens again.
          </p>
        </div>
      </section>

      {/* 4. TRANSFORMATION */}
      <section className="ps2-section cream">
        <div className="ps2-container" style={{ maxWidth: 620 }}>
          <h2 className="ps2-h2 ps2-h center">I thought I was anxious. I was avoidant.</h2>
          <p className="ps2-p">
            For a long time, I thought of myself as anxiously attached. I knew how much it affected me when I felt someone pulling away. I wanted closeness, and I spent a lot of time thinking about what might make it feel more secure.
          </p>
          <p className="ps2-p">
            Then I began to notice what I did when closeness asked something of me. When a conversation needed me to say what I actually felt. When being understood meant letting someone see something I&apos;d rather keep to myself.{" "}
            <span className="ps2-letter-highlight">I could be deeply afraid of losing the connection and avoid the very conversations that would have made it more real.</span>
          </p>
          <p className="ps2-p">
            Once I saw that, I had something different to work with. I could begin to notice the moments when I wanted someone to come closer and was also holding something back. I could ask myself what I was waiting for them to understand, and what I hadn&apos;t actually told them.
          </p>
          <p className="ps2-p">
            That discovery gave me somewhere to go. I could spend all evening trying to work out how someone felt about me. Or I could notice the one sentence I hadn&apos;t said, and get curious about what it would cost me to let them hear it.
          </p>
          <p className="ps2-p">
            That&apos;s what I want a reading to open up for you. You might feel relief at finally seeing why something has been so hard. You might also spot a moment where you have a little more say in what happens next than you&apos;d realized.
          </p>
        </div>
      </section>

      {/* 6. PORTRAIT QUOTE INTERLUDE */}
      <section className="ps2-section dark">
        <div className="ps2-container">
          <div className="ps2-portrait-wrap">
            <div>
              <p className="ps2-quote" style={{ color: "var(--cream)" }}>
                There&apos;s a moment in my sessions I love. I put something into words and the person in front of me says,{" "}
                <span className="ps2-quote-highlight">&quot;Yes. That&apos;s exactly what&apos;s going on inside me.&quot;</span>
              </p>
              <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.85)", maxWidth: 480, marginLeft: "auto", marginRight: "auto", marginTop: 20 }}>
                I wanted you to have that moment with Pattern Spotter, too.
              </p>
            </div>
            <div className="ps2-portrait-byline">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ps2-portrait-photo" src={MYRTHE_PHOTO_URL} alt="Myrthe Glasbergen" />
              <p className="ps2-portrait-name">
                Myrthe Glasbergen, MSc.
                <br />
                Psychologist &amp; founder of Beyond Psychology
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SHOW WHAT'S INSIDE / SAMPLE READING */}
      <section className="ps2-section white">
        <div className="ps2-container" style={{ maxWidth: 1000 }}>
          <div className="ps2-sample-grid">
            <div className="ps2-sample-text">
              <p className="ps2-eyebrow" style={{ textAlign: "left" }}>A reading, in practice</p>
              <h2 className="ps2-h2 ps2-h">&quot;Why do I keep losing myself in relationships?&quot;</h2>
              <p className="ps2-p">
                In one Pattern Spotter reading, the person already knew what they did. They adapted so completely to the person they were with that after a while they missed themselves. They kept wondering whether they truly wanted to be alone or whether they were running away.
              </p>
              <p className="ps2-sample-line">Here&apos;s a line from the reading:</p>
              <p className="ps2-quote" style={{ textAlign: "left", fontSize: 22, margin: "0 0 20px" }}>
                &quot;The grief and longing you feel in relationships is not confusion. It is the cost you are paying to avoid the moment where you ask someone to stay with you as you actually are.&quot;
              </p>
              <p className="ps2-p">
                There&apos;s a different question in that sentence. Imagine always making room for the other person&apos;s dreams, soothing their fears, becoming the person they&apos;d most want beside them. You can spend years doing that without having to find out what would happen if you brought your own dreams and needs into the relationship and waited to see how they responded.
              </p>
              <p className="ps2-p">
                That changes what you can pay attention to the next time it happens. You might catch the moment you&apos;re about to make their disappointment your responsibility. For a second, you can feel what it would be like to let them have that feeling while you&apos;re still there with your own answer.
              </p>
              <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>
                Your reading will follow your situation. This is an example of how far one familiar question can take you.
              </p>
            </div>
            <div className="ps2-sample-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/salespage/sample-pdf-crop.png" alt="A page from an example Pattern Spotter reading" />
            </div>
          </div>

          <h3 className="ps2-h2 ps2-h center" style={{ marginTop: 64 }}>What you&apos;ll receive in your reading</h3>
          <div className="ps2-steps" style={{ maxWidth: 680, marginLeft: "auto", marginRight: "auto" }}>
            {receiveItems.map((item, i) => (
              <div className="ps2-step" key={i}>
                <div>
                  <p className="ps2-step-title">{item.label}</p>
                  <p className="ps2-step-body">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SOCIAL PROOF */}
      <section className="ps2-section cream">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h center">What readers recognized</h2>
          <p className="ps2-quote" style={{ color: "var(--dark)", marginTop: 32 }}>
            &quot;This isn&apos;t something you rush through. I really had to slow down and tune in to feel where it actually came from, especially since the options were so close to each other. There&apos;s so much nuance in how it spots the pattern and what&apos;s underneath it, it&apos;s brilliant. Your voice is woven through the whole thing. And the way it lands softly at the end, with something real to do next, felt really good.&quot;
          </p>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;The pattern spotter helped me get to the core of a wound I could not lay my finger on myself. Really helpful! I love how easy this is. Thank you!&quot;</p>
          </div>
          <div className="ps2-testimonial">
            <p className="ps2-p" style={{ fontStyle: "italic", marginBottom: 0 }}>&quot;I was hesitant to trust an AI tool. What I liked is that you get multiple possible answers, two didn&apos;t land, the third did. It&apos;s clearly reasoned, so you can choose the one that actually fits you. I came out of it more self-aware.&quot;</p>
          </div>
        </div>
      </section>

      {/* 9. MAIN OFFER */}
      <section className="ps2-section lavender" id="tool">
        <div className="ps2-container">
          <h2 className="ps2-h1 ps2-h" style={{ color: "#fff" }}>Five chances to look at something you&apos;ve been living with</h2>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.9)", maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
            Start with the situation you&apos;d want to tell me about if we sat down together.
          </p>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.9)", maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
            You can use another reading when you notice the same thing happening somewhere you didn&apos;t expect. Or bring a completely different question. The thing you keep putting off. The kind of relationship you keep finding yourself in. The moment you feel yourself going quiet and can&apos;t quite say why.
          </p>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.9)", maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
            A package of three individual sessions with me costs €650. Pattern Spotter gives you five written readings for €27, built from the same way I listen for patterns and put words to what I see.
          </p>
          <div className="ps2-price-box">
            <p className="ps2-eyebrow" style={{ color: "rgba(255,255,255,0.75)", marginBottom: 0 }}>One-time purchase</p>
            <div className="ps2-price-big">€27</div>
            <a href="/tool" className="ps2-btn on-mint">Get my five readings</a>
            <p className="ps2-cta-subtext" style={{ color: "rgba(255,255,255,0.85)" }}>Five personalized readings · Instant access · A PDF of each reading to keep</p>
          </div>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(255,255,255,0.75)", fontSize: 13, maxWidth: 480, marginLeft: "auto", marginRight: "auto", marginTop: 40 }}>
            Pattern Spotter is also included in the{" "}
            <a href={MEMBERSHIP_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#fff", textDecoration: "underline" }}>
              Beyond Psychology membership
            </a>
            , with unlimited readings and guided sessions to help you work with what you discover.
          </p>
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

      {/* 10. OBJECTIONS AND FAQ */}
      <section className="ps2-section white">
        <div className="ps2-container">
          <h2 className="ps2-h2 ps2-h">Questions you might still have</h2>
          <div style={{ marginTop: 24 }}>
            {faqs.map((f, i) => <FaqItem key={i} item={f} />)}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="ps2-section dark">
        <div className="ps2-container">
          <h2 className="ps2-h1 ps2-h" style={{ color: "var(--cream)" }}>Start with the thing you still can&apos;t quite explain.</h2>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(245,240,232,0.8)" }}>
            You may already know what you usually do. What would it be like to finally understand why that particular moment has so much power over you?
          </p>
          <p className="ps2-p" style={{ textAlign: "center", color: "rgba(245,240,232,0.8)" }}>
            Bring it to Pattern Spotter. I built it for the moment you recognize yourself in a sentence and suddenly see something you&apos;d been missing.
          </p>
          <div className="ps2-cta-wrap">
            <a href="/tool" className="ps2-btn on-mint">Show me my pattern</a>
            <p className="ps2-cta-subtext">€27 for five personalized readings · One-time purchase · Instant access</p>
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
