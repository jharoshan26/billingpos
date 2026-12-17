/* Hand-drawn SVG illustrations ported from the Pakad design export. */

export function Coffee({ className = "" }: { className?: string }) {
  return (
    <svg
      width="96"
      height="112"
      viewBox="0 0 120 140"
      aria-hidden="true"
      className={className}
      style={{ display: "block" }}
    >
      <path className="steam-path" d="M44 30c-7 9 7 13 0 22" fill="none" stroke="#B9A27A" strokeWidth="4" strokeLinecap="round" />
      <path className="steam-path" d="M60 22c-7 9 7 13 0 22" fill="none" stroke="#B9A27A" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: "0.7s" }} />
      <path className="steam-path" d="M76 30c-7 9 7 13 0 22" fill="none" stroke="#B9A27A" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: "1.4s" }} />
      <path d="M26 64h68l-9 50a10 10 0 0 1-10 8H45a10 10 0 0 1-10-8z" fill="#C9864F" />
      <path d="M27 64h66l-2 11H29z" fill="#A86A3A" />
      <ellipse cx="60" cy="64" rx="34" ry="7" fill="#E9C49A" />
      <ellipse cx="60" cy="64" rx="27" ry="4.5" fill="#8A5530" />
    </svg>
  );
}

export function Plate({ className = "" }: { className?: string }) {
  return (
    <svg width="130" height="60" viewBox="-60 -24 120 44" aria-hidden="true" className={className} style={{ display: "block" }}>
      <g>
        <ellipse cx="0" cy="0" rx="46" ry="16" fill="#C9CED2" />
        <ellipse cx="0" cy="-2" rx="40" ry="12.5" fill="#E8ECEE" />
        <ellipse cx="-12" cy="-6" rx="16" ry="7" fill="#FFFFFF" />
        <ellipse cx="-14" cy="-9" rx="10" ry="4" fill="#FFFFFF" />
        <ellipse cx="18" cy="-6" rx="10" ry="5" fill="#8A3B1E" />
        <ellipse cx="18" cy="-7" rx="8" ry="3.4" fill="#A8471F" />
        <ellipse cx="6" cy="4" rx="9" ry="4.5" fill="#E2A72E" />
        <ellipse cx="6" cy="3.4" rx="7" ry="3" fill="#F2C14E" />
        <circle cx="-28" cy="2" r="3" fill="#4C9A4C" />
      </g>
    </svg>
  );
}

const storyWrap = { display: "block", maxWidth: "240px", margin: "0 auto" } as const;

export function StoryGuest() {
  return (
    <svg viewBox="0 0 220 170" width="100%" aria-hidden="true" style={storyWrap}>
      <circle cx="110" cy="92" r="72" fill="#F3EAD8" />
      <g transform="translate(110 40)">
        <path d="M-24 92v-30a24 24 0 0 1 48 0v30z" fill="#E2A72E" />
        <path d="M-20 54l10 14" stroke="#E2A72E" strokeWidth="10" strokeLinecap="round" />
        <path d="M20 54l-10 14" stroke="#E2A72E" strokeWidth="10" strokeLinecap="round" />
        <circle cx="-9" cy="69" r="5" fill="#C68642" />
        <circle cx="9" cy="69" r="5" fill="#C68642" />
        <rect x="-6" y="28" width="12" height="12" rx="4" fill="#C68642" />
        <circle cx="0" cy="16" r="18" fill="#C68642" />
        <path d="M-18 14c0-14 8-20 18-20s18 6 18 20c-6-8-14-10-18-10s-12 2-18 10z" fill="#1C1A17" />
        <circle cx="-6" cy="17" r="2.2" fill="#1C2B22" />
        <circle cx="6" cy="17" r="2.2" fill="#1C2B22" />
        <path d="M-5 24q5 4 10 0" stroke="#1C2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <rect x="40" y="128" width="140" height="12" rx="6" fill="#8C5A35" />
      <rect x="56" y="140" width="8" height="26" fill="#6E4428" />
      <rect x="156" y="140" width="8" height="26" fill="#6E4428" />
      <g transform="translate(110 124)">
        <ellipse cx="0" cy="0" rx="46" ry="16" fill="#C9CED2" />
        <ellipse cx="0" cy="-2" rx="40" ry="12.5" fill="#E8ECEE" />
        <ellipse cx="-12" cy="-6" rx="16" ry="7" fill="#FFFFFF" />
        <ellipse cx="-14" cy="-9" rx="10" ry="4" fill="#FFFFFF" />
        <ellipse cx="18" cy="-6" rx="10" ry="5" fill="#8A3B1E" />
        <ellipse cx="18" cy="-7" rx="8" ry="3.4" fill="#A8471F" />
        <ellipse cx="6" cy="4" rx="9" ry="4.5" fill="#E2A72E" />
        <ellipse cx="6" cy="3.4" rx="7" ry="3" fill="#F2C14E" />
        <circle cx="-28" cy="2" r="3" fill="#4C9A4C" />
      </g>
      <path className="steam-path" d="M96 96c-5 7 5 10 0 17" fill="none" stroke="#B9A27A" strokeWidth="3" strokeLinecap="round" />
      <path className="steam-path" d="M122 92c-5 7 5 10 0 17" fill="none" stroke="#B9A27A" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: "0.8s" }} />
    </svg>
  );
}

