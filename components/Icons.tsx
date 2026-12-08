/** Thin, single-weight geometric icons (1.5px stroke), per PA's icon style. Colour follows currentColor. */
type P = { size?: number; className?: string };

export const ArrowLeft = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
    <path d="M16 10H4M9 5L4 10L9 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRight = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
    <path d="M4 10H16M11 5L16 10L11 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Close = ({ size = 14, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
    <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const Expand = ({ size = 14, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
    <path d="M8.5 1.5H12.5V5.5M12.5 1.5L8 6M5.5 12.5H1.5V8.5M1.5 12.5L6 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Collapse = ({ size = 14, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
    <path d="M12.5 5.5H8.5V1.5M8.5 5.5L13 1M1.5 8.5H5.5V12.5M5.5 8.5L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Play = ({ size = 14, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" className={className} aria-hidden>
    <path d="M4 2.5L11.5 7L4 11.5V2.5Z" />
  </svg>
);

export const Chevron = ({ dir, size = 14, className }: P & { dir: "left" | "right" | "down" }) => {
  const d = dir === "left" ? "M7.5 2.5 L4 6 L7.5 9.5" : dir === "right" ? "M4.5 2.5 L8 6 L4.5 9.5" : "M2.5 4.5 L6 8 L9.5 4.5";
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path d={d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const Lock = ({ size = 16, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const Person = ({ size = 14 }: P) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="#fff" aria-hidden>
    <circle cx="7" cy="3.6" r="2.4" />
    <path d="M2.6 13 C2.6 9.4 4.6 7.4 7 7.4 C9.4 7.4 11.4 9.4 11.4 13 Z" />
  </svg>
);
