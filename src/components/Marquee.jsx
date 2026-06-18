import React from "react";

const DEFAULT_DROPS = [
  "NIKE AIR MAX 1 — RESTOCKED IN ALL SIZES",
  "ADIDAS SAMBA OG — ONLY 3 LEFT IN SIZE 9",
  "NEW BALANCE 990v6 — NEW ARRIVAL TODAY",
  "CONVERSE CHUCK 70 — SALE ENDS IN 04:12:36",
  "VERIFIED AUTHENTIC ON EVERY PAIR, ALWAYS",
];

export default function Marquee({ drops = DEFAULT_DROPS }) {
  const marqueeItems = [...drops, ...drops];

  return (
    <div className="as-marquee-wrap py-3 z-10 select-none">
      <div className="as-marquee-track">
        {marqueeItems.map((d, i) => (
          <span key={i} className="as-mono text-[12px] px-6 flex items-center gap-3 whitespace-nowrap font-medium">
            <span>{d}</span>
            <span className="text-[10px]">&#9733;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