export function StoryWaiter() {
  return (
    <svg viewBox="0 0 220 170" width="100%" aria-hidden="true" style={storyWrap}>
      <circle cx="110" cy="92" r="72" fill="#E7DEF1" />
      <g transform="translate(100 44)">
        <path d="M-24 92v-30a24 24 0 0 1 48 0v30z" fill="#1F4D3A" />
        <path d="M-13 52h26v40h-26z" fill="#FFFFFF" opacity=".92" />
        <path d="M-13 58h26" stroke="#E6D8BC" strokeWidth="2" />
        <rect x="-6" y="28" width="12" height="12" rx="4" fill="#E0AC69" />
        <circle cx="0" cy="16" r="18" fill="#E0AC69" />
        <path d="M-18 14c0-14 8-20 18-20s18 6 18 20c-6-8-14-10-18-10s-12 2-18 10z" fill="#2B1A10" />
        <path d="M-18 4c2-12 34-12 36 0z" fill="#6B4FA0" />
        <path d="M14 2h12" stroke="#6B4FA0" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-6" cy="17" r="2.2" fill="#1C2B22" />
        <circle cx="6" cy="17" r="2.2" fill="#1C2B22" />
        <path d="M-5 24q5 4 10 0" stroke="#1C2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <path d="M118 98l22 -18" stroke="#1F4D3A" strokeWidth="10" strokeLinecap="round" />
      <g transform="translate(150 70) rotate(8)">
        <rect x="-17" y="-28" width="34" height="56" rx="7" fill="#1C2B22" />
        <rect x="-14" y="-23" width="28" height="44" rx="4" fill="#FFFFFF" />
        <rect x="-11" y="-19" width="22" height="6" rx="2" fill="#1F4D3A" />
        <rect x="-11" y="-9" width="18" height="3" rx="1.5" fill="#C9B48E" />
        <rect x="-11" y="-3" width="14" height="3" rx="1.5" fill="#C9B48E" />
        <rect x="-11" y="9" width="22" height="7" rx="3.5" fill="#6B4FA0" />
      </g>
      <g className="animate-chip">
        <rect x="18" y="26" width="64" height="24" rx="12" fill="#6B4FA0" />
        <text x="50" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="var(--font-jakarta),sans-serif">
          T4 · sent
        </text>
      </g>
    </svg>
  );
}

