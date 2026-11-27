// Logo VendiLive : sac, bouton play, signal live et orbite (version vectorielle simplifiée).
export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vl-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#b9bec6" /><stop offset="1" stopColor="#7d838d" />
        </linearGradient>
      </defs>
      <path d="M12 18h22l-1.8 22H13.8L12 18Z" fill="url(#vl-silver)" />
      <path d="M17.5 18v-3a5.5 5.5 0 0 1 11 0v3" stroke="url(#vl-silver)" strokeWidth="3" strokeLinecap="round" />
      <path d="M20.5 24.5l6 3.5-6 3.5v-7Z" fill="#000" />
      <ellipse cx="23" cy="31" rx="19" ry="5.5" transform="rotate(-16 23 31)" stroke="url(#vl-silver)" strokeWidth="2.6" />
      <circle cx="38" cy="9" r="2" fill="url(#vl-silver)" />
      <path d="M41 6a6 6 0 0 1 0 6" stroke="url(#vl-silver)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
