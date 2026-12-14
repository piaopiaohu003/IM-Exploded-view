export function AtlasLogo() {
  return (
    <span className="at-logo-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <rect width="40" height="40" rx="6" fill="#f3eee2" />
        <circle cx="20" cy="20" r="11" fill="none" stroke="#1c2225" strokeWidth="1.4" />
        <circle cx="20" cy="20" r="4" fill="#e2682a" />
        <path d="M20 3v7M20 30v7M3 20h7M30 20h7" stroke="#1c2225" strokeWidth="1.4" />
      </svg>
    </span>
  );
}