export function StoryKitchen() {
  return (
    <svg viewBox="0 0 220 170" width="100%" aria-hidden="true" style={storyWrap}>
      <circle cx="110" cy="92" r="72" fill="#F2E0BC" />
      <g transform="translate(150 40)">
        <rect x="-30" y="-6" width="60" height="44" rx="6" fill="#1C2B22" />
        <rect x="-26" y="-2" width="52" height="36" rx="3" fill="#F5ECDA" />
        <rect x="-22" y="2" width="20" height="28" rx="2" fill="#FFFFFF" stroke="#1F4D3A" strokeWidth="1.5" />
        <rect x="2" y="2" width="20" height="28" rx="2" fill="#FFFFFF" stroke="#A8271E" strokeWidth="1.5" />
        <rect x="-19" y="7" width="14" height="2.5" fill="#1F4D3A" />
        <rect x="5" y="7" width="14" height="2.5" fill="#A8271E" />
      </g>
      <g transform="translate(96 46)">
        <path d="M-24 92v-30a24 24 0 0 1 48 0v30z" fill="#F5ECDA" />
        <rect x="-6" y="28" width="12" height="12" rx="4" fill="#8D5524" />
        <circle cx="0" cy="16" r="18" fill="#8D5524" />
        <path d="M-18 14c0-14 8-20 18-20s18 6 18 20c-6-8-14-10-18-10s-12 2-18 10z" fill="#1C1A17" />
        <path d="M-15 -2h30v-10c6-2 6-14-4-12-2-8-20-8-22 0-10-2-10 10-4 12z" fill="#FFFFFF" stroke="#E6D8BC" strokeWidth="1.5" />
        <circle cx="-6" cy="17" r="2.2" fill="#1C2B22" />
        <circle cx="6" cy="17" r="2.2" fill="#1C2B22" />
        <path d="M-5 24q5 4 10 0" stroke="#1C2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(70 132)">
        <path d="M-30 -14h60l-6 24a8 8 0 0 1-8 6h-32a8 8 0 0 1-8-6z" fill="#3A4A3F" />
        <ellipse cx="0" cy="-14" rx="30" ry="6" fill="#8A3B1E" />
        <path d="M-36 -10h6M30 -10h6" stroke="#3A4A3F" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path className="steam-path" d="M62 100c-5 7 5 10 0 17" fill="none" stroke="#B9A27A" strokeWidth="3" strokeLinecap="round" />
      <path className="steam-path" d="M78 96c-5 7 5 10 0 17" fill="none" stroke="#B9A27A" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: "0.9s" }} />
    </svg>
  );
}

