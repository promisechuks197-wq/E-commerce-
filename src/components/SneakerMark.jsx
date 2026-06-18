import React from "react";

export default function SneakerMark({ color = "var(--gold)", className = "", strokeWidth = 3 }) {
  return (
    <svg viewBox="0 0 440 320" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M48 252 C36 222 42 196 78 188 C100 183 118 187 132 174 C148 158 158 130 184 120 C220 106 272 110 312 126 C354 142 380 162 396 188 C414 220 408 250 392 264 C370 280 328 282 286 280 L66 280 C52 278 46 264 48 252 Z"
        fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round"
      />
      <path
        d="M66 280 C52 278 46 264 48 252 L78 252 C82 264 82 274 84 280 Z"
        fill={color} stroke="none" opacity="0.3"
      />
      <path
        d="M66 280 L286 280 C328 282 370 280 392 264 C400 258 405 250 392 258 C360 274 320 276 280 274 L84 274 C76 274 70 278 66 280 Z"
        fill={color} stroke="none"
      />
      <line x1="180" y1="150" x2="226" y2="128" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="190" y1="168" x2="240" y2="148" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="200" y1="186" x2="252" y2="168" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M132 174 C148 158 158 130 184 120 C220 106 272 110 312 126"
        fill="none" stroke={color} strokeWidth="2" strokeDasharray="6 7"
      />
    </svg>
  );
}
