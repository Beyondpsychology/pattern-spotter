"use client";

import { useEffect, useState } from "react";
import { Sparkles, Plus, Minus, Star } from "lucide-react";
import { CRISIS_TEXT, DISCLAIMER_TEXT, AI_DISCLOSURE_TEXT } from "@/lib/legal";
import { trackViewContent } from "@/lib/metaPixel";

const MYRTHE_PHOTO_URL =
  "https://beyondpsychology.eu/wp-content/uploads/2025/07/Myrthe-team-photo-3.png";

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

        .ps2-topbar { background: var(--dark); padding: 24px; text-align: center; }
        .ps2-topbar p { max-width: 940px; margin: 0 auto; font-size: 17px; line-height: 1.6; font-weight: 700; color: #fff; }
        .ps2-topbar em { font-style: italic; }
        @media (min-width: 768px) { .ps2-topbar p { font-size: 20px; } }
        .ps2-topbar .ps2-gold { color: #e6c590; text-shadow: 0 0 18px rgba(211,173,127,.55); }

        .ps2-hero-grid {
          display: grid; grid-template-columns: 1fr; row-gap: 40px;
          grid-template-areas: "top" "visual" "rest";
        }
        @media (min-width: 900px) {
          .ps2-hero-grid {
            grid-template-columns: 54fr 42fr; column-gap: 48px; row-gap: 0; align-items: center;
            grid-template-areas: "top visual" "rest visual";
          }
        }
        .ps2-hero-top { grid-area: top; width: 100%; }
        .ps2-hero-rest { grid-area: rest; width: 100%; }
        @media (min-width: 900px) {
          .ps2-hero-top, .ps2-hero-rest { text-align: left; }
          .ps2-hero-top .ps2-eyebrow { text-align: left; }
          .ps2-hero-top .ps2-h1 { text-align: left; }
          .ps2-hero-rest .ps2-sub { text-align: left; margin-left: 0; }
          .ps2-hero-rest .ps2-hero-lead { text-align: left; }
          .ps2-hero-rest .ps2-cta-wrap { text-align: left; }
          .ps2-hero-rest .ps2-cta-subtext { margin-left: 0; margin-right: 0; }
        }
        @media (min-width: 900px) { .ps2-hero-rest .ps2-hero-lead { margin-left: 0; } }
        .ps2-hero-visual { grid-area: visual; position: relative; width: 100%; max-width: 420px; margin: 0 auto; text-align: center; }
        @media (min-width: 900px) { .ps2-hero-visual { margin: 0; } }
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

        /* HERO THEME A: purple with warm glow */
        .ps2-section.lavender.ps2-hero-a{background:radial-gradient(ellipse 60% 55% at 88% 92%,rgba(211,173,127,.62) 0,rgba(211,173,127,0) 70%),radial-gradient(ellipse 50% 45% at 8% 0%,rgba(212,228,224,.28) 0,transparent 70%),linear-gradient(160deg,#4f4990 0%,#6b65a8 38%,#8f8ac2 72%,#a8a3d3 100%)}
        .ps2-hero-a .ps2-btn.on-mint{background:linear-gradient(135deg,#d9b48a,#c89878);color:#fff;box-shadow:0 10px 30px rgba(200,152,120,.5)}
        .ps2-hero-a .ps2-btn.on-mint:hover{background:#b9835f}
        .ps2-hero-a .ps2-hero-blob--mint{background:#f6dfba;opacity:.45}
        .ps2-hero-a .ps2-cta-subtext{color:rgba(255,255,255,.85)}
        .ps2-hero-a .ps2-stat-card{background:rgba(255,255,255,.14);box-shadow:none;border:1px solid rgba(255,255,255,.22)}
        .ps2-hero-a .ps2-stat-num{color:#f6dfba}
        .ps2-hero-a .ps2-stat-label{color:rgba(255,255,255,.85)}

        /* REAL TALK + BUT blocks, two column layout */
        .ps2-rt { background: #fff; padding: 80px 0; }
        .ps2-rt.alt { background: var(--cream); }
        @media (min-width: 900px) { .ps2-rt { padding: 112px 0; } }
        .ps2-rt-wrap { max-width: 1040px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: minmax(0,1fr); grid-template-areas: "main" "side" "quote"; row-gap: 48px; }
        @media (min-width: 900px) { .ps2-rt-wrap { grid-template-columns: minmax(0,6fr) minmax(0,5fr); grid-template-areas: "main side" "main quote"; column-gap: 80px; row-gap: 0; grid-template-rows: auto 1fr; align-items: start; } }
        .ps2-rt-main { grid-area: main; }
        .ps2-rt-side { grid-area: side; padding-top: 6px; }
        .ps2-rt-quote { grid-area: quote; }
        .ps2-rt-eyebrow { text-transform: uppercase; letter-spacing: 0.12em; font-size: 13px; font-weight: 700; color: var(--eyebrow); margin: 0 0 18px; }
        .ps2-rt-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--dark); margin: 0 0 28px; }
        @media (min-width: 900px) { .ps2-rt-h { font-size: 40px; } }
        .ps2-rt-body { font-size: 18px; line-height: 1.8; font-weight: 300; color: #3f3a33; margin: 0 0 22px; }
        @media (min-width: 900px) { .ps2-rt-body { font-size: 19px; } }
        .ps2-rt-quote { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 28px; line-height: 1.3; color: var(--dark); margin: 0; }
        @media (min-width: 900px) { .ps2-rt-quote { font-size: 36px; margin-top: 40px; } }
        .ps2-rt-lead { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 23px; line-height: 1.4; color: var(--dark); margin: 0 0 18px; }
        .ps2-rt-row { border-top: 1px solid rgba(44,53,53,0.16); padding: 26px 0; font-size: 19px; line-height: 1.6; font-weight: 300; color: #3f3a33; }
        .ps2-rt-row:last-child { border-bottom: 1px solid rgba(44,53,53,0.16); }
        .ps2-rt-arrow { position: relative; padding-left: 34px; }
        .ps2-rt-arrow::before { content: "→"; position: absolute; left: 0; top: 26px; color: var(--eyebrow); font-weight: 700; }

        /* WHAT IF block */
        .ps2-wi { background: #e8e5f2; padding: 72px 20px; }
        @media (min-width: 768px) { .ps2-wi { padding: 112px 24px; } }
        .ps2-wi-card { max-width: 820px; margin: 0 auto; background: #fff; border-radius: 22px; padding: 44px 26px; text-align: center; box-shadow: 0 20px 50px rgba(44,53,53,0.10); }
        @media (min-width: 768px) { .ps2-wi-card { padding: 68px 72px; } }
        .ps2-wi-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 26px; line-height: 1.25; color: var(--dark); margin: 0 0 30px; }
        @media (min-width: 768px) { .ps2-wi-h { font-size: 36px; } }
        .ps2-wi-h .plus { color: var(--lavender); }
        .ps2-wi-card p { font-size: 17px; line-height: 1.8; font-weight: 300; color: #3f3a33; margin: 0 0 22px; }
        @media (min-width: 768px) { .ps2-wi-card p { font-size: 19px; } }
        .ps2-wi-card p.ps2-wi-key { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 24px; line-height: 1.35; color: var(--dark); margin: 34px 0 30px; }
        @media (min-width: 768px) { .ps2-wi-card p.ps2-wi-key { font-size: 30px; } }
        .ps2-wi-card p.ps2-wi-ps { background: var(--cream); border-radius: 12px; padding: 20px 22px; font-size: 16px; margin: 0; }
        @media (min-width: 768px) { .ps2-wi-card p.ps2-wi-ps { font-size: 17px; padding: 24px 32px; } }
        .ps2-wi-ps strong { color: var(--eyebrow); font-weight: 700; letter-spacing: 0.08em; }

        /* WHAT IF photo + story */
        .ps2-wi-story { display: grid; grid-template-columns: minmax(0,1fr); gap: 24px; margin: 0 0 22px; text-align: center; }
        @media (min-width: 768px) { .ps2-wi-story { grid-template-columns: 132px minmax(0,1fr); gap: 36px; align-items: start; text-align: left; } }
        .ps2-wi-photo { margin: 0 auto; width: 132px; }
        .ps2-wi-photo img { display: block; width: 120px; height: 120px; margin: 0 auto; border-radius: 50%; object-fit: cover; object-position: center 20%; border: 4px solid #fff; box-shadow: 0 8px 22px rgba(44,53,53,0.18); }
        .ps2-wi-photo figcaption { font-size: 12px; font-weight: 600; color: var(--dark); margin-top: 10px; text-align: center; line-height: 1.35; }
        .ps2-wi-story-text p:last-child { margin-bottom: 0; }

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
        .ps2-steps3-h2 { font-size: 44px; line-height: 1.15; color: var(--dark); font-weight: 400; }
        .ps2-steps3-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .ps2-steps3-step { background: #fff; box-shadow: 0 14px 40px rgba(44,53,53,0.08); border-radius: 16px; padding: 36px 32px 40px; text-align: left; }
        .ps2-steps3-num { display: inline-block; width: 40px; height: 40px; border-radius: 50%; background: var(--lavender); color: var(--cream); font-family: 'Abril Fatface', serif; font-size: 19px; line-height: 40px; text-align: center; margin-bottom: 20px; }
        .ps2-steps3-step h3 { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 27px; line-height: 1.2; color: var(--dark); margin-bottom: 14px; }
        .ps2-steps3-step p { font-size: 16px; line-height: 1.7; opacity: 0.85; }
        .ps2-steps3-close { max-width: 820px; margin: 60px auto 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 28px; line-height: 1.4; color: var(--dark); }
        .ps2-steps3-close strong { font-weight: 500; }
        .ps2-steps3-close em { font-style: normal; font-weight: 500; }
        .ps2-steps3-close-mark { display: block; width: 44px; height: 3px; background: var(--lavender); border-radius: 2px; margin: 0 auto 26px; }
        .ps2-steps3-dark { background: var(--dark); }
        .ps2-steps3-dark .ps2-steps3-h2 { color: var(--cream); }
        .ps2-steps3-dark .ps2-steps3-close { color: var(--cream); }

        /* FROM THIS TO THIS block */
        .ps2-ft { background: #fff; padding: 80px 0; }
        @media (min-width: 900px) { .ps2-ft { padding: 112px 0; } }
        .ps2-ft-wrap { max-width: 960px; margin: 0 auto; padding: 0 24px; }
        .ps2-ft-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--dark); text-align: center; margin: 0 0 44px; }
        @media (min-width: 900px) { .ps2-ft-h { font-size: 44px; margin-bottom: 56px; } }
        .ps2-ft-labels { display: none; }
        @media (min-width: 900px) {
          .ps2-ft-labels { display: grid; grid-template-columns: minmax(0,1fr) 56px minmax(0,1fr); gap: 0 12px; margin-bottom: 8px; }
          .ps2-ft-labels p { margin: 0; text-transform: uppercase; letter-spacing: 0.12em; font-size: 13px; font-weight: 700; color: var(--eyebrow); }
        }
        .ps2-ft-row { display: grid; grid-template-columns: minmax(0,1fr); gap: 10px; padding: 28px 0; border-top: 1px solid rgba(44,53,53,0.16); text-align: center; }
        .ps2-ft-row:last-child { border-bottom: 1px solid rgba(44,53,53,0.16); }
        @media (min-width: 900px) { .ps2-ft-row { grid-template-columns: minmax(0,1fr) 56px minmax(0,1fr); gap: 0 12px; align-items: center; text-align: left; padding: 34px 0; } }
        .ps2-ft-row p { margin: 0; }
        .ps2-ft-from { font-size: 18px; line-height: 1.55; font-weight: 300; color: #8a857c; }
        .ps2-ft-from::before, .ps2-ft-to::before { display: block; text-transform: uppercase; letter-spacing: 0.12em; font-size: 11px; font-weight: 700; color: var(--eyebrow); margin-bottom: 6px; }
        .ps2-ft-from::before { content: "From this"; }
        .ps2-ft-to::before { content: "To this"; }
        @media (min-width: 900px) { .ps2-ft-from::before, .ps2-ft-to::before { display: none; } }
        .ps2-ft-to { font-size: 20px; line-height: 1.5; font-weight: 700; color: var(--dark); }
        @media (min-width: 900px) { .ps2-ft-from { font-size: 20px; } .ps2-ft-to { font-size: 21px; } }
        .ps2-ft-arrow { color: var(--eyebrow); font-size: 28px; line-height: 1; text-align: center; transform: rotate(90deg); }
        @media (min-width: 900px) { .ps2-ft-arrow { transform: none; } }
        .ps2-ft-close { max-width: 760px; margin: 48px auto 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 26px; line-height: 1.4; color: var(--dark); }
        @media (min-width: 900px) { .ps2-ft-close { font-size: 30px; margin-top: 56px; } }
        @media (max-width: 900px) {
          .ps2-steps3 { padding: 58px 20px 56px; }
          .ps2-steps3-h2 { font-size: 31px; }
          .ps2-steps3-head { margin-bottom: 34px; }
          .ps2-steps3-grid { grid-template-columns: 1fr; gap: 20px; }
          .ps2-steps3-step { padding: 28px 24px 32px; }
          .ps2-steps3-step h3 { font-size: 24px; }
          .ps2-steps3-close { font-size: 21px; margin-top: 40px; }
        }

        /* YOU'RE INVITED block */
        .ps2-inv { background: radial-gradient(ellipse 60% 55% at 88% 100%, rgba(211,173,127,.5) 0, rgba(211,173,127,0) 70%), radial-gradient(ellipse 50% 45% at 8% 0%, rgba(212,228,224,.22) 0, transparent 70%), linear-gradient(160deg, #4f4990 0%, #6b65a8 55%, #7f79bb 100%); padding: 88px 0 0; text-align: center; overflow: hidden; }
        @media (min-width: 900px) { .ps2-inv { padding: 120px 0 0; } }
        .ps2-inv-wrap { max-width: 760px; margin: 0 auto; padding: 0 24px; }
        .ps2-inv-eyebrow { margin: 0 0 18px; text-transform: uppercase; letter-spacing: 0.18em; font-size: 13px; font-weight: 700; color: #e6c590; }
        .ps2-inv-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 44px; line-height: 1.1; color: #fff; margin: 0 0 24px; text-shadow: 0 0 40px rgba(230,197,144,.25); }
        @media (min-width: 900px) { .ps2-inv-h { font-size: 72px; } }
        .ps2-inv-promise { font-size: 19px; line-height: 1.6; font-weight: 300; color: rgba(255,255,255,.92); margin: 0 auto 36px; max-width: 600px; }
        @media (min-width: 900px) { .ps2-inv-promise { font-size: 22px; } }
        .ps2-inv-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 20px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(200,152,120,.5); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-inv-btn:hover { background: #b9835f; }
        .ps2-inv-sub { margin: 18px 0 0; font-size: 13px; letter-spacing: 0.04em; color: rgba(255,255,255,.85); }

        /* fan of reading pages */
        .ps2-inv-fan { --pw: 170px; --off: -0.22; --tx1: 33%; --tx2: 19%; --u: calc(var(--pw) / 100); position: relative; height: 200px; max-width: 760px; margin: 48px auto 0; }
        @media (min-width: 900px) { .ps2-inv-fan { --pw: 280px; --off: -0.4; --tx1: 46%; --tx2: 24%; height: 300px; margin-top: 64px; } }
        .ps2-inv-page { position: absolute; left: 50%; bottom: calc(var(--pw) * var(--off)); width: var(--pw); margin-left: calc(var(--pw) / -2); aspect-ratio: 1 / 1.414; background: #fff; border-radius: 4px; box-shadow: 0 18px 50px rgba(30,25,70,.45); padding: calc(var(--u) * 8) calc(var(--u) * 9); box-sizing: border-box; text-align: left; transform-origin: 50% 100%; overflow: hidden; }
        .ps2-inv-page.p1 { transform: translateX(calc(var(--tx1) * -1)) rotate(-17deg); }
        .ps2-inv-page.p2 { transform: translateX(calc(var(--tx2) * -1)) rotate(-9deg); }
        .ps2-inv-page.p4 { transform: translateX(var(--tx2)) rotate(9deg); }
        .ps2-inv-page.p5 { transform: translateX(var(--tx1)) rotate(17deg); }
        .ps2-inv-page.p3 { transform: none; z-index: 3; }
        .ps2-inv-page h4 { margin: 0 0 calc(var(--u) * 5); padding-left: calc(var(--u) * 3); border-left: calc(var(--u) * 1.2) solid #7a73b8; font-family: 'Open Sans', sans-serif; font-weight: 700; font-size: calc(var(--u) * 5.2); letter-spacing: 0.02em; text-transform: uppercase; color: #2C3535; line-height: 1.2; }
        .ps2-inv-page p { margin: 0; font-family: 'Open Sans', sans-serif; font-weight: 300; font-size: calc(var(--u) * 4.3); line-height: 1.6; color: #3c3f3f; }
        .ps2-inv-page .ln { display: block; }
        .ps2-inv-page .ln i { display: block; height: calc(var(--u) * 1.7); border-radius: calc(var(--u) * 1); background: #e6e3f0; margin-bottom: calc(var(--u) * 3.2); }
        .ps2-inv-page .ln i.short { width: 55%; }
        .ps2-inv-page.cover { background: #8079b8; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--u) * 4); padding-bottom: calc(var(--u) * 40); }
        .ps2-inv-page.cover .brand { position: absolute; top: calc(var(--u) * 8); left: calc(var(--u) * 9); font-family: 'Abril Fatface', serif; font-weight: 400; font-size: calc(var(--u) * 5); color: #fff; }
        .ps2-inv-page.cover em { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 300; font-size: calc(var(--u) * 6); color: rgba(255,255,255,.85); }
        .ps2-inv-page.cover strong { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: calc(var(--u) * 11); line-height: 1.1; color: #fff; }
        .ps2-inv-page.cover .note { font-family: 'Open Sans', sans-serif; font-weight: 300; font-size: calc(var(--u) * 3.6); line-height: 1.5; color: rgba(255,255,255,.8); max-width: 80%; }

        /* HERE'S WHAT'S INSIDE block */
        .ps2-in { background: var(--mint); padding: 80px 0; }
        @media (min-width: 900px) { .ps2-in { padding: 112px 0; } }
        .ps2-in-wrap { max-width: 820px; margin: 0 auto; padding: 0 24px; }
        .ps2-in-eyebrow { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 32px; line-height: 1.2; color: var(--dark); text-align: center; margin: 0 0 40px; }
        @media (min-width: 900px) { .ps2-in-eyebrow { font-size: 44px; margin-bottom: 52px; } }
        .ps2-in-card { background: #fff; border-radius: 16px; padding: 32px 24px; margin-bottom: 24px; box-shadow: 0 8px 30px rgba(44,53,53,.07); text-align: left; }
        @media (min-width: 900px) { .ps2-in-card { padding: 48px 56px; } }
        .ps2-in-card.soft { background: transparent; box-shadow: none; border: 1px solid rgba(44,53,53,.16); }
        .ps2-in-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 26px; line-height: 1.2; color: var(--dark); margin: 0 0 14px; }
        @media (min-width: 900px) { .ps2-in-h { font-size: 34px; } }
        .ps2-in-value { margin: 0 0 24px; font-size: 14px; letter-spacing: 0.04em; color: #6a6357; font-weight: 600; }
        .ps2-in-value span { display: inline-block; background: #f3e4cf; color: #8a5d36; text-transform: uppercase; letter-spacing: 0.12em; font-size: 11px; font-weight: 700; padding: 5px 10px; border-radius: 999px; margin-right: 8px; }
        .ps2-in-lead { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 24px; line-height: 1.3; color: var(--brown); margin: 0 0 20px; }
        @media (min-width: 900px) { .ps2-in-lead { font-size: 28px; } }
        .ps2-in-p { font-size: 17px; line-height: 1.7; font-weight: 300; color: #3c3f3f; margin: 0 0 20px; }
        @media (min-width: 900px) { .ps2-in-p { font-size: 18px; } }
        .ps2-in-list { list-style: none; margin: 0 0 24px; padding: 0; }
        .ps2-in-list li { position: relative; padding: 16px 0 16px 34px; border-top: 1px solid rgba(44,53,53,.12); font-size: 17px; line-height: 1.6; font-weight: 300; color: #3c3f3f; }
        @media (min-width: 900px) { .ps2-in-list li { font-size: 18px; } }
        .ps2-in-list li:last-child { border-bottom: 1px solid rgba(44,53,53,.12); }
        .ps2-in-list li::before { content: "✦"; position: absolute; left: 4px; top: 16px; color: var(--eyebrow); font-size: 15px; }
        .ps2-in-list strong { font-weight: 700; color: var(--dark); }
        .ps2-in-deliver { margin: 28px 0 0; padding: 16px 20px; background: var(--cream); border-radius: 10px; font-size: 17px; line-height: 1.6; font-weight: 300; color: #3c3f3f; }
        .ps2-in-deliver strong { font-weight: 700; color: var(--dark); }
        .ps2-in-note { margin: 0; font-size: 14px; line-height: 1.6; color: #6a6357; font-weight: 300; }
        .ps2-in-note-link { color: var(--brown); font-weight: 700; text-decoration: underline; }

        /* PRICE / CTA block */
        .ps2-pr { background: #fff; padding: 72px 0; }
        @media (min-width: 900px) { .ps2-pr { padding: 104px 0; } }
        .ps2-pr-wrap { max-width: 720px; margin: 0 auto; padding: 0 24px; }
        .ps2-pr-box { background: var(--cream); border: 2px solid var(--dark); border-radius: 12px; padding: 40px 24px; text-align: center; }
        @media (min-width: 900px) { .ps2-pr-box { padding: 56px 64px; } }
        .ps2-pr-eyebrow { margin: 0 0 18px; text-transform: uppercase; letter-spacing: 0.14em; font-size: 12px; line-height: 1.6; font-weight: 700; color: var(--eyebrow); }
        @media (min-width: 900px) { .ps2-pr-eyebrow { font-size: 13px; } }
        .ps2-pr-price { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 56px; line-height: 1.05; color: var(--dark); margin: 0; }
        @media (min-width: 900px) { .ps2-pr-price { font-size: 80px; } }
        .ps2-pr-once { margin: 6px 0 30px; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 22px; color: var(--brown); }
        .ps2-pr-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 20px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(200,152,120,.45); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-pr-btn:hover { background: #b9835f; }
        .ps2-pr-urgency { margin: 24px 0 6px; font-size: 16px; line-height: 1.5; font-weight: 700; color: var(--dark); }
        .ps2-pr-small { margin: 0; font-size: 13px; line-height: 1.6; letter-spacing: 0.03em; color: #6a6357; font-weight: 300; }

        /* TESTIMONIALS block */
        .ps2-tm { background: var(--dark); padding: 80px 0; }
        @media (min-width: 900px) { .ps2-tm { padding: 112px 0; } }
        .ps2-tm-wrap { max-width: 1040px; margin: 0 auto; padding: 0 24px; }
        .ps2-tm-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--cream); text-align: center; margin: 0 auto 48px; max-width: 760px; }
        @media (min-width: 900px) { .ps2-tm-h { font-size: 44px; margin-bottom: 64px; } }
        :where(.ps2-tm) figure { margin: 0; }
        :where(.ps2-tm) blockquote { margin: 0; }
        .ps2-tm figcaption { text-transform: uppercase; letter-spacing: 0.14em; font-size: 12px; font-weight: 700; color: #e6c590; }
        .ps2-tm figcaption::before { content: "✦ "; }
        .ps2-tm-feature { max-width: 860px; margin: 0 auto 56px; text-align: center; }
        .ps2-tm-feature blockquote { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 22px; line-height: 1.45; color: #fff; margin-bottom: 24px; }
        @media (min-width: 900px) { .ps2-tm-feature blockquote { font-size: 30px; } }
        .ps2-tm-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
        @media (min-width: 900px) { .ps2-tm-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; } }
        .ps2-tm-card { break-inside: avoid; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); border-radius: 12px; padding: 28px 26px; margin: 0; display: flex; flex-direction: column; justify-content: space-between; }
        .ps2-tm-card blockquote { font-size: 17px; line-height: 1.7; font-weight: 300; color: rgba(245,240,232,.95); margin-bottom: 18px; }

        /* PEEK INSIDE block */
        .ps2-pk { background: #e8e5f2; padding: 80px 0; }
        @media (min-width: 900px) { .ps2-pk { padding: 112px 0; } }
        .ps2-pk-head { max-width: 760px; margin: 0 auto 44px; padding: 0 24px; text-align: center; }
        @media (min-width: 900px) { .ps2-pk-head { max-width: 1040px; } }
        .ps2-pk-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 32px; line-height: 1.2; color: var(--dark); margin: 0 0 14px; }
        @media (min-width: 900px) { .ps2-pk-h { font-size: 38px; white-space: nowrap; } }
        .ps2-pk-sub { font-size: 18px; line-height: 1.6; font-weight: 300; color: #3c3f3f; margin: 0; }
        .ps2-pk-grid { max-width: 1040px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
        @media (min-width: 900px) { .ps2-pk-grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 56px; align-items: center; } }
        .ps2-pk-steps { list-style: none; margin: 0; padding: 0; order: 2; }
        @media (min-width: 900px) { .ps2-pk-steps { order: 1; } }
        .ps2-pk-steps li { display: flex; gap: 18px; align-items: flex-start; padding: 22px 0; border-top: 1px solid rgba(44,53,53,.16); font-size: 17px; line-height: 1.6; font-weight: 300; color: #3c3f3f; }
        .ps2-pk-steps li:last-child { border-bottom: 1px solid rgba(44,53,53,.16); }
        .ps2-pk-steps strong { font-weight: 700; color: var(--dark); }
        .ps2-pk-num { flex: 0 0 38px; width: 38px; height: 38px; border-radius: 50%; background: #7a73b8; color: #fff; font-family: 'Abril Fatface', serif; font-size: 18px; line-height: 38px; text-align: center; }
        .ps2-pk-qs { list-style: none; margin: 12px 0 0; padding: 0; }
        .ps2-pk-steps .ps2-pk-qs li { display: block; padding: 7px 0 7px 22px; border: 0; position: relative; font-size: 15px; line-height: 1.5; color: #6a6357; }
        .ps2-pk-steps .ps2-pk-qs li:last-child { border: 0; }
        .ps2-pk-qs li::before { content: "✦"; position: absolute; left: 0; top: 8px; color: var(--eyebrow); font-size: 12px; }
        .ps2-pk-visual { order: 1; }
        @media (min-width: 900px) { .ps2-pk-visual { order: 2; } }
        .ps2-pk-card { background: #fff; border-radius: 16px; padding: 32px 22px; box-shadow: 0 14px 40px rgba(44,53,53,.14); text-align: center; pointer-events: none; }
        @media (min-width: 900px) { .ps2-pk-card { padding: 44px 40px; } }
        .ps2-pk-choose { margin: 0 0 8px; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 17px; color: var(--brown); }
        .ps2-pk-q { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 26px; line-height: 1.2; color: var(--dark); margin: 0; }
        @media (min-width: 900px) { .ps2-pk-q { font-size: 30px; } }
        .ps2-pk-rule { display: block; width: 56px; height: 1px; background: #d9d4ca; margin: 20px auto; }
        .ps2-pk-hint { margin: 0 0 24px; font-size: 15px; line-height: 1.6; font-weight: 300; color: #6a6357; }
        .ps2-pk-opt { text-align: left; border: 1px solid #eceae4; border-radius: 12px; padding: 16px 18px; margin-bottom: 12px; font-size: 14.5px; line-height: 1.6; font-weight: 400; color: #2f3333; box-shadow: 0 4px 14px rgba(44,53,53,.05); }
        @media (min-width: 900px) { .ps2-pk-opt { font-size: 15.5px; padding: 18px 22px; } }
        .ps2-pk-opt.sel { border: 2px solid #7a73b8; background: #f5f3fb; padding: 15px 17px; }
        @media (min-width: 900px) { .ps2-pk-opt.sel { padding: 17px 21px; } }
        .ps2-pk-own { margin: 20px 0 0; font-size: 14px; color: #7a6248; text-decoration: underline; }
        .ps2-pk-cap { margin: 16px 0 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 18px; color: var(--brown); }
        .ps2-pk-foot { text-align: center; margin-top: 44px; padding: 0 24px; }
        .ps2-pk-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 20px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(200,152,120,.45); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-pk-btn:hover { background: #b9835f; }

        /* ABOUT ME / HELLO THERE block */
        .ps2-me { background: #fff; padding: 80px 0; }
        @media (min-width: 900px) { .ps2-me { padding: 112px 0; } }
        .ps2-me-wrap { max-width: 1040px; margin: 0 auto; padding: 0 24px; }
        .ps2-me-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--dark); text-align: center; margin: 0 auto 44px; max-width: 760px; }
        @media (min-width: 900px) { .ps2-me-h { font-size: 44px; margin-bottom: 64px; } }
        .ps2-me-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
        @media (min-width: 900px) { .ps2-me-grid { grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 64px; align-items: start; } }
        .ps2-me-photo { margin: 0; max-width: 320px; margin-left: auto; margin-right: auto; }
        @media (min-width: 900px) { .ps2-me-photo { max-width: none; position: sticky; top: 32px; } }
        .ps2-me-photo img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 20%; border-radius: 12px; }
        .ps2-me-photo figcaption { margin-top: 16px; }
        .ps2-me-photo strong { display: block; font-size: 16px; font-weight: 700; color: var(--dark); }
        .ps2-me-photo span { display: block; margin-top: 2px; font-size: 14px; font-weight: 300; color: #6a6357; }
        .ps2-me-text p { margin: 0 0 22px; font-size: 18px; line-height: 1.75; font-weight: 300; color: #3c3f3f; }
        .ps2-me-hello { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 30px !important; line-height: 1.2 !important; color: #7a73b8 !important; margin-bottom: 8px !important; }
        .ps2-me-big { font-family: 'Abril Fatface', serif; font-weight: 400 !important; font-size: 26px !important; line-height: 1.25 !important; color: var(--dark) !important; margin-top: 30px !important; }
        @media (min-width: 900px) { .ps2-me-big { font-size: 32px !important; } }
        .ps2-me-lines { font-family: 'Cormorant Garamond', serif; font-size: 23px !important; line-height: 1.55 !important; font-weight: 500 !important; color: var(--dark) !important; }
        .ps2-me-key { font-weight: 700 !important; color: var(--dark) !important; }
        .ps2-me-q { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500 !important; font-size: 27px !important; line-height: 1.3 !important; color: #7a73b8 !important; margin-top: 30px !important; }
        .ps2-me-close { margin-top: 30px !important; padding-top: 24px; border-top: 1px solid rgba(44,53,53,.16); color: var(--dark) !important; font-weight: 400 !important; }

        /* ARE YOU READY block */
        .ps2-rd { background: var(--cream); padding: 80px 0; }
        @media (min-width: 900px) { .ps2-rd { padding: 112px 0; } }
        .ps2-rd-wrap { max-width: 1040px; margin: 0 auto; padding: 0 24px; }
        .ps2-rd-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 26px; line-height: 1.25; color: var(--dark); text-align: center; margin: 0 auto 16px; max-width: 840px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-rd-h { font-size: 38px; } }
        .ps2-rd-sub { text-align: center; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 22px; color: var(--brown); margin: 0 0 44px; }
        .ps2-rd-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
        @media (min-width: 900px) { .ps2-rd-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; } }
        :where(.ps2-rd-card) { margin: 0; background: #fff; border-radius: 12px; padding: 32px 26px; box-shadow: 0 8px 28px rgba(44,53,53,.08); display: flex; flex-direction: column; justify-content: space-between; gap: 22px; }
        :where(.ps2-rd-card) blockquote { margin: 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 24px; line-height: 1.4; color: var(--dark); }
        .ps2-rd-card figcaption { font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 700; color: var(--eyebrow); }
        .ps2-rd-card figcaption::before { content: "\\2726  "; }

        /* MONEY BACK GUARANTEE block */
        .ps2-gu { background: #fff; padding: 80px 0; }
        @media (min-width: 900px) { .ps2-gu { padding: 112px 0; } }
        .ps2-gu-wrap { max-width: 720px; margin: 0 auto; padding: 0 24px; text-align: center; }
        .ps2-gu-label { margin: 0 0 16px; text-transform: uppercase; letter-spacing: 0.14em; font-size: 13px; font-weight: 700; color: var(--eyebrow); }
        .ps2-gu-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--dark); margin: 0 0 14px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-gu-h { font-size: 42px; } }
        .ps2-gu-lead { margin: 0 0 36px; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 26px; color: var(--brown); }
        .ps2-gu-text p, .ps2-gu-obj p { margin: 0 0 20px; font-size: 18px; line-height: 1.75; font-weight: 300; color: #3c3f3f; }
        .ps2-gu-key { font-weight: 700 !important; color: var(--dark) !important; }
        .ps2-gu-obj { margin: 44px 0 40px; background: var(--mint); border-radius: 12px; padding: 36px 24px; text-align: left; }
        @media (min-width: 900px) { .ps2-gu-obj { padding: 44px 48px; } }
        .ps2-gu-obj p:last-child { margin-bottom: 0; }
        .ps2-gu-obj .ps2-gu-but { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 26px; line-height: 1.3; color: var(--dark); margin-bottom: 18px; }
        .ps2-gu-obj .ps2-gu-here { font-weight: 700; color: var(--dark); margin-bottom: 12px; }
        .ps2-gu-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 20px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(200,152,120,.45); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-gu-btn:hover { background: #b9835f; }

        /* CHECKLIST / PERFECT FIT block */
        .ps2-ck { background: var(--cream); padding: 80px 0; }
        @media (min-width: 900px) { .ps2-ck { padding: 112px 0; } }
        .ps2-ck-wrap { max-width: 720px; margin: 0 auto; padding: 0 24px; text-align: center; }
        .ps2-ck-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--dark); margin: 0 0 40px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-ck-h { font-size: 42px; margin-bottom: 48px; } }
        .ps2-ck-list { list-style: none; margin: 0 0 40px; padding: 0; text-align: left; display: grid; gap: 14px; }
        .ps2-ck-list li { position: relative; background: #fff; border-radius: 12px; padding: 20px 22px 20px 70px; font-size: 18px; line-height: 1.6; font-weight: 300; color: #3c3f3f; box-shadow: 0 6px 22px rgba(44,53,53,.06); }
        .ps2-ck-list li::before { content: ""; position: absolute; left: 22px; top: 21px; width: 28px; height: 28px; border-radius: 50%; background: var(--mint); }
        .ps2-ck-list li::after { content: ""; position: absolute; left: 31px; top: 27px; width: 6px; height: 12px; border: solid var(--dark); border-width: 0 2px 2px 0; transform: rotate(45deg); }
        .ps2-ck-end { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 22px; line-height: 1.35; color: var(--dark); margin: 0 0 32px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-ck-end { font-size: 28px; } }
        .ps2-ck-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 20px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(200,152,120,.45); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-ck-btn:hover { background: #b9835f; }

        /* CLOSING MESSAGE block */
        .ps2-cl { background: var(--dark); padding: 80px 0; }
        @media (min-width: 900px) { .ps2-cl { padding: 112px 0; } }
        .ps2-cl-wrap { max-width: 680px; margin: 0 auto; padding: 0 24px; text-align: center; }
        .ps2-cl-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 30px; line-height: 1.2; color: var(--cream); margin: 0 0 28px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-cl-h { font-size: 44px; margin-bottom: 36px; } }
        .ps2-cl-wrap p { margin: 0 0 22px; font-size: 18px; line-height: 1.75; font-weight: 300; color: rgba(245,240,232,.92); }
        .ps2-cl-wrap .ps2-cl-big { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 26px; line-height: 1.4; color: #e6c590; margin-bottom: 28px; }
        @media (min-width: 900px) { .ps2-cl-wrap .ps2-cl-big { font-size: 32px; } }
        .ps2-cl-wrap .ps2-cl-sign { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 30px; color: #fff; margin: 32px 0 36px; }
        .ps2-cl-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 20px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,.35); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-cl-btn:hover { background: #b9835f; }

        /* RECAP block */
        .ps2-rc { background: var(--cream); padding: 80px 0; }
        @media (min-width: 900px) { .ps2-rc { padding: 112px 0; } }
        .ps2-rc-wrap { max-width: 720px; margin: 0 auto; padding: 0 24px; text-align: center; }
        .ps2-rc-label { margin: 0 0 14px; text-transform: uppercase; letter-spacing: 0.14em; font-size: 13px; font-weight: 700; color: var(--eyebrow); }
        .ps2-rc-h { font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 28px; line-height: 1.2; color: var(--dark); margin: 0 0 36px; text-wrap: balance; }
        @media (min-width: 900px) { .ps2-rc-h { font-size: 40px; margin-bottom: 44px; } }
        .ps2-rc-list { list-style: none; margin: 0 0 40px; padding: 0; text-align: left; display: grid; gap: 12px; }
        .ps2-rc-list li { position: relative; background: #fff; border-radius: 12px; padding: 18px 22px 18px 68px; box-shadow: 0 6px 22px rgba(44,53,53,.06); }
        .ps2-rc-list li::before { content: ""; position: absolute; left: 22px; top: 20px; width: 28px; height: 28px; border-radius: 50%; background: var(--mint); }
        .ps2-rc-list li::after { content: ""; position: absolute; left: 31px; top: 26px; width: 6px; height: 12px; border: solid var(--dark); border-width: 0 2px 2px 0; transform: rotate(45deg); }
        .ps2-rc-list strong { display: block; font-size: 17px; line-height: 1.4; font-weight: 700; color: var(--dark); }
        .ps2-rc-list span { display: block; margin-top: 4px; font-size: 15px; line-height: 1.55; font-weight: 300; color: #5a5d5d; }
        .ps2-rc-price { margin: 0; font-size: 14px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 700; color: var(--eyebrow); }
        .ps2-rc-price span { display: block; margin-top: 6px; font-family: 'Abril Fatface', serif; font-weight: 400; font-size: 64px; line-height: 1.05; letter-spacing: 0; text-transform: none; color: var(--dark); }
        @media (min-width: 900px) { .ps2-rc-price span { font-size: 80px; } }
        .ps2-rc-once { margin: 4px 0 28px; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 22px; color: var(--brown); }
        .ps2-rc-btn { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #d9b48a, #c89878); color: #fff; font-weight: 700; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase; padding: 20px 40px; border-radius: 6px; text-decoration: none; box-shadow: 0 10px 30px rgba(200,152,120,.45); transition: all 200ms ease; max-width: 100%; box-sizing: border-box; }
        .ps2-rc-btn:hover { background: #b9835f; }
`;

export default function PatternSpotterSalespageV2() {
  useEffect(() => {
    trackViewContent();
  }, []);

  return (
    <div className="ps2-root">
      <style dangerouslySetInnerHTML={{ __html: PS2_STYLES }} />

      {/* TOP BAR */}
      <div className="ps2-topbar">
        <p>
          Want to finally understand <span className="ps2-gold">what keeps you stuck in the same place in life</span>, so you can stop fighting yourself and start working with what&apos;s underneath, <em>without</em> more years of therapy, books and journaling that never quite reached the core?
        </p>
      </div>

      {/* 1. HERO */}
      <section className="ps2-section lavender ps2-hero-a" style={{ position: "relative" }}>
        <div className="ps2-container" style={{ maxWidth: 1080 }}>
          <div className="ps2-hero-grid">
            <div className="ps2-hero-top">
              <p className="ps2-eyebrow" style={{ color: "rgba(255,255,255,0.75)" }}>Introducing</p>
              <h1 className="ps2-h1 ps2-h" style={{ color: "#fff" }}>The Pattern Spotter</h1>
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
            <div className="ps2-hero-rest">
              <p className="ps2-hero-lead" style={{ color: "#fff" }}>
                Say goodbye to repeating the same thing in love, at work or with your family, and say hello to understanding what it protects, with a tool that asks the right questions and reveals the pattern subconsciously running your life.
              </p>
              <p className="ps2-sub" style={{ color: "rgba(255,255,255,0.9)", marginTop: 22 }}>
                If you&apos;re someone who keeps ending up in the same place OR someone who has done years of therapy, books and journaling and still can&apos;t reach what&apos;s underneath, and you find yourself saying &ldquo;I keep doing this, but I don&apos;t understand why,&rdquo; this is for you.
              </p>
              <div className="ps2-cta-wrap">
                <a href="/tool" className="ps2-btn on-mint">Show me my pattern</a>
                <p className="ps2-cta-subtext">€27 for five personalized readings · One-time purchase · Instant access · sent to your inbox as a PDF</p>
              </div>
              <div className="ps2-stat-grid">
                <div className="ps2-stat-card"><div className="ps2-stat-num">€27</div><div className="ps2-stat-label">5 readings</div></div>
                <div className="ps2-stat-card"><div className="ps2-stat-num">5</div><div className="ps2-stat-label">Questions</div></div>
                <div className="ps2-stat-card"><div className="ps2-stat-num">5</div><div className="ps2-stat-label">Sections</div></div>
                <div className="ps2-stat-card"><div className="ps2-stat-num">Instant</div><div className="ps2-stat-label">Access</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED REVIEW */}
      <section className="ps2-section" style={{ background: "var(--mint)", padding: "48px 0" }}>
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
      <section className="ps2-rt">
        <div className="ps2-rt-wrap">
          <div className="ps2-rt-main">
            <p className="ps2-rt-eyebrow">Real talk</p>
            <h2 className="ps2-rt-h">You&apos;ve probably been telling yourself the same story about who you are for years, and it might not even be the right one.</h2>
            <p className="ps2-rt-body">Until you see what&apos;s actually driving your patterns, you keep working on the wrong thing. In fact, seeing your pattern is THE answer to finally knowing where to begin. Everything you try on the surface, new habits, new boundaries, new relationships, rests on something you haven&apos;t been able to see yet.</p>
          </div>
          <div className="ps2-rt-side">
            <p className="ps2-rt-lead">And if that wasn&apos;t reason enough to pay attention...</p>
            <div className="ps2-rt-row">You get words for what you do and what it protects</div>
            <div className="ps2-rt-row">You see where it started, and how it made sense back then</div>
            <div className="ps2-rt-row">You notice where it&apos;s still running in your life today</div>
            <div className="ps2-rt-row">You see where you have a choice, without blaming yourself</div>
          </div>
          <p className="ps2-rt-quote">And all in all? You stop fighting yourself and finally know where to begin.</p>
        </div>
      </section>
      <section className="ps2-rt alt">
        <div className="ps2-rt-wrap">
          <div className="ps2-rt-main">
            <h2 className="ps2-rt-h">But you keep ending up in the same place, and you still can&apos;t make sense of it...</h2>
            <p className="ps2-rt-body">You&apos;ve read the books. You&apos;ve done the therapy. You&apos;ve journaled until the pages ran out. And somewhere underneath, you&apos;re still doing the same thing.</p>
            <p className="ps2-rt-body">And you might be stuck in the same dynamic in love, at work or with your family. You might be experiencing that sinking moment when you realize you&apos;re doing it again. And really wanting to stop fighting yourself, but being unable to, because you still can&apos;t see what&apos;s underneath it.</p>
          </div>
          <div className="ps2-rt-side">
            <p className="ps2-rt-lead">And all this?</p>
            <div className="ps2-rt-row ps2-rt-arrow">Has probably got you feeling tired, frustrated and a little ashamed of yourself.</div>
            <div className="ps2-rt-row ps2-rt-arrow">And not feeling the freedom you know you&apos;re capable of.</div>
            <div className="ps2-rt-row ps2-rt-arrow">Or even worse? Quietly deciding this is just who you are, and that something is wrong with you.</div>
          </div>
          <p className="ps2-rt-quote">But it does not need to be this way!</p>
        </div>
      </section>

      {/* WHAT IF */}
      <section className="ps2-wi">
        <div className="ps2-wi-card">
          <h2 className="ps2-wi-h">What if you could finally see what your pattern has been protecting you from, <span className="plus">PLUS</span> where you actually have a choice?</h2>
          <div className="ps2-wi-story">
            <figure className="ps2-wi-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://beyondpsychology.eu/wp-content/uploads/2026/05/IMG_8885.jpeg" alt="Myrthe Glasbergen" />
              <figcaption>Myrthe Glasbergen, MSc.</figcaption>
            </figure>
            <div className="ps2-wi-story-text">
              <p>I, Myrthe, spent years thinking I was anxious. I knew the language, I&apos;d read the books, I could explain myself to anyone. And I still kept doing the same thing, because I had misread my own pattern. I could be deeply afraid of losing someone and still avoid the very conversations that would have brought us closer.</p>
              <p>I see this again and again with the people I sit with. Most of them don&apos;t lack insight into themselves. They lack the right questions, and they lack the MIRROR that sees their blind spots.</p>
            </div>
          </div>
          <p>That is why I built the Pattern Spotter. It asks you the right questions, and it is the mirror that sees what you can&apos;t. You answer five, and it writes you a reading the way I&apos;d say it across the table: what your pattern does, what it&apos;s protecting, where it started, where it&apos;s still running, and where you have a choice.</p>
          <p className="ps2-wi-key">And it is the KEY to working with what&apos;s underneath, and finally seeing that nothing was ever wrong with you.</p>
          <p className="ps2-wi-ps"><strong>P.S.</strong> If your first reading doesn&apos;t feel true to you, tell me within 7 days and I&apos;ll refund you. You get five personalized readings for a one-time €27, so you can look at more than one pattern.</p>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="ps2-steps3 ps2-steps3-dark">
        <div className="ps2-steps3-inner">
          <div className="ps2-steps3-head">
            <h2 className="ps2-steps3-h2 ps2-h">Here are the 3 elements that make the Pattern Spotter go deeper than any other self-inquiry tool you have tried.</h2>
          </div>
          <div className="ps2-steps3-grid">
            <div className="ps2-steps3-step">
              <span className="ps2-steps3-num">1</span>
              <h3>10+ years of sitting with people</h3>
              <p>Behind every reading are 10+ years and 750+ clients. I know how a pattern really shows up in a life, and I&apos;ve built that into the tool, so your reading gives you back what I would say if you were sitting across from me.</p>
            </div>
            <div className="ps2-steps3-step">
              <span className="ps2-steps3-num">2</span>
              <h3>A systemic lens, not self-blame</h3>
              <p>The Pattern Spotter doesn&apos;t treat your pattern as a flaw in you. It looks at what it was protecting, and at the family, culture and systems that made it necessary, so you can stop blaming yourself for adapting.</p>
            </div>
            <div className="ps2-steps3-step">
              <span className="ps2-steps3-num">3</span>
              <h3>Trauma-informed and emotionally literate</h3>
              <p>Your pattern is put into words the way it&apos;s felt: in emotion, attachment and the body. Nothing pathologizing, nothing pushed, just language you can recognize as true.</p>
            </div>
          </div>
          <p className="ps2-steps3-close">
            <span className="ps2-steps3-close-mark" />
            And I have taken <strong>ALL</strong> this experience, my systemic lens and the framework from my book <em>Unshame Yourself</em>, and poured this into the Pattern Spotter so you can see the pattern that&apos;s been running your life, all without piecing it together yourself from years of therapy, books and journaling that only ever showed you part of it.
          </p>
        </div>
      </section>

      {/* FROM THIS TO THIS */}
      <section className="ps2-ft">
        <div className="ps2-ft-wrap">
          <h2 className="ps2-ft-h">Imagine how it will feel...</h2>
          <div className="ps2-ft-labels" aria-hidden="true">
            <p>To go from this:</p>
            <span></span>
            <p>To this:</p>
          </div>
          <div className="ps2-ft-row">
            <p className="ps2-ft-from">Doing the same thing again and not knowing what&apos;s behind it...</p>
            <span className="ps2-ft-arrow" aria-hidden="true">→</span>
            <p className="ps2-ft-to">Seeing exactly what your pattern does, and what it&apos;s protecting</p>
          </div>
          <div className="ps2-ft-row">
            <p className="ps2-ft-from">Explaining yourself perfectly and still repeating it...</p>
            <span className="ps2-ft-arrow" aria-hidden="true">→</span>
            <p className="ps2-ft-to">Having the words, and a mirror that shows what you couldn&apos;t see</p>
          </div>
          <div className="ps2-ft-row">
            <p className="ps2-ft-from">Quietly wondering what&apos;s wrong with you...</p>
            <span className="ps2-ft-arrow" aria-hidden="true">→</span>
            <p className="ps2-ft-to">Knowing it made sense, and that nothing was ever wrong with you</p>
          </div>
          <div className="ps2-ft-row">
            <p className="ps2-ft-from">Not knowing where to begin...</p>
            <span className="ps2-ft-arrow" aria-hidden="true">→</span>
            <p className="ps2-ft-to">Knowing where you can start changing your pattern, and your life</p>
          </div>
          <p className="ps2-ft-close">If that sounds exactly what you need, then...</p>
        </div>
      </section>

      {/* YOU'RE INVITED */}
      <section className="ps2-inv">
        <div className="ps2-inv-wrap">
          <p className="ps2-inv-eyebrow">You&apos;re invited to:</p>
          <h2 className="ps2-inv-h">The Pattern Spotter</h2>
          <p className="ps2-inv-promise">Five personalized readings that show you the pattern running your life, what it&apos;s protecting, and where you can finally start changing it.</p>
          <a href="/tool" className="ps2-inv-btn">Yes, show me my pattern</a>
          <p className="ps2-inv-sub">€27 one time · 5 readings · sent to you as a PDF</p>
        </div>
        <div className="ps2-inv-fan" aria-hidden="true">
          <div className="ps2-inv-page cover p1">
            <b className="brand">Beyond Psychology</b>
            <em>read closely, said clearly</em>
            <strong>The Pattern Spotter</strong>
            <span className="note">Your reading, named precisely and in full.</span>
          </div>
          <div className="ps2-inv-page p2">
            <h4>Where it came from</h4>
            <div className="ln">
              <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i className="short"></i>
            </div>
          </div>
          <div className="ps2-inv-page p4">
            <h4>Where it is still running</h4>
            <div className="ln">
              <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i className="short"></i>
            </div>
          </div>
          <div className="ps2-inv-page p5">
            <h4>A practice to try</h4>
            <div className="ln">
              <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i className="short"></i>
            </div>
          </div>
          <div className="ps2-inv-page p3">
            <h4>The pattern</h4>
            <p>What you are running is a blend of people pleasing and quiet withdrawal. You become easy to be around. You read the room, soften what you need, and keep the peace. And when something finally matters too much to say out loud, you go silent instead, and let the distance say it for you. The cost is that the people closest to you never meet the part of you that wants something different, and you are left feeling unseen by people who were never given the chance to see you.</p>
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

      {/* HERE'S WHAT'S INSIDE */}
      <section className="ps2-in">
        <div className="ps2-in-wrap">
          <h2 className="ps2-in-eyebrow">Here&apos;s what&apos;s inside...</h2>

          <div className="ps2-in-card">
            <h3 className="ps2-in-h">5 Personalized Pattern Readings</h3>
            <p className="ps2-in-value"><span>Value</span> €200 · what one session with me costs</p>
            <p className="ps2-in-lead">Say goodbye to wondering why you keep ending up in the same place!</p>
            <p className="ps2-in-p">Each reading is written for you, from your own answers, the way I&apos;d say it across the table. You answer five questions, and you get five sections back:</p>
            <ul className="ps2-in-list">
              <li><strong>The pattern</strong>, named precisely, so you finally have words for what you do and what it&apos;s protecting.</li>
              <li><strong>Where it came from</strong>, so you can see it made sense back then.</li>
              <li><strong>Where it&apos;s still running</strong>, so you notice it in love, at work or with your family.</li>
              <li><strong>Where you&apos;re less of a victim than you think</strong>, so you see where you have a choice, without blaming yourself.</li>
              <li><strong>A practice to try</strong>, so you know where to begin.</li>
            </ul>
            <p className="ps2-in-p">And because you get five readings, you can look at more than one pattern.</p>
            <p className="ps2-in-deliver"><strong>Delivered instantly.</strong> The moment you&apos;ve answered, your reading appears on screen and lands in your inbox as a PDF to keep.</p>
          </div>

          <div className="ps2-in-card soft">
            <h3 className="ps2-in-h">Your next step, matched to your pattern</h3>
            <p className="ps2-in-p">A reading shows you what&apos;s running. Every one ends with a recommendation for the guided session that fits what you just discovered, so you&apos;re never left with insight and nowhere to go.</p>
            <p className="ps2-in-note">The sessions are optional. You can buy them separately, or they&apos;re included in the <a href="https://beyondpsychology.eu/become-a-member/" target="_blank" rel="noopener noreferrer" className="ps2-in-note-link">membership</a>.</p>
          </div>
        </div>
      </section>

      {/* PRICE / CTA */}
      <section className="ps2-pr">
        <div className="ps2-pr-wrap">
          <div className="ps2-pr-box">
            <p className="ps2-pr-eyebrow">One session with me costs €200. Your five readings?</p>
            <p className="ps2-pr-price">Only €27</p>
            <p className="ps2-pr-once">one time</p>
            <a href="/tool" className="ps2-pr-btn">Yes, show me my pattern</a>
            <p className="ps2-pr-urgency">Your first reading is ready minutes from now.</p>
            <p className="ps2-pr-small">One time payment · 5 readings · PDF to keep · 7 day refund</p>
          </div>
        </div>
      </section>

      {/* PEEK INSIDE */}
      <section className="ps2-pk">
        <div className="ps2-pk-head">
          <h2 className="ps2-pk-h">Discover what awaits you: Peek inside</h2>
          <p className="ps2-pk-sub">Here&apos;s what it looks like from the inside. You don&apos;t get a quiz, you get a mirror.</p>
        </div>

        <div className="ps2-pk-grid">
          <ol className="ps2-pk-steps">
            <li>
              <span className="ps2-pk-num">1</span>
              <div>
                <strong>Answer five questions.</strong> In whatever language feels natural, typed or spoken. Your reading comes back in English.
                <ul className="ps2-pk-qs">
                  <li>The situation you keep finding yourself in</li>
                  <li>What you tell yourself about why you do it</li>
                  <li>Where you first learned this was the safest way to be</li>
                  <li>What you actually want in that moment</li>
                  <li>What you&apos;ve already tried, and why it did or didn&apos;t work</li>
                </ul>
              </div>
            </li>
            <li><span className="ps2-pk-num">2</span><div><strong>Choose what feels most true.</strong> You get three possibilities, not facts, and you pick the one that lands. None of them right? You write your own.</div></li>
            <li><span className="ps2-pk-num">3</span><div><strong>Get your reading.</strong> On screen, and in your inbox as a PDF to keep.</div></li>
          </ol>

          <div className="ps2-pk-visual">
            <div className="ps2-pk-card" aria-hidden="true">
              <p className="ps2-pk-choose">Choose one</p>
              <h3 className="ps2-pk-q">Which of these feels most true?</h3>
              <span className="ps2-pk-rule"></span>
              <p className="ps2-pk-hint">These are not facts, they are possibilities. Pick the one that lands, even if it stings a little.</p>
              <div className="ps2-pk-opt">You already know what you need here, but you wait for the other person to bring it up first, because if you name it and it gets brushed aside, there is nothing left to soften the no.</div>
              <div className="ps2-pk-opt sel">Part of you needs to be the easy one, so you keep your needs small and flexible, because asking directly would risk being seen as too much, and you can&apos;t afford that label.</div>
              <div className="ps2-pk-opt">You are earning the right to ask by being helpful first, because asking straight out would show how much it matters to you, and caring that much feels too visible.</div>
              <p className="ps2-pk-own">None of these feel right, let me write my own</p>
            </div>
            <p className="ps2-pk-cap">An example, for a made up person. Yours will be about you.</p>
          </div>
        </div>

        <div className="ps2-pk-foot">
          <a href="/tool" className="ps2-pk-btn">Yes, show me my pattern</a>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="ps2-tm">
        <div className="ps2-tm-wrap">
          <h2 className="ps2-tm-h">Here&apos;s what other people have to say about the Pattern Spotter:</h2>

          <figure className="ps2-tm-feature">
            <blockquote>&ldquo;This isn&apos;t something you rush through. I really had to slow down and tune in to feel where it actually came from, especially since the options were so close to each other. There&apos;s so much nuance in how it spots the pattern and what&apos;s underneath it, it&apos;s brilliant. Your voice is woven through the whole thing. And the way it lands softly at the end, with something real to do next, felt really good.&rdquo;</blockquote>
            <figcaption>A Pattern Spotter reader</figcaption>
          </figure>

          <div className="ps2-tm-grid">
            <figure className="ps2-tm-card">
              <blockquote>&ldquo;I was hesitant to trust an AI tool. What I liked is that you get multiple possible answers, two didn&apos;t land, the third did. It&apos;s clearly reasoned, so you can choose the one that actually fits you. I came out of it more self-aware.&rdquo;</blockquote>
              <figcaption>A Pattern Spotter reader</figcaption>
            </figure>
            <figure className="ps2-tm-card">
              <blockquote>&ldquo;Thank you for this! The results put tears in my eyes. It felt very personal and safe. Easy to use, and I liked the feature where you choose what fits best.&rdquo;</blockquote>
              <figcaption>A Pattern Spotter reader</figcaption>
            </figure>
            <figure className="ps2-tm-card">
              <blockquote>&ldquo;I really love the thorough explanation, and the way it lovingly acknowledges why the pattern developed in the first place.&rdquo;</blockquote>
              <figcaption>A Pattern Spotter reader</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ABOUT ME / HELLO THERE */}
      <section className="ps2-me">
        <div className="ps2-me-wrap">
          <h2 className="ps2-me-h">So why am I the right person to help you see your pattern?</h2>

          <div className="ps2-me-grid">
            <figure className="ps2-me-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={MYRTHE_PHOTO_URL} alt="Myrthe Glasbergen, MSc." />
              <figcaption>
                <strong>Myrthe Glasbergen, MSc.</strong>
                <span>Psychologist &amp; founder of Beyond Psychology</span>
              </figcaption>
            </figure>

            <div className="ps2-me-text">
              <p className="ps2-me-hello">Hello there! I&apos;m Myrthe.</p>
              <p>I&apos;m a psychologist and the founder of Beyond Psychology.</p>
              <p className="ps2-me-big">I can usually tell within the first few minutes.</p>
              <p>Someone sits across from me, and before they&apos;ve said much of anything, I already sense where the pattern lives.</p>
              <p className="ps2-me-lines">
                <em>The way a sentence stops halfway.</em><br />
                <em>The small laugh right after something that clearly wasn&apos;t funny.</em><br />
                <em>The apology that arrives before anyone asked for one.</em>
              </p>
              <p>If a behavior survives your own understanding of it, the behavior isn&apos;t the problem anymore.</p>
              <p className="ps2-me-key">It&apos;s doing a job. Protecting something.</p>
              <p>Usually something so old you built it before you had words for what you needed protecting from.</p>
              <p className="ps2-me-q">What would you have had to feel if you hadn&apos;t done that?</p>
              <p>Sometimes the answer changes the whole story.</p>
              <p>That&apos;s what I built the Pattern Spotter to be. A close read, the kind I&apos;d give you in a session, of what your pattern is actually protecting, and where it&apos;s costing you more than it&apos;s saving you.</p>
              <p>And I don&apos;t believe there is anything wrong with you. What you carry is not a personal failing. It&apos;s what happens when you have to abandon yourself to belong.</p>
              <p className="ps2-me-close">So come as you are, and answer honestly. You don&apos;t need the words yet. That&apos;s what the questions are for.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ARE YOU READY */}
      <section className="ps2-rd">
        <div className="ps2-rd-wrap">
          <h2 className="ps2-rd-h">Ready to see what your pattern is really protecting&hellip; even if you&apos;ve already done years of inner work and still end up in the same place?</h2>
          <p className="ps2-rd-sub">Here&apos;s what it was like for other people.</p>

          <div className="ps2-rd-grid">
            <figure className="ps2-rd-card">
              <blockquote>&ldquo;The pattern spotter helped me get to the core of a wound I could not lay my finger on myself.&rdquo;</blockquote>
              <figcaption>A Pattern Spotter reader</figcaption>
            </figure>
            <figure className="ps2-rd-card">
              <blockquote>&ldquo;The story I might be telling myself really resonated. A beautiful insight came out of it.&rdquo;</blockquote>
              <figcaption>A Pattern Spotter reader</figcaption>
            </figure>
            <figure className="ps2-rd-card">
              <blockquote>&ldquo;You don&apos;t get the feeling you did something wrong, but you do get complete honesty.&rdquo;</blockquote>
              <figcaption>A Pattern Spotter reader</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* MONEY BACK GUARANTEE */}
      <section className="ps2-gu">
        <div className="ps2-gu-wrap">
          <p className="ps2-gu-label">7 day guarantee</p>
          <h2 className="ps2-gu-h">And in case you were worried: this is risk free.</h2>
          <p className="ps2-gu-lead">You&apos;re protected by a 7 day refund.</p>

          <div className="ps2-gu-text">
            <p>If you&apos;re not sure a reading can show you something new, I want you to be able to try it without a worry.</p>
            <p>Because I&apos;m so sure you&apos;ll recognize yourself in your reading, you have 7 days to try it. If your reading doesn&apos;t feel true, email me and I&apos;ll refund you.</p>
            <p className="ps2-gu-key">There&apos;s nothing to lose. You stand only to gain a clearer look at what has been running your life.</p>
          </div>

          <div className="ps2-gu-obj">
            <p className="ps2-gu-but">But wait, &ldquo;I&apos;ve already done so much work on myself. What could this show me that I don&apos;t know yet?&rdquo;</p>
            <p className="ps2-gu-here">Here&apos;s what&apos;s different:</p>
            <p>You can understand your pattern perfectly and still not see it. It&apos;s hard to read your own handwriting from inside your own head. A close read from the outside catches what you&apos;ve stopped noticing: the sentence that stops halfway, the thing you always explain away.</p>
            <p>In fact, many people tell me the reading put words to something they had felt for years but never said out loud. You answer five questions, you choose what feels most true, and you get your reading in minutes.</p>
          </div>

          <a className="ps2-gu-btn" href="/tool">Yes, show me my pattern</a>
        </div>
      </section>

      {/* CHECKLIST / PERFECT FIT */}
      <section className="ps2-ck">
        <div className="ps2-ck-wrap">
          <h2 className="ps2-ck-h">Are you wondering if the Pattern Spotter is the right fit for you?</h2>

          <ul className="ps2-ck-list">
            <li>You keep ending up in the same kind of situation, and you can&apos;t quite say why.</li>
            <li>You can explain your behavior perfectly, and it still doesn&apos;t change.</li>
            <li>You know a reading is a starting point, not a diagnosis or a replacement for therapy.</li>
            <li>You want to understand yourself with kindness, not with a list of what&apos;s wrong with you.</li>
            <li>You&apos;re ready to answer honestly, even if you don&apos;t have the words yet.</li>
          </ul>

          <p className="ps2-ck-end">If you checked most of these boxes, the Pattern Spotter was made for you.</p>

          <a className="ps2-ck-btn" href="/tool">Yes, show me my pattern</a>
        </div>
      </section>

      {/* CLOSING MESSAGE */}
      <section className="ps2-cl">
        <div className="ps2-cl-wrap">
          <h2 className="ps2-cl-h">One last thing before you go.</h2>
          <p className="ps2-cl-big">Whatever you decide, don&apos;t let this be another thing you meant to look at someday.</p>
          <p>Because your pattern doesn&apos;t wait. It&apos;s running right now, in your next conversation, your next decision, your next &ldquo;I&apos;m fine.&rdquo;</p>
          <p>And you don&apos;t have to figure it out alone in your own head. Your reading is minutes away. Your part is simple: answer five questions honestly, and choose what feels most true.</p>
          <p>That&apos;s why I built the Pattern Spotter. To help you see what you&apos;ve been protecting, and where you can finally begin.</p>
          <p>So if you&apos;re ready, this is your invitation. Come as you are. I can&apos;t wait for you to meet your pattern.</p>
          <p className="ps2-cl-sign">Myrthe</p>
          <a className="ps2-cl-btn" href="/tool">Yes, show me my pattern</a>
        </div>
      </section>

      {/* RECAP */}
      <section className="ps2-rc">
        <div className="ps2-rc-wrap">
          <p className="ps2-rc-label">Recap</p>
          <h2 className="ps2-rc-h">You get all this instantly</h2>

          <ul className="ps2-rc-list">
            <li><strong>5 personalized pattern readings</strong><span>Based on your own answers, for five situations in your life.</span></li>
            <li><strong>Every reading on screen and as a PDF</strong><span>Sent to your inbox the moment it&apos;s ready, yours to keep.</span></li>
            <li><strong>Your next step, matched to your pattern</strong><span>A practice to try, and where to go from there if you want more.</span></li>
            <li><strong>A 7 day refund</strong><span>If your reading doesn&apos;t feel true, email me.</span></li>
          </ul>

          <p className="ps2-rc-price">All of this for <span>&euro;27</span></p>
          <p className="ps2-rc-once">one time</p>
          <a className="ps2-rc-btn" href="/tool">Yes, show me my pattern</a>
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