export function StoryCashier() {
  return (
    <svg viewBox="0 0 220 170" width="100%" aria-hidden="true" style={storyWrap}>
      <circle cx="110" cy="92" r="72" fill="#DDE4D0" />
      <g transform="translate(72 40)">
        <path d="M-24 92v-30a24 24 0 0 1 48 0v30z" fill="#6B4FA0" />
        <rect x="-6" y="28" width="12" height="12" rx="4" fill="#F1C27D" />
        <circle cx="0" cy="16" r="18" fill="#F1C27D" />
        <path d="M-18 14c0-14 8-20 18-20s18 6 18 20c-6-8-14-10-18-10s-12 2-18 10z" fill="#2B1A10" />
        <circle cx="-6" cy="17" r="2.2" fill="#1C2B22" />
        <circle cx="6" cy="17" r="2.2" fill="#1C2B22" />
        <path d="M-5 24q5 4 10 0" stroke="#1C2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <rect x="20" y="130" width="180" height="14" rx="5" fill="#8C5A35" />
      <g transform="translate(140 100)">
        <rect x="-36" y="10" width="72" height="34" rx="6" fill="#3A4A3F" />
        <rect x="-30" y="-30" width="50" height="38" rx="5" fill="#1C2B22" />
        <rect x="-26" y="-26" width="42" height="30" rx="3" fill="#DDE4D0" />
        <rect x="-22" y="-22" width="16" height="10" rx="2" fill="#1F4D3A" />
        <rect x="-3" y="-22" width="15" height="10" rx="2" fill="#6B4FA0" />
        <rect x="-22" y="-8" width="34" height="8" rx="2" fill="#FFFFFF" />
        <rect x="22" y="-2" width="14" height="12" rx="3" fill="#1C2B22" />
        <g className="receipt-feed">
          <rect x="24" y="-26" width="10" height="26" fill="#FFFFFF" stroke="#E6D8BC" />
          <path d="M26 -20h6M26 -15h6M26 -10h4" stroke="#C9B48E" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
}

export function StoryManager() {
  return (
    <svg viewBox="0 0 220 170" width="100%" aria-hidden="true" style={storyWrap}>
      <circle cx="110" cy="92" r="72" fill="#E7DEF1" />
      <g transform="translate(90 42)">
        <path d="M-24 92v-30a24 24 0 0 1 48 0v30z" fill="#16382A" />
        <rect x="-6" y="28" width="12" height="12" rx="4" fill="#C68642" />
        <circle cx="0" cy="16" r="18" fill="#C68642" />
        <path d="M-18 14c0-14 8-20 18-20s18 6 18 20c-6-8-14-10-18-10s-12 2-18 10z" fill="#1C1A17" />
        <circle cx="-6" cy="17" r="2.2" fill="#1C2B22" />
        <circle cx="6" cy="17" r="2.2" fill="#1C2B22" />
        <path d="M-5 24q5 4 10 0" stroke="#1C2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <path d="M108 98l24 -16" stroke="#16382A" strokeWidth="10" strokeLinecap="round" />
      <g transform="translate(150 78)">
        <rect x="-22" y="-36" width="44" height="72" rx="9" fill="#1C2B22" />
        <rect x="-18" y="-30" width="36" height="58" rx="5" fill="#FFFFFF" />
        <path d="M-13 14l8-10 7 5 10-14" stroke="#1F4D3A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-13" y="-24" width="26" height="8" rx="2" fill="#E7DEF1" />
        <text x="0" y="-17.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#4A3378" fontFamily="var(--font-sora),sans-serif">
          ₹1.84L
        </text>
      </g>
      <g className="animate-chip">
        <circle cx="186" cy="34" r="15" fill="#A8271E" />
        <text x="186" y="39" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="var(--font-sora),sans-serif">
          1
        </text>
      </g>
    </svg>
  );
}

/** The two-people "on a call" illustration in the demo section (on dark bg). */
export function DemoArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 300" width="100%" role="img" aria-label="A Pakad founder on a call with a restaurant owner" className={className} style={{ display: "block", maxWidth: "440px" }}>
      <circle cx="230" cy="160" r="130" fill="rgba(245,236,218,.08)" />
      <g className="animate-chip">
        <circle cx="110" cy="96" r="62" fill="#F5ECDA" />
        <g transform="translate(110 52) scale(0.9)">
          <path d="M-26 96v-32a26 26 0 0 1 52 0v32z" fill="#E2A72E" />
          <rect x="-6" y="30" width="12" height="12" rx="4" fill="#C68642" />
          <circle cx="0" cy="16" r="19" fill="#C68642" />
          <path d="M-19 14c0-15 8-21 19-21s19 6 19 21c-6-9-14-11-19-11s-13 2-19 11z" fill="#1C1A17" />
          <circle cx="-6" cy="17" r="2.3" fill="#1C2B22" />
          <circle cx="6" cy="17" r="2.3" fill="#1C2B22" />
          <path d="M-5 25q5 4 10 0" stroke="#1C2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
        <g transform="translate(140 92) rotate(12)">
          <rect x="-8" y="-14" width="16" height="28" rx="4" fill="#1C2B22" />
        </g>
      </g>
      <path d="M168 110q40 0 60 30" stroke="#CDB8F5" strokeWidth="4" fill="none" strokeDasharray="2 8" strokeLinecap="round" />
      <g transform="translate(290 110)">
        <path d="M-26 96v-32a26 26 0 0 1 52 0v32z" fill="#F5ECDA" />
        <rect x="-6" y="30" width="12" height="12" rx="4" fill="#E0AC69" />
        <circle cx="0" cy="16" r="19" fill="#E0AC69" />
        <path d="M-19 14c0-15 8-21 19-21s19 6 19 21c-6-9-14-11-19-11s-13 2-19 11z" fill="#2B1A10" />
        <path d="M-21 16a21 21 0 0 1 42 0" fill="none" stroke="#1C2B22" strokeWidth="4" />
        <rect x="-25" y="12" width="8" height="14" rx="4" fill="#6B4FA0" />
        <rect x="17" y="12" width="8" height="14" rx="4" fill="#6B4FA0" />
        <path d="M-21 24q2 12 14 12" stroke="#1C2B22" strokeWidth="2.5" fill="none" />
        <circle cx="-6" cy="36" r="3" fill="#6B4FA0" />
        <circle cx="-6" cy="17" r="2.3" fill="#1C2B22" />
        <circle cx="6" cy="17" r="2.3" fill="#1C2B22" />
        <path d="M-5 25q5 4 10 0" stroke="#1C2B22" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <rect x="190" y="210" width="210" height="12" rx="6" fill="#8C5A35" />
      <g transform="translate(250 160)">
        <path d="M-46 50l8-52h76l8 52z" fill="#3A4A3F" />
        <rect x="-34" y="-2" width="68" height="44" rx="4" fill="#1C2B22" />
        <rect x="-30" y="2" width="60" height="36" rx="2" fill="#F5ECDA" />
        <rect x="-26" y="6" width="22" height="8" rx="2" fill="#1F4D3A" />
        <rect x="-26" y="18" width="40" height="4" rx="2" fill="#C9B48E" />
        <rect x="-26" y="26" width="30" height="4" rx="2" fill="#C9B48E" />
      </g>
      <g className="animate-chip">
        <rect x="300" y="30" width="96" height="34" rx="17" fill="#6B4FA0" />
        <text x="348" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="var(--font-jakarta),sans-serif">
          Demo booked
        </text>
      </g>
    </svg>
  );
}
