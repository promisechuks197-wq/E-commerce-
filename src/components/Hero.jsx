import React from "react";
import SneakerMark from "./SneakerMark";

export default function Hero({ onShopNowClick, onBrowseBrandsClick }) {
  return (
    <section id="top" className="relative px-5 lg:px-12 py-14 lg:py-24 grid lg:grid-cols-2 gap-10 items-center overflow-hidden max-w-[1180px] mx-auto">
      {/* Left: Copy */}
      <div className="relative z-10 flex flex-col items-start text-left">
        <span className="eyebrow mb-5">Hand-stitched &middot; 24K gold eyelets</span>
        <h1 className="as-serif font-medium leading-[1.04] text-4xl sm:text-5xl lg:text-[68px] text-cream">
          Every step,<br />
          <em className="italic text-gold-light">laced in gold.</em>
        </h1>
        <p className="mt-5 text-base lg:text-lg max-w-md text-cream/72 leading-relaxed">
          Nike, Adidas, New Balance, and the rest of the rotation. Sourced internationally, inspected by our authentication experts, then delivered to your door.
        </p>
        <div className="flex flex-wrap items-center gap-4 mt-8">
          <button className="btn-gold lg" onClick={onShopNowClick}>
            Explore the Collection
          </button>
          <button className="btn-outline" onClick={onBrowseBrandsClick}>
            See the Craft
          </button>
        </div>
        <p className="as-mono text-[11px] mt-8 text-cream/50 flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" />
          12,000+ verified pairs delivered &middot; authenticated within 24 hours
        </p>
      </div>

      {/* Right: Shoe Visual */}
      <div className="relative flex justify-center">
        <div
          className="relative w-full max-w-[440px] rounded-[28px] p-12 border border-white/10"
          style={{ background: "radial-gradient(circle at 30% 20%, rgba(201,162,39,0.16), transparent 60%), var(--ink-2)" }}
        >
          {/* Floating tag */}
          <div className="absolute top-[18px] right-[18px] bg-cream text-ink font-mono text-xs px-3.5 py-2.5 rounded-[10px] shadow-2xl" style={{ transform: "rotate(4deg)" }}>
            Gold Trim
            <b className="block text-sm font-bold font-sans mt-0.5">$248</b>
          </div>

          <SneakerMark color="var(--gold)" strokeWidth={3} className="w-full h-auto" />

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 lg:left-5 lg:translate-x-0 bg-ink-3 rounded-full px-4 py-2.5 flex items-center gap-2 border border-white/10">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2" className="w-4 h-4">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <span className="text-[11px] font-bold tracking-tight text-cream uppercase">Verified Authentic</span>
          </div>
        </div>
      </div>
    </section>
  );
}
